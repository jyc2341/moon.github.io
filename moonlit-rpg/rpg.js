/* 月下暗号 · RPG 系统（载入于主脚本之后） */
(function(){
  'use strict';
  const RPG_KEY='moonlit-rpg-save-v1';
  const DEFAULT=()=>({lv:1,exp:0,hp:30,maxHp:30,mp:12,maxMp:12,atk:6,def:3,gold:0,wins:0});

  const ENEMIES=[
    {name:'走廊黑影',hp:26,atk:7,def:1,exp:18,gold:12,quote:'一团墨色从窗缝里渗了出来。'},
    {name:'电码幽灵',hp:33,atk:8,def:2,exp:22,gold:15,quote:'广播里传来不属于任何人的滴答声。'},
    {name:'书页怪',hp:40,atk:9,def:2,exp:26,gold:18,quote:'日记的纸页卷成一团，朝你扑来。'},
    {name:'说谎的影子',hp:46,atk:10,def:3,exp:30,gold:22,quote:'四道声音同时开口，只有一句是真的。'},
    {name:'幻数石像',hp:52,atk:11,def:4,exp:34,gold:25,quote:'九颗石头浮起，组成一座会走路的幻像。'},
    {name:'断线人偶',hp:58,atk:12,def:4,exp:38,gold:28,quote:'值班表上剪下来的人偶，自己缝回了身体。'},
    {name:'遗忘之钟·本体',hp:92,atk:14,def:5,exp:90,gold:80,quote:'第七口钟裂开，露出里面沉睡了十年的东西。'}
  ];

  let rpg;
  try{rpg=Object.assign(DEFAULT(),JSON.parse(localStorage.getItem(RPG_KEY)||'{}'));}
  catch(e){rpg=DEFAULT();}
  let battle=null, busy=false, defending=false, shardUsed=false, round=0;

  function saveRpg(){try{localStorage.setItem(RPG_KEY,JSON.stringify(rpg));}catch(e){}}
  function rpgReset(){rpg=DEFAULT();saveRpg();renderRpgHud();}
  function rand(n){return Math.floor(Math.random()*(n+1));}

  function buildHud(){
    if(document.getElementById('rpgHud'))return;
    const d=document.createElement('div');d.id='rpgHud';
    document.getElementById('app').appendChild(d);
    renderRpgHud();
  }
  function bar(cls,val,max){
    const pct=Math.max(0,Math.min(100,Math.round(val/max*100)));
    return `<div class="bar ${cls}"><span style="width:${pct}%"></span></div>`;
  }
  function renderRpgHud(){
    const el=document.getElementById('rpgHud');if(!el)return;
    const need=rpg.lv*30;
    el.innerHTML=`<div class="rpgTitle">⚔ Lv.${rpg.lv} 神谷凛 <span style="float:right;color:var(--gold)">◈ ${rpg.gold}</span></div>
      <div class="rpgLine"><span>HP</span><b>${rpg.hp} / ${rpg.maxHp}</b></div>${bar('hp',rpg.hp,rpg.maxHp)}
      <div class="rpgLine"><span>MP</span><b>${rpg.mp} / ${rpg.maxMp}</b></div>${bar('mp',rpg.mp,rpg.maxMp)}
      <div class="rpgLine"><span>EXP</span><b>${rpg.exp} / ${need}</b></div>${bar('exp',rpg.exp,need)}
      <div class="rpgLine"><span>攻 ${rpg.atk} · 防 ${rpg.def}</span><b>胜 ${rpg.wins}</b></div>`;
  }

  function buildBattleDom(){
    if(document.getElementById('battleScreen'))return;
    const wrap=document.createElement('div');wrap.id='battleScreen';wrap.classList.add('hidden');
    wrap.innerHTML='<div class="battleCard" id="battleCard"></div>';
    document.getElementById('app').appendChild(wrap);
  }
  function log(msg,cls){
    const box=document.getElementById('battleLog');if(!box)return;
    const d=document.createElement('div');if(cls)d.className=cls;d.textContent=msg;
    box.appendChild(d);box.scrollTop=box.scrollHeight;
  }
  function renderEnemy(){
    const e=battle.enemy;
    const node=document.getElementById('enemyHp');if(!node)return;
    node.style.width=Math.max(0,Math.round(e.hp/e.maxHp*100))+'%';
    document.getElementById('enemyNum').textContent=`${Math.max(0,e.hp)} / ${e.maxHp}`;
    document.getElementById('heroNum').textContent=`HP ${rpg.hp}/${rpg.maxHp}　MP ${rpg.mp}/${rpg.maxMp}`;
    renderRpgHud();
  }
  function refreshButtons(){
    const frag=state.fragments.length;
    const set=(id,ok)=>{const b=document.getElementById(id);if(b)b.disabled=!ok||busy;};
    set('cmdAtk',true);
    set('cmdMagic',rpg.mp>=4);
    set('cmdHeal',rpg.mp>=5&&rpg.hp<rpg.maxHp);
    set('cmdShard',frag>0&&!shardUsed);
    set('cmdGuard',true);
  }

  function startBattle(idx,resolve,isRetry){
    const base=ENEMIES[Math.min(idx,ENEMIES.length-1)];
    battle={enemy:Object.assign({},base),idx:idx,resolve:resolve};
    battle.enemy.maxHp=base.hp;
    busy=false;defending=false;shardUsed=false;round=0;
    if(isRetry){rpg.hp=rpg.maxHp;rpg.mp=rpg.maxMp;}
    else{rpg.hp=Math.min(rpg.maxHp,rpg.hp+Math.floor(rpg.maxHp*0.3));
         rpg.mp=Math.min(rpg.maxMp,rpg.mp+4);}
    saveRpg();
    buildBattleDom();
    const card=document.getElementById('battleCard');
    card.innerHTML=`<div class="battleHead"><div><span class="bt">BATTLE ${String(idx+1).padStart(2,'0')} / 07</span>
        <h2>${base.name}</h2></div><span class="round" id="roundLabel">回合 1</span></div>
      <div class="enemyRow"><div class="enemySprite" id="enemySprite"></div>
        <div class="enemyInfo"><div class="ename">${base.name}</div>
          <div class="bar hp" style="height:11px"><span id="enemyHp"></span></div>
          <div class="num"><span id="enemyNum"></span><span>防御 ${base.def}</span></div>
          <div class="num" style="margin-top:10px;color:var(--mint)" id="heroNum"></div></div></div>
      <div class="battleLog" id="battleLog"></div>
      <div class="cmdGrid">
        <button class="cmd atk" id="cmdAtk"><span class="kbd">1</span>普通攻击<small>不耗 MP · 伤害 ${rpg.atk} + 浮动</small></button>
        <button class="cmd magic" id="cmdMagic"><span class="kbd">2</span>星屑术<small>耗 4 MP · 高伤害</small></button>
        <button class="cmd heal" id="cmdHeal"><span class="kbd">3</span>治愈术<small>耗 5 MP · 回复 ${12+rpg.lv} HP</small></button>
        <button class="cmd shard" id="cmdShard"><span class="kbd">4</span>碎片共鸣<small>每战一次 · 依碎片数造成伤害</small></button>
        <button class="cmd" id="cmdGuard" style="grid-column:1/-1"><span class="kbd">5</span>防御待机<small>本回合受伤减半，回复 3 MP</small></button>
      </div>
      <div class="battleTip">点击指令或按数字键 1–5 · 战斗不影响谜题答案</div>`;
    document.getElementById('battleScreen').classList.remove('hidden');
    log(base.quote,'gold');
    log(`遭遇 ${base.name}！`,'bad');
    renderEnemy();refreshButtons();
    ['cmdAtk','cmdMagic','cmdHeal','cmdShard','cmdGuard'].forEach((id,i)=>{
      document.getElementById(id).onclick=()=>playerTurn(i);
    });
  }

  function hitEnemy(){
    const sp=document.getElementById('enemySprite');
    if(sp){sp.classList.remove('hit');void sp.offsetWidth;sp.classList.add('hit');}
  }
  function playerTurn(action){
    if(!battle||busy)return;
    const e=battle.enemy;
    busy=true;
    if(action===0){
      const dmg=Math.max(1,rpg.atk+rand(3)-e.def);
      e.hp-=dmg;hitEnemy();log(`你挥出校刊合订本，造成 ${dmg} 点伤害。`,'good');
    }else if(action===1){
      if(rpg.mp<4){busy=false;return;}
      rpg.mp-=4;
      const dmg=Math.max(1,10+rpg.lv*2-Math.floor(e.def/2));
      e.hp-=dmg;hitEnemy();log(`星屑术亮起，造成 ${dmg} 点伤害。`,'good');
    }else if(action===2){
      if(rpg.mp<5||rpg.hp>=rpg.maxHp){busy=false;return;}
      rpg.mp-=5;
      const heal=Math.min(12+rpg.lv,rpg.maxHp-rpg.hp);
      rpg.hp+=heal;log(`治愈术恢复了 ${heal} 点 HP。`,'good');
    }else if(action===3){
      const frag=state.fragments.length;
      if(!frag||shardUsed){busy=false;return;}
      shardUsed=true;
      const dmg=Math.max(1,frag*4+4-Math.floor(e.def/2));
      e.hp-=dmg;hitEnemy();log(`${frag} 枚碎片同时共鸣，造成 ${dmg} 点伤害！`,'gold');
    }else{
      defending=true;rpg.mp=Math.min(rpg.maxMp,rpg.mp+3);
      log('你架起手臂防御，回复 3 MP。','good');
    }
    renderEnemy();refreshButtons();
    if(e.hp<=0){setTimeout(win,420);return;}
    setTimeout(enemyTurn,620);
  }
  function enemyTurn(){
    if(!battle)return;
    const e=battle.enemy;
    let dmg=Math.max(1,e.atk+rand(2)-rpg.def);
    if(defending){dmg=Math.max(1,Math.ceil(dmg/2));}
    rpg.hp=Math.max(0,rpg.hp-dmg);
    log(`${e.name} 反击，你受到 ${dmg} 点伤害。`,'bad');
    defending=false;round++;
    const rl=document.getElementById('roundLabel');if(rl)rl.textContent='回合 '+(round+1);
    renderEnemy();
    if(rpg.hp<=0){setTimeout(defeat,420);return;}
    busy=false;refreshButtons();
  }
  function win(){
    if(!battle)return;
    const e=battle.enemy,resolve=battle.resolve;
    rpg.exp+=e.exp;rpg.gold+=e.gold;rpg.wins++;
    log(`击败 ${e.name}！获得 ${e.exp} EXP、${e.gold} 金币。`,'gold');
    let leveled=false;
    while(rpg.exp>=rpg.lv*30){
      rpg.exp-=rpg.lv*30;rpg.lv++;
      rpg.maxHp+=6;rpg.maxMp+=3;rpg.atk+=2;rpg.def+=1;
      rpg.hp=rpg.maxHp;rpg.mp=rpg.maxMp;
      log(`★ 升级！现在是 Lv.${rpg.lv}，HP/MP 全满，攻防提升。`,'gold');
      leveled=true;
    }
    if(leveled)renderRpgHud();
    saveRpg();
    busy=true;
    setTimeout(()=>{
      document.getElementById('battleScreen').classList.add('hidden');
      const done=battle?battle.resolve:resolve;battle=null;
      if(typeof done==='function')done();
    },1700);
  }
  function defeat(){
    busy=true;
    const card=document.getElementById('battleCard');
    card.innerHTML=`<div class="defeatBox"><h3>★ 战斗失败 ★</h3>
      <p>星屑没有落下，但故事还没有结束。<br>回复全部 HP/MP 后，可以重新挑战这一场战斗。</p>
      <button class="btn primary" id="btnRetry" style="margin-top:18px">重新挑战</button></div>`;
    document.getElementById('btnRetry').onclick=()=>{
      const idx=battle.idx,resolve=battle.resolve;
      startBattle(idx,resolve,true);
    };
  }

  /* 与主脚本衔接 */
  const origUpdateHUD=window.updateHUD;
  if(typeof origUpdateHUD==='function'){
    window.updateHUD=function(){origUpdateHUD();renderRpgHud();};
  }
  const origSolvedChapter=window.solvedChapter;
  if(typeof origSolvedChapter==='function'){
    window.solvedChapter=function(){
      const idx=state.chapter;
      startBattle(idx,function(){origSolvedChapter();});
    };
  }
  const origStartNew=window.startNew;
  if(typeof origStartNew==='function'){
    window.startNew=function(){rpgReset();origStartNew();};
    const b1=document.getElementById('btnNew');if(b1)b1.onclick=window.startNew;
    const b2=document.getElementById('btnReplay');if(b2)b2.onclick=window.startNew;
  }

  document.addEventListener('keydown',function(e){
    if(!battle||document.getElementById('battleScreen').classList.contains('hidden'))return;
    const n=parseInt(e.key,10);
    if(n>=1&&n<=5){e.preventDefault();playerTurn(n-1);}
  });

  const sub=document.querySelector('.titleBox .sub');
  if(sub){
    const d=document.createElement('div');d.className='rpgBadge';
    d.textContent='RPG MODE · 七章谜题 × 回合制战斗';
    sub.parentNode.insertBefore(d,sub.nextSibling);
  }
  buildHud();
  buildBattleDom();
})();

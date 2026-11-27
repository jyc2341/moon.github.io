export const size = [48, 64];
export const title = 'sayuki';

const INK = '#1A1B2E';
const HAIR = '#B9A7E8';
const HAIR_D = '#7E6BB5';
const HAIR_L = '#E8DFFF';
const SKIN = '#FFE3D2';
const SKIN_S = '#E8B7A6';
const EYE = '#9B5DE5';
const EYE_D = '#3E1F6B';
const UNI = '#2A2538';
const WHITE = '#FBF7FF';
const GOLD = '#FFD166';
const GOLD_D = '#B07D20';

function tri(s, pts, color) {
  const ys = pts.map(p => p[1]);
  for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
    const xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i];
      const [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= y && by > y) || (by <= y && ay > y)) {
        xs.push(ax + (y - ay) * (bx - ax) / (by - ay));
      }
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      s.line(Math.round(xs[i]), y, Math.round(xs[i + 1]), y, color, { size: 1 });
    }
  }
}

export default function draw(s) {
  s.bg(0);

  s.ellipse(9, 8, 39, 62, HAIR_D, { fill: true });
  s.rect(9, 30, 15, 62, HAIR_D, { fill: true });
  s.rect(33, 30, 39, 62, HAIR_D, { fill: true });
  s.ellipse(11, 10, 37, 43, HAIR, { fill: true });

  s.ellipse(9, 43, 39, 70, UNI, { fill: true });
  s.rect(10, 50, 38, 64, UNI, { fill: true });
  tri(s, [[21, 42], [27, 42], [24, 52]], WHITE);
  s.line(11, 53, 37, 53, WHITE, { size: 1 });
  s.line(13, 58, 35, 58, HAIR, { size: 1 });

  s.rect(21, 35, 27, 44, SKIN, { fill: true });
  s.rect(21, 39, 27, 43, SKIN_S, { fill: true });

  s.ellipse(15, 14, 33, 39, SKIN, { fill: true });

  s.ellipse(12, 9, 36, 24, HAIR, { fill: true });
  s.rect(13, 17, 16, 44, HAIR, { fill: true });
  s.rect(32, 17, 35, 44, HAIR, { fill: true });
  s.line(17, 12, 31, 13, HAIR_L, { size: 1 });
  s.line(15, 17, 20, 19, HAIR_L, { size: 1 });

  s.px(33, 15, GOLD);
  s.px(32, 16, GOLD);
  s.px(34, 16, GOLD);
  s.px(33, 17, GOLD);

  s.line(18, 24, 22, 24, INK, { size: 1 });
  s.line(26, 24, 30, 24, INK, { size: 1 });
  s.ellipse(18, 26, 23, 31, WHITE, { fill: true });
  s.ellipse(25, 26, 30, 31, WHITE, { fill: true });
  s.rect(20, 26, 22, 30, EYE, { fill: true });
  s.rect(26, 26, 28, 30, EYE, { fill: true });
  s.rect(21, 27, 21, 29, EYE_D, { fill: true });
  s.rect(27, 27, 27, 29, EYE_D, { fill: true });
  s.px(20, 26, WHITE);
  s.px(26, 26, WHITE);
  s.line(18, 26, 23, 26, INK, { size: 1 });
  s.line(25, 26, 30, 26, INK, { size: 1 });

  s.px(24, 32, SKIN_S);
  s.line(23, 35, 25, 35, '#C76B8E', { size: 1 });

  s.circle(33, 54, 5, GOLD, { fill: true });
  s.circle(33, 54, 3, GOLD_D, { fill: true });
  s.circle(33, 54, 2, WHITE, { fill: true });
  s.line(33, 54, 33, 52, INK, { size: 1 });
  s.line(33, 54, 35, 54, INK, { size: 1 });
  s.line(31, 45, 33, 49, GOLD, { size: 1 });

  s.outline(INK);
  return s;
}

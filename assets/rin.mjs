export const size = [48, 64];
export const title = 'rin';

const INK = '#1A1B2E';
const HAIR = '#25324F';
const HAIR_L = '#435A8C';
const SKIN = '#FFE1C6';
const SKIN_S = '#E9B597';
const EYE = '#FFB300';
const EYE_D = '#6B3F12';
const UNI = '#20447A';
const UNI_L = '#3764A6';
const WHITE = '#F7F6FF';
const RED = '#E64368';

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

  s.ellipse(10, 9, 38, 46, HAIR, { fill: true });
  s.rect(11, 28, 14, 47, HAIR, { fill: true });
  s.rect(34, 28, 37, 47, HAIR, { fill: true });

  s.ellipse(9, 43, 39, 70, UNI, { fill: true });
  s.rect(10, 50, 38, 64, UNI, { fill: true });
  tri(s, [[20, 42], [28, 42], [24, 53]], WHITE);
  s.rect(22, 43, 26, 49, WHITE, { fill: true });

  s.rect(21, 35, 27, 44, SKIN, { fill: true });
  s.rect(21, 39, 27, 43, SKIN_S, { fill: true });

  s.ellipse(15, 14, 33, 39, SKIN, { fill: true });
  s.px(14, 27, SKIN_S);
  s.px(34, 27, SKIN_S);

  s.ellipse(12, 9, 36, 23, HAIR, { fill: true });
  s.rect(13, 18, 16, 37, HAIR, { fill: true });
  s.rect(32, 18, 35, 37, HAIR, { fill: true });
  s.line(17, 13, 31, 15, HAIR_L, { size: 1 });
  s.line(15, 17, 20, 19, HAIR_L, { size: 1 });
  s.line(28, 17, 33, 19, HAIR_L, { size: 1 });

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
  s.line(23, 35, 26, 35, RED, { size: 1 });

  s.rect(23, 45, 25, 51, RED, { fill: true });
  s.ellipse(18, 46, 23, 51, RED, { fill: true });
  s.ellipse(25, 46, 30, 51, RED, { fill: true });
  s.px(20, 48, '#FF9BB4');
  s.px(28, 48, '#FF9BB4');

  s.line(12, 55, 17, 63, UNI_L, { size: 1 });
  s.line(36, 55, 31, 63, UNI_L, { size: 1 });

  s.outline(INK);
  return s;
}

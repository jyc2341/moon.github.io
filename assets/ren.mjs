export const size = [48, 64];
export const title = 'ren';

const INK = '#1A1B2E';
const HAIR = '#24242E';
const HAIR_L = '#F2F2F7';
const SKIN = '#F6CDA9';
const SKIN_S = '#D9A883';
const EYE = '#2FBF71';
const EYE_D = '#105334';
const COAT = '#C8A97E';
const COAT_D = '#9A7B52';
const WHITE = '#F7F6FF';
const NOTE = '#4A3A5C';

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

  s.ellipse(10, 9, 38, 40, HAIR, { fill: true });

  s.ellipse(7, 42, 41, 70, COAT, { fill: true });
  s.rect(9, 50, 39, 64, COAT, { fill: true });
  tri(s, [[22, 41], [27, 41], [25, 60]], COAT_D);
  s.line(20, 46, 16, 63, COAT_D, { size: 1 });
  s.line(28, 46, 32, 63, COAT_D, { size: 1 });

  s.rect(21, 35, 27, 44, SKIN, { fill: true });
  s.rect(21, 39, 27, 43, SKIN_S, { fill: true });

  s.ellipse(15, 14, 33, 39, SKIN, { fill: true });

  s.ellipse(12, 9, 36, 22, HAIR, { fill: true });
  tri(s, [[13, 16], [17, 9], [19, 18]], HAIR);
  tri(s, [[20, 15], [25, 8], [27, 18]], HAIR);
  tri(s, [[28, 16], [34, 10], [34, 20]], HAIR);
  s.line(26, 10, 30, 20, HAIR_L, { size: 1 });

  s.line(17, 25, 22, 24, INK, { size: 1 });
  s.line(26, 24, 31, 25, INK, { size: 1 });
  s.ellipse(18, 26, 23, 30, WHITE, { fill: true });
  s.ellipse(25, 26, 30, 30, WHITE, { fill: true });
  s.rect(20, 26, 22, 29, EYE, { fill: true });
  s.rect(26, 26, 28, 29, EYE, { fill: true });
  s.rect(21, 27, 21, 29, EYE_D, { fill: true });
  s.rect(27, 27, 27, 29, EYE_D, { fill: true });
  s.line(18, 26, 23, 26, INK, { size: 1 });
  s.line(25, 26, 30, 26, INK, { size: 1 });

  s.px(24, 32, SKIN_S);
  s.line(22, 35, 26, 35, INK, { size: 1 });

  s.rect(29, 49, 39, 60, NOTE, { fill: true });
  s.rect(30, 50, 38, 59, WHITE, { fill: true });
  s.line(32, 53, 36, 53, NOTE, { size: 1 });
  s.line(32, 56, 36, 56, NOTE, { size: 1 });

  s.outline(INK);
  return s;
}

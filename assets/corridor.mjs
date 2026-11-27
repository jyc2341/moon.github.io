export const size = [128, 80];
export const title = 'corridor';

const SKY = '#202A55';
const SKY_L = '#3C4C86';
const MOON = '#FFF3C4';
const MOON_G = '#D8DFF7';
const FLOOR = '#4A3B52';
const FLOOR_L = '#6A5670';
const WALL = '#3A3352';
const FRAME = '#8A7496';
const PINK = '#FFB7D5';

export default function draw(s) {
  for (let y = 0; y < 52; y++) {
    s.line(0, y, 127, y, y < 26 ? SKY_L : SKY, { size: 1 });
  }

  const stars = [[9,6],[22,11],[38,5],[51,13],[67,7],[83,12],[100,6],[117,15],[15,20],[72,21],[105,24]];
  stars.forEach(([x, y], i) => s.px(x, y, i % 3 === 0 ? MOON : MOON_G));

  s.circle(93, 18, 11, MOON_G, { fill: true });
  s.circle(93, 17, 9, MOON, { fill: true });
  s.px(90, 14, '#E8DCA5');
  s.px(97, 20, '#E8DCA5');

  for (let x = 0; x < 128; x++) {
    const h = 40 + Math.round(4 * Math.sin(x / 11) + 2 * Math.sin(x / 4));
    for (let y = h; y < 52; y++) s.px(x, y, '#2B3357');
  }

  for (let i = 0; i < 4; i++) {
    const x0 = 8 + i * 31;
    s.rect(x0, 3, x0 + 1, 51, FRAME, { fill: true });
    s.rect(x0, 25, x0 + 28, 26, FRAME, { fill: true });
    s.rect(x0 + 27, 3, x0 + 28, 51, FRAME, { fill: true });
  }
  s.rect(0, 0, 127, 2, WALL, { fill: true });
  s.rect(0, 50, 127, 52, FRAME, { fill: true });
  s.rect(0, 52, 127, 56, WALL, { fill: true });

  s.rect(0, 56, 127, 79, FLOOR, { fill: true });
  for (let i = 0; i < 9; i++) {
    const y = 57 + i * 3;
    s.line(0, y, 127, y, FLOOR_L, { size: 1 });
  }
  for (let x = -60; x <= 188; x += 22) {
    s.line(64, 56, x, 79, FLOOR_L, { size: 1 });
  }

  s.rect(2, 2, 6, 56, WALL, { fill: true });
  s.rect(120, 2, 125, 56, WALL, { fill: true });
  s.line(3, 3, 3, 55, FRAME, { size: 1 });
  s.line(121, 3, 121, 55, FRAME, { size: 1 });

  const petals = [[18,14],[35,33],[58,12],[74,38],[108,32],[13,44],[86,46],[45,20],[119,40]];
  petals.forEach(([x, y], i) => {
    s.px(x, y, PINK);
    s.px(x + 1, y + (i % 2), PINK);
  });

  s.circle(64, 8, 4, '#FFD98A', { fill: true });
  s.line(64, 0, 64, 4, FRAME, { size: 1 });

  return s;
}

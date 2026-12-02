'use strict';

// The first paths establish each silhouette. The inner paths fold over one another
// toward the rolled center. Each flower uses one of two hand-drawn petal arrangements.
const petalShapes = {
  open: [
    'M-91 9C-109-4-102-32-83-38C-87-57-65-72-46-62C-39-79-16-82-3-71C13-86 40-78 48-64C67-73 89-57 87-42C108-39 116-16 104-1C115 15 98 38 77 43C70 60 44 70 24 66C4 82-25 74-40 65C-62 65-84 54-86 39C-104 36-111 19-91 9Z',
    'M-91 9C-71 19-48 19-27 8C-15 3-5 0 10 2C-8 13-20 28-19 40C-37 36-49 47-65 41C-76 36-85 27-91 9Z',
    'M-83-38C-69-40-49-32-39-19C-30-8-31 4-27 8C-53 9-69-2-78-14C-83-22-86-30-83-38Z',
    'M-46-62C-50-46-40-32-25-27C-13-24-4-29 2-37C-12-52-22-64-46-62Z',
    'M-3-71C9-62 19-59 31-58C48-57 62-50 66-38C51-38 40-33 34-24C28-41 10-45 2-37C-6-47-14-60-3-71Z',
    'M48-64C69-60 77-52 76-42C72-34 63-29 59-22C78-24 92-18 104-1C100-23 93-34 87-42',
    'M104-1C93-3 84 3 77 9C65 20 49 21 33 15C34 29 49 37 65 34C79 33 96 20 104-1Z',
    'M-86 39C-69 55-48 57-28 51C-8 45 6 51 24 66C7 64-3 71-17 68C-45 64-52 54-65 52',
    'M77 43C58 43 52 49 43 55C23 60 1 54-19 40C-7 28 4 25 19 29C25 32 36 40 45 37',
    'M-39-19C-22-24-13-12 0-14C14-16 22-18 29-26C33-14 25-4 13 1C-1 9-19 6-29-4',
    'M10 2C23 1 38-2 46-16C52-28 66-29 77-18C63-17 66-7 56 0C46 10 42 12 33 15C26 17 15 13 10 2Z',
    'M-25-27C-23-38-11-47 1-46C13-46 19-41 25-35C13-38 6-34 4-29C3-25 8-22 15-24C16-27 12-29 9-27',
    'M-18-25C-16-18-5-16 1-20C6-23 13-18 19-21C24-23 25-29 22-32',
    'M-19 40C-17 28-5 21 6 20C20 19 31 23 33 33',
    'M-72 14C-58 19-44 20-34 16M-69-29C-59-24-54-17-52-12M51 48C40 52 27 51 19 48M82 14C76 21 63 26 56 25M-30-54C-24-51-20-46-19-42'
  ],
  cupped: [
    'M-92-4C-102-20-94-38-77-43C-72-61-49-67-34-60C-25-76-3-81 11-70C26-76 44-68 51-57C69-63 90-50 89-35C109-34 116-12 103 4C107 19 93 35 77 40C67 58 47 71 26 72C11 79-13 78-27 68C-47 69-66 58-72 45C-88 43-103 27-98 12C-97 5-96 0-92-4Z',
    'M-92-4C-80-10-64-7-53 0C-38 11-23 11-11 6C-18 22-44 31-65 25C-80 21-88 12-92-4Z',
    'M-77-43C-64-46-52-37-47-24C-43-13-28-10-15-10C-23-3-37 0-51-2C-72-7-85-24-77-43Z',
    'M-34-60C-32-45-24-39-10-36C0-33 10-39 13-50C0-59-12-65-34-60Z',
    'M11-70C26-63 27-50 40-45C50-41 60-39 64-26C52-23 41-29 34-32C28-40 23-45 13-50',
    'M51-57C51-48 68-49 73-39C78-28 70-22 66-15C85-22 96-13 103 4C98-15 93-24 89-35',
    'M103 4C88 0 81 13 70 17C59 22 45 18 34 10C35 26 48 39 64 36C84 33 96 18 103 4Z',
    'M-98 12C-86 27-67 35-43 34C-25 34-21 27-11 26C-14 40-5 50 6 57C-17 65-40 57-55 49C-71 39-81 41-90 30',
    'M77 40C58 41 44 51 33 59C22 65 4 65-9 58C-2 49 6 46 18 46C30 46 39 41 48 34',
    'M-27 68C-13 68-2 72 12 71C25 70 36 64 43 62M-11 26C1 23 17 27 25 34C30 38 35 42 37 46',
    'M-47-24C-31-23-20-14-9-14C2-14 16-19 23-28C29-17 19-7 9-2C2 2-5 2-11 6',
    'M9-2C24-1 36-7 43-16C50-25 59-25 66-15C58-9 57 0 46 5C36 12 26 13 17 9C13 7 10 3 9-2Z',
    'M-10-36C-7-47 5-52 15-47C25-42 31-34 29-27C25-31 20-34 13-34C5-34 2-30 5-26C10-23 16-28 13-29',
    'M-21-34C-23-27-13-22-5-22C1-22 3-24 5-26M-66 8C-55 14-38 18-25 13M66 27C75 26 81 21 86 15M-37 45C-31 49-21 51-15 50'
  ]
};

const stems = [
  'M291 615C261 550 261 489 279 425C310 315 291 212 280 127',
  'M287 611C306 517 248 424 204 335C183 293 165 252 149 209',
  'M271 615C279 502 332 414 375 324C393 286 409 235 419 193',
  'M275 613C251 545 189 481 154 418C137 387 120 361 109 329',
  'M291 612C298 541 353 491 398 426C415 402 436 374 444 344',
  'M282 615C271 539 315 504 343 466C366 435 379 405 375 371',
  'M284 613C297 547 238 510 213 478C188 446 185 422 186 387'
];

// Leaves are rooted at (0, 0) and point up and to the right.
const leafOutline = 'M0 0C7-9 5-23 17-37L25-40L27-46L38-49L42-55L56-57L61-61C76-61 90-68 105-72C99-59 98-47 93-39L87-36L86-30L77-25L75-19L64-17L60-12L47-13L43-8C27-10 14-1 0 0Z';
const narrowLeaf = 'M0 0C12-13 16-34 33-43C53-53 80-55 105-72C99-51 88-25 66-16C44-6 20-8 0 0Z';
const leafVeins = 'M2-1C35-17 68-38 103-70M16-9Q21-26 33-42M28-15Q40-12 57-15M36-21Q43-39 57-55M49-29Q64-25 77-30M59-36Q66-48 77-59M71-44Q82-43 92-48M81-51L91-62';
const leaves = [
  [271,536,-122,.95], [292,550,-22,.79], [263,510,189,.54], [299,507,0,.95],
  [237,507,-124,1.03], [230,473,-15,.55], [205,463,181,.75], [176,450,144,.75],
  [158,415,-126,.78], [143,394,9,.68], [130,377,169,.52],
  [327,499,20,.85], [353,479,-5,.91], [375,454,-79,.65], [393,431,16,.69],
  [417,397,22,.70], [430,375,-87,.67],
  [279,424,-116,.83], [289,386,7,.74], [294,352,-122,.59], [294,311,-11,.67],
  [290,272,-107,.58], [287,234,5,.55], [284,198,-113,.42],
  [239,417,-120,.75], [223,374,-5,.66], [208,345,160,.65], [188,301,-9,.58], [170,263,150,.6],
  [333,417,6,.85], [349,380,-94,.73], [366,347,27,.68], [384,308,-91,.63],
  [396,277,10,.55], [405,246,-75,.53], [187,420,-100,.49], [374,395,28,.47]
];

const flowers = [
  { x: 149, y: 181, scale: .79, angle: -18, kind: 'cupped', tone: 'dark', delay: 3.24, name: 'Left rose' },
  { x: 416, y: 166, scale: .79, angle: 16, kind: 'open', tone: 'pale', delay: 3.38, name: 'Right rose' },
  { x: 107, y: 317, scale: .61, angle: -20, kind: 'open', tone: 'pale', delay: 3.77, name: 'Lower left rose' },
  { x: 450, y: 324, scale: .64, angle: 20, kind: 'cupped', tone: 'dark', delay: 3.60, name: 'Lower right rose' },
  { x: 280, y: 106, scale: 1.17, angle: -5, kind: 'open', tone: 'pink', delay: 3.03, name: 'Center rose' }
];

const svgNS = 'http://www.w3.org/2000/svg';

function svgElement(tag, attributes) {
  const element = document.createElementNS(svgNS, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}

function tracedPath(d, className, delay, duration) {
  return svgElement('path', {
    d, class: 'trace ' + className, pathLength: 1,
    style: `--delay:${delay}s;--duration:${duration}s`
  });
}

function buildBouquet(svg) {
  const artwork = svgElement('g', { class: 'artwork' });
  const branches = svgElement('g', { 'aria-hidden': 'true' });
  stems.forEach((d, index) => branches.append(tracedPath(d, 'stem', 1 + index * .09, 1.65)));
  leaves.forEach(([x, y, angle, scale], index) => {
    const position = svgElement('g', { transform: `translate(${x} ${y}) rotate(${angle}) scale(${scale})` });
    const delay = 2.02 + (index / leaves.length) * 1.20;
    const d = index % 3 === 0 ? narrowLeaf : leafOutline;
    const leaf = svgElement('g', { class: 'leaf-life', style: `--breeze-delay:${-index * .38}s` });
    leaf.append(
      svgElement('path', { d, class: 'leaf-fill reveal-fill', style: `--fill-delay:${delay + .35}s` }),
      tracedPath(d, 'leaf-line', delay, .52),
      tracedPath(leafVeins, 'leaf-veins', delay + .2, .55)
    );
    position.append(leaf);
    branches.append(position);
  });
  artwork.append(branches);

  const roseButtons = flowers.map(({ x, y, scale, angle, kind, tone, delay, name }, index) => {
    const placement = svgElement('g', { transform: `translate(${x} ${y}) rotate(${angle}) scale(${scale})` });
    const rose = svgElement('g', {
      class: `rose ${tone}`, role: 'button', tabindex: '-1', 'aria-label': name,
      style: `--bloom-delay:${5.02 + index * .18}s;--breath:${6.5 + index * .75}s;--offset:${-index * 1.35}s`
    });
    const breathing = svgElement('g', { class: 'rose-life' });
    const ink = svgElement('g', { class: 'rose-ink' });
    const paths = petalShapes[kind];
    const sepals = 'M-28 57C-22 68-9 72 0 74C10 73 23 70 30 54M0 74C-7 72-17 70-24 56M0 74C10 66 15 60 17 54';
    ink.append(tracedPath(sepals, 'sepal', delay - .34, .53));
    ink.append(svgElement('path', { d: paths[0], class: 'petal-fill reveal-fill', style: `--fill-delay:${delay + .3}s` }));
    paths.forEach((d, petal) => {
      const weight = petal === 0 ? 'outer' : petal === paths.length - 1 ? 'fine' : 'fold';
      ink.append(tracedPath(d, `petal ${weight}`, delay + petal * .125, petal === 0 ? .86 : .53));
    });
    breathing.append(ink);
    rose.append(breathing, svgElement('path', { d: paths[0], class: 'rose-hit' }));
    placement.append(rose);
    artwork.append(placement);
    return rose;
  });
  svg.append(artwork);
  return roseButtons;
}

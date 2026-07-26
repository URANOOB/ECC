import sharp from "sharp";

const width = 856;
const height = 1838;
const layers = "public/scene/layers";
const tailPath =
  "M 550 715 C 648 748 752 800 794 888 C 838 980 818 1056 756 1126 C 706 1180 626 1224 572 1292 C 532 1344 512 1398 520 1460 C 494 1448 480 1422 478 1388 C 470 1316 498 1248 548 1190 C 598 1130 672 1088 710 1034 C 750 980 748 926 716 874 C 680 816 604 780 540 760 Z";
const eyesPath = "M 130 315 H 420 V 420 H 130 Z";

function mask(path) {
  return Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <path fill="white" d="${path}" />
    </svg>
  `);
}

const open = `${layers}/cat-window-open.png`;
const blink = `${layers}/cat-window-blink-full.png`;

await sharp(open)
  .composite([{ input: mask(tailPath), blend: "dest-out" }])
  .png()
  .toFile(`${layers}/cat-window-body.png`);

await sharp(open)
  .composite([{ input: mask(tailPath), blend: "dest-in" }])
  .png()
  .toFile(`${layers}/cat-window-tail.png`);

await sharp(open)
  .composite([{ input: mask(eyesPath), blend: "dest-in" }])
  .png()
  .toFile(`${layers}/cat-window-eyes-open.png`);

await sharp(blink)
  .resize(width, height, { fit: "fill" })
  .composite([{ input: mask(eyesPath), blend: "dest-in" }])
  .png()
  .toFile(`${layers}/cat-window-eyes-closed.png`);

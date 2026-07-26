import sharp from "sharp";

const layers = "public/scene/layers";

function blinkLayer(width, height, eyes) {
  const shapes = eyes
    .map(
      ({ cx, cy, rx, ry, fill }) =>
        `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" />`
    )
    .join("");
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${shapes}</svg>`
  );
}

await sharp({
  create: { width: 817, height: 1923, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
})
  .composite([
    {
      input: blinkLayer(817, 1923, [
        { cx: 286, cy: 435, rx: 48, ry: 28, fill: "#191718" },
        { cx: 528, cy: 435, rx: 48, ry: 28, fill: "#191718" }
      ])
    }
  ])
  .webp({ quality: 95, alphaQuality: 100, effort: 5 })
  .toFile(`${layers}/cat-center-eyes-closed.webp`);

await sharp({
  create: { width: 1448, height: 1086, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
})
  .composite([
    {
      input: blinkLayer(1448, 1086, [
        { cx: 1078, cy: 340, rx: 57, ry: 31, fill: "#171112" },
        { cx: 1240, cy: 326, rx: 57, ry: 31, fill: "#171112" }
      ])
    }
  ])
  .webp({ quality: 95, alphaQuality: 100, effort: 5 })
  .toFile(`${layers}/cat-left-eyes-closed.webp`);

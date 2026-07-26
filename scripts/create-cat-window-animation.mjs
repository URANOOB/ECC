import sharp from "sharp";

const layers = "public/scene/layers";
const sequence = [
  "01",
  "05",
  "08",
  "02",
  "06",
  "10",
  "03",
  "10",
  "06",
  "02",
  "08",
  "05",
  "01",
  "07",
  "09",
  "04",
  "09",
  "07",
  "01"
].map((frame) => `${layers}/cat-window-frame-${frame}.png`);
const frameDelays = [
  700, 400, 260, 220, 190, 180, 160, 180, 190, 220, 260, 400, 700, 400, 260, 220, 260, 400, 700
];
const fadeDuration = 60;
const timeline = [];
const timelineDelays = [];

for (let index = 0; index < sequence.length; index += 1) {
  const isLastFrame = index === sequence.length - 1;
  timeline.push(sequence[index]);
  timelineDelays.push(isLastFrame ? frameDelays[index] : frameDelays[index] - fadeDuration * 2);

  if (!isLastFrame) {
    const from = sequence[index];
    const to = sequence[index + 1];
    for (const opacity of [0.35, 0.7]) {
      timeline.push(
        await sharp(from)
          .composite([{ input: to, blend: "over", opacity }])
          .png()
          .toBuffer()
      );
      timelineDelays.push(fadeDuration);
    }
  }
}

await sharp(timeline, {
  join: {
    animated: true,
    background: { r: 0, g: 0, b: 0, alpha: 0 }
  }
})
  .webp({ alphaQuality: 100, delay: timelineDelays, effort: 6, loop: 0, quality: 92 })
  .toFile(`${layers}/cat-window-animated.webp`);

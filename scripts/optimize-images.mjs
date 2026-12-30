import { readdir, mkdir, stat, copyFile } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";
import assert from "node:assert/strict";

const source = "GENOME Images";
const output = "GENOME WebP";
let inputBytes = 0,
  outputBytes = 0,
  count = 0;
for (const group of await readdir(source, { withFileTypes: true })) {
  if (!group.isDirectory()) continue;
  const dir = join(output, group.name);
  await mkdir(dir, { recursive: true, mode: 0o700 });
  for (const name of await readdir(join(source, group.name))) {
    if (!/\.(jpe?g|png)$/i.test(name)) continue;
    const src = join(source, group.name, name);
    const dest = join(dir, parse(name).name + ".webp");
    const original = await sharp(src).metadata();
    const options =
      group.name === "Brand"
        ? { lossless: true }
        : {
            quality:
              group.name === "Clinical"
                ? 92
                : group.name === "Founder"
                  ? 88
                  : 84,
            smartSubsample: true,
          };
    const info = await sharp(src)
      .webp({ ...options, effort: 6 })
      .toFile(dest);
    const converted = await sharp(dest).metadata();
    for (const field of ["width", "height"])
      assert.equal(converted[field], original[field], dest);
    if (original.hasAlpha) {
      const alpha = (file) =>
        sharp(file).ensureAlpha().extractChannel(3).raw().toBuffer();
      assert((await alpha(src)).equals(await alpha(dest)), dest);
    }
    assert.equal(converted.format, "webp");
    inputBytes += (await stat(src)).size;
    outputBytes += info.size;
    count++;
  }
}
await copyFile(join(output, "Brand", "genome-web.webp"), "public/genome.webp");
console.log({
  count,
  inputBytes,
  outputBytes,
  saved: ((1 - outputBytes / inputBytes) * 100).toFixed(1) + "%",
});

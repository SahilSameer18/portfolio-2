// Explicit maintenance command for official, OFL-licensed Signature font assets.
// Never called by the website or normal review build.
import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const directory = new URL("./", import.meta.url);
const assets = new URL("../../../public/fonts/signature/", import.meta.url);
await mkdir(assets, { recursive: true });
// V3 sets Newsreader's optical-size reference to 18. Avoid downloading its entire
// optical-size axis while keeping the real 400–600 weight range.
const cssURL =
  "https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;1,6..96,500&family=Newsreader:opsz,wght@18,400..600&family=Courier+Prime&display=swap";
async function get(url) {
  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    },
  });
  if (!response.ok)
    throw new Error(`${response.status} fetching ${new URL(url).hostname}`);
  return response;
}
const css = await (await get(cssURL)).text();
const blocks = [
  ...css.matchAll(/\/\* latin \*\/\s*(@font-face\s*\{[^}]+\})/g),
].map((match) => match[1]);
if (blocks.length !== 4)
  throw new Error(
    `Expected four Latin faces, received ${blocks.length}: ${css.slice(0, 250)}`,
  );
const fonts = [];
let localCSS =
  "/* Official Latin WOFF2 subsets; see manifest.json and family OFL notices. */\n";
for (const block of blocks) {
  const family = block.match(/font-family:\s*'([^']+)'/)[1];
  const style = block.match(/font-style:\s*([^;]+)/)[1];
  const source = block.match(
    /url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.woff2)\)/,
  )[1];
  const file = `${family.toLowerCase().replaceAll(" ", "-")}-${style}-latin.woff2`;
  const bytes = Buffer.from(await (await get(source)).arrayBuffer());
  if (bytes.toString("ascii", 0, 4) !== "wOF2")
    throw new Error(`Invalid WOFF2 for ${family}`);
  await writeFile(new URL(file, assets), bytes);
  localCSS += `${block.replace(source, `/fonts/signature/${file}`)}\n`;
  fonts.push({
    family,
    style,
    weight: block.match(/font-weight:\s*([^;]+)/)[1],
    source,
    file,
    bytes: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex"),
  });
}
for (const family of ["bodonimoda", "newsreader", "courierprime"]) {
  for (const file of ["OFL.txt", "METADATA.pb"]) {
    const source = `https://raw.githubusercontent.com/google/fonts/main/ofl/${family}/${file}`;
    const text = await (await get(source)).text();
    if (file === "OFL.txt" && !text.includes("SIL OPEN FONT LICENSE"))
      throw new Error(`Missing OFL notice for ${family}`);
    await writeFile(new URL(`${family}-${file}`, file === "OFL.txt" ? assets : directory), text);
  }
}
await writeFile(new URL("fonts.css", assets), localCSS);
await writeFile(
  new URL("manifest.json", directory),
  JSON.stringify(
    {
      fetchedAt: new Date().toISOString(),
      cssURL,
      scope:
        "Signature application including hero typography, per owner instruction. Intro timing and portrait unchanged.",
      assetDirectory: "public/fonts/signature",
      combinedBytes: fonts.reduce((sum, font) => sum + font.bytes, 0),
      preloadedBytes: fonts.filter(font => font.family !== "Courier Prime").reduce((sum, font) => sum + font.bytes, 0),
      fonts,
    },
    null,
    2,
  ) + "\n",
);
console.log(
  JSON.stringify(
    { fonts, combinedBytes: fonts.reduce((sum, font) => sum + font.bytes, 0) },
    null,
    2,
  ),
);

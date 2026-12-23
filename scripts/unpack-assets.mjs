#!/usr/bin/env node
// Writes the images in packed-assets/ into public/.
//
// This version of the site was committed through a connection that could only send text, so
// its images (the phone, app icons, screens, the map, link-preview cards) arrived as base64
// text files under packed-assets/, mirroring the paths they belong at. This script turns them back
// into real files. `npm run dev` and `npm run build` run it first, so nothing needs doing
// by hand, and it does nothing once packed-assets/ is gone.
//
// To finish the job and drop this step, on your own machine:
//
//   npm run assets:unpack
//   git add public && git rm -r -q packed-assets && git commit -m "Unpack images"
//
// then delete this file and the "predev" / "prebuild" / "assets:unpack" scripts in package.json.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const packed = join(root, "packed-assets");

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

if (existsSync(packed)) {
  let written = 0;
  for (const file of walk(packed).filter((f) => f.endsWith(".b64"))) {
    const target = join(root, relative(packed, file).replace(/\.b64$/, ""));
    const bytes = Buffer.from(readFileSync(file, "utf8").replace(/\s+/g, ""), "base64");
    if (existsSync(target) && readFileSync(target).equals(bytes)) continue;
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, bytes);
    written++;
  }
  if (written) console.log(`unpack-assets: wrote ${written} image${written === 1 ? "" : "s"} into public/`);
}

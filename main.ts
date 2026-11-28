// MALAYSIA STATBOOK — hand-in program (main.ts, Node 22, standard library only).
// Copies this repository's app/ and screenshots/ into the output directory and
// writes /output/dossier.json with the kit's vendored library.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The program writes ONLY to that output directory, never to the working
// directory, and never removes the output directory itself — it clears only
// the directory's children, so a bind-mounted /output stays intact.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT ?? "/output";
const appSource = join(repoRoot, "app");
const shotsSource = join(repoRoot, "screenshots");

function clearOutputChildren(dir) {
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function copyTree(source, target) {
  cpSync(source, target, { recursive: true });
  let files = 0;
  let bytes = 0;
  const stack = [target];
  while (stack.length > 0) {
    const current = stack.pop();
    for (const child of readdirSync(current)) {
      const full = join(current, child);
      const st = statSync(full);
      if (st.isDirectory()) {
        stack.push(full);
      } else {
        files += 1;
        bytes += st.size;
      }
    }
  }
  return { files, bytes };
}

function countFiles(dir) {
  if (!existsSync(dir)) {
    return 0;
  }
  let n = 0;
  const stack = [dir];
  while (stack.length > 0) {
    const current = stack.pop();
    for (const child of readdirSync(current)) {
      const full = join(current, child);
      if (statSync(full).isDirectory()) {
        stack.push(full);
      } else {
        n += 1;
      }
    }
  }
  return n;
}

function preflightCheck() {
  if (!existsSync(join(appSource, "index.html"))) {
    throw new Error("statbook hand-in: app/index.html is missing — refusing to write an invalid entry");
  }
  const shotCount = countFiles(shotsSource);
  if (shotCount < 3 || shotCount > 4) {
    throw new Error("statbook hand-in: expected 3 or 4 screenshots, found " + shotCount);
  }
}

preflightCheck();
clearOutputChildren(outputDir);
const appCopied = copyTree(appSource, join(outputDir, "app"));
const shotsCopied = existsSync(shotsSource)
  ? copyTree(shotsSource, join(outputDir, "screenshots"))
  : { files: 0, bytes: 0 };
console.log(
  "statbook hand-in: app " + appCopied.files + " files, " + appCopied.bytes +
  " bytes; screenshots " + shotsCopied.files + " files, " + shotsCopied.bytes + " bytes"
);

// The scorer's own caps: only text_max_bytes shapes the bytes; the others refuse
// an entry the scorer would refuse (more than 4 screenshots or one over 256 KiB;
// more than 993 files and directories in app/ or 16 MiB of app files).
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log("statbook hand-in: dossier.json written, " + Buffer.byteLength(dossier, "utf8") + " bytes");

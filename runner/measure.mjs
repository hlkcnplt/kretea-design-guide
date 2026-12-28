// Counts what a program can count: sideways scroll, cut and overlapping text, contrast, small text, small targets, and the
// WCAG 2.1 A and AA rules of axe-core. The first group comes from https://kretea.com/check.js, axe-core is independent of Kretea.
//   node measure.mjs
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pool, runFolders, tasks } from "./lib.mjs";
import { open, withBrowser } from "./shoot.mjs";

const axe = fs.readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const check = await (await fetch("https://kretea.com/check.js")).text();
const SIZES = { page: [[1440, 900], [390, 844]], email: [[800, 900], [390, 844]], slides: [[1600, 900]], poster: [[1080, 1350]], pdf: [[1240, 1754]] };

await pool(runFolders(), 4, ({ task, dir }) => withBrowser(async (browser) => {
  const { kind, file } = tasks[task];
  const result = {};
  for (const [width, height] of SIZES[kind]) {
    const page = await open(browser, path.join(dir, file), width, height);
    await page.setBypassCSP(true);
    await page.addScriptTag({ content: check });
    await page.addScriptTag({ content: axe });
    result[width] = await page.evaluate(async (print) => {
      const { problems } = kreteaCheck(print ? { minText: 9.3 } : {}); // 9.3px is 7pt, the smallest text for paper
      const { violations } = await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"], resultTypes: ["violations"] });
      return { problems: Object.fromEntries(problems.map((p) => [p.kind, p.count])), axe: Object.fromEntries(violations.map((v) => [v.id, v.nodes.length])) };
    }, kind === "pdf");
    await page.close();
  }
  fs.writeFileSync(path.join(dir, "measure.json"), JSON.stringify(result, null, 2));
  console.log("measured", dir);
}));

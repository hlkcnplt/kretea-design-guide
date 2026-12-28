// Adds it all up.
//   node report.mjs
import fs from "node:fs";
import path from "node:path";
import { options, runFolders } from "./lib.mjs";

const o = options({ out: "judged.jsonl" });
const runs = runFolders();
const read = (run, name) => (fs.existsSync(path.join(run.dir, name)) ? JSON.parse(fs.readFileSync(path.join(run.dir, name), "utf8")) : undefined);
const average = (list) => (list.length ? (list.reduce((a, b) => a + b, 0) / list.length).toFixed(1) : "-");

for (const model of new Set(runs.map((r) => r.model))) {
  console.log(`\n${model}`);
  for (const condition of ["without", "with"]) {
    const mine = runs.filter((r) => r.model === model && r.condition === condition);
    const made = mine.map((r) => read(r, "run.json")).filter(Boolean);
    const measured = mine.map((r) => read(r, "measure.json")).filter(Boolean);
    const problems = measured.map((m) => Object.values(m).reduce((sum, size) => sum + Object.values(size.problems).reduce((a, b) => a + b, 0), 0));
    const rules = measured.map((m) => new Set(Object.values(m).flatMap((size) => Object.keys(size.axe))).size);
    console.log(`  ${condition.padEnd(8)} ${mine.length} designs, ${average(made.map((r) => r.seconds))}s, ${average(made.map((r) => r.usage.output))} tokens written, opened the link in ${made.filter((r) => r.opened.some((url) => /kretea\.com/.test(url))).length}, ${average(problems)} measured problems, ${average(rules)} axe rules broken`);
  }
}

if (fs.existsSync(o.out)) {
  const rows = fs.readFileSync(o.out, "utf8").trim().split("\n").map((line) => JSON.parse(line));
  console.log("\nblind comparisons: with the link / same / without");
  for (const key of ["overall", "fit", "visual", "clarity", "craft"]) {
    const count = (value) => rows.filter((r) => r[key] === value).length;
    console.log(`  ${key.padEnd(8)} ${count("with")} / ${count("same")} / ${count("without")}`);
  }
}

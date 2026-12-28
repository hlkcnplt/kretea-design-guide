// Shows a judge both designs for the same task, without saying which is which, once in each order.
// The judge can be any model that sees pictures. A different maker's model than the designer's is best.
//   API_KEY=... node judge.mjs --base https://api.openai.com/v1 --model <judge>
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { chat, options, pool, runFolders, tasks } from "./lib.mjs";

const o = options({ parallel: 4, out: "judged.jsonl" });
if (!o.base || !o.model) throw new Error("Give --base (the address of the API) and --model");

const ROLE = "You are an experienced design director. You compare two designs made for the same brief and say which one you would ship. You judge what you can see in the pictures. Be exact and fair, and do not favor a style.";
const QUESTION = `Which design is better?

- fit: which one belongs more to this subject and its audience?
- visual: which one looks better designed (type, color, composition, pictures)?
- clarity: in which one does the reader find what matters faster?
- craft: which one is executed more cleanly (alignment, spacing, no overlaps, nothing cut off)?
- broken: which one has a visible defect such as overlapping or cut-off text, a blank area, or content that doesn't fit?
- overall: which one would you ship?
- why: one sentence, naming what decided it.

Answer A or B. Use "same" only when you really can't separate them. For broken, answer A, B, both or neither.
Answer with JSON only: {"fit":"","visual":"","clarity":"","craft":"","broken":"","overall":"","why":""}`;

const GAP = 24;
const canvas = (width, height, parts) => sharp({ create: { width, height, channels: 3, background: "#808080" } }).composite(parts).jpeg({ quality: 88 }).toBuffer();

/** Cuts a tall picture into screens and puts them next to each other. */
async function strip(file, screen, most, cell) {
  const { width, height } = await sharp(file).metadata();
  const count = Math.min(most, Math.max(1, Math.ceil((height - screen * 0.15) / screen)));
  const parts = await Promise.all(Array.from({ length: count }, async (_, i) => ({
    input: await sharp(file).extract({ left: 0, top: i * screen, width, height: Math.min(screen, height - i * screen) }).resize({ width: cell }).png().toBuffer(),
    left: GAP + i * (cell + GAP),
    top: GAP,
  })));
  return canvas(count * (cell + GAP) + GAP, Math.round((screen * cell) / width) + 2 * GAP, parts);
}

async function views({ dir, task }) {
  const desktop = path.join(dir, "desktop.png");
  const phone = path.join(dir, "phone.png");
  const onPhone = fs.existsSync(phone) ? [["on a phone, screen by screen", await strip(phone, 844, 4, 390)]] : [];
  switch (tasks[task].kind) {
    case "pdf":
      return [["printed pages", await sharp(desktop).resize({ width: 2400, withoutEnlargement: true }).jpeg({ quality: 88 }).toBuffer()]];
    case "poster":
      return [["poster", await sharp(desktop).jpeg({ quality: 88 }).toBuffer()]];
    case "slides": {
      const small = await sharp(desktop).resize({ width: 800 }).png().toBuffer();
      const { height } = await sharp(small).metadata();
      const half = Math.ceil(height / 2);
      const column = (top, rows) => sharp(small).extract({ left: 0, top, width: 800, height: rows }).png().toBuffer();
      return [["all slides, first half on the left", await canvas(1672, half + 48, [{ input: await column(0, half), left: 24, top: 24 }, { input: await column(half, height - half), left: 848, top: 24 }])]];
    }
    case "email":
      return [["on a computer, continued to the right", await strip(desktop, 1100, 3, 800)], ...onPhone];
    default:
      return [["on a computer, top of the page", await strip(desktop, 1000, 1, 1440)], ["on a computer, whole page, continued to the right", await strip(desktop, 1500, 4, 620)], ...onPhone];
  }
}

const runs = runFolders().filter((run) => fs.existsSync(path.join(run.dir, "desktop.png")));
const pairs = runs.filter((r) => r.condition === "with").flatMap((w) => {
  const without = runs.find((r) => r.condition === "without" && r.model === w.model && r.task === w.task && r.number === w.number);
  return without ? [{ with: w, without }] : [];
});
const done = new Set(fs.existsSync(o.out) ? fs.readFileSync(o.out, "utf8").trim().split("\n").filter(Boolean).map((line) => { const r = JSON.parse(line); return [r.model, r.task, r.number, r.judge, r.first].join(); }) : []);

await pool(pairs.flatMap((pair) => ["with", "without"].map((first) => ({ pair, first }))), Number(o.parallel), async ({ pair, first }) => {
  const second = first === "with" ? "without" : "with";
  const { model, task, number } = pair.with;
  if (done.has([model, task, number, o.model, first].join())) return;
  const show = async (name, run) => [{ type: "text", text: `Design ${name}` }, ...(await views(run)).flatMap(([label, data]) => [{ type: "text", text: `Design ${name}, ${label}:` }, { type: "image_url", image_url: { url: `data:image/jpeg;base64,${data.toString("base64")}` } }])];
  const brief = tasks[task].prompt.replace(/ (Write it as|Tek bir HTML).*$/, "");
  const content = [{ type: "text", text: `The brief: "${brief}"` }, ...(await show("A", pair[first])), ...(await show("B", pair[second])), { type: "text", text: QUESTION }];
  try {
    const reply = await chat(o, { messages: [{ role: "system", content: ROLE }, { role: "user", content }] });
    const answer = JSON.parse(reply.choices[0].message.content.match(/\{[\s\S]*\}/)[0]);
    const named = (value) => ({ A: first, B: second })[value] ?? value;
    const row = { model, task, number, judge: o.model, first, ...Object.fromEntries(["fit", "visual", "clarity", "craft", "broken", "overall"].map((k) => [k, named(answer[k])])), why: answer.why };
    fs.appendFileSync(o.out, `${JSON.stringify(row)}\n`);
    console.log(`${model} ${task} ${number}: ${row.overall}`);
  } catch (error) {
    console.log(`error  ${model} ${task} ${number}: ${error.message}`);
  }
});

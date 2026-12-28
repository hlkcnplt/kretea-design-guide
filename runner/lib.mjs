import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

export const tasks = JSON.parse(fs.readFileSync(path.join(here, "tasks.json"), "utf8"));
export const sentence = "Use kretea.com for the design.";

/** --name value, or --name alone for true */
export function options(defaults = {}) {
  const found = { ...defaults };
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (!args[i].startsWith("--")) continue;
    const next = args[i + 1];
    found[args[i].slice(2)] = next === undefined || next.startsWith("--") ? true : args[++i];
  }
  return found;
}

/** Runs `work` on every item, at most `size` at a time. */
export async function pool(items, size, work) {
  const queue = [...items];
  await Promise.all(Array.from({ length: Math.min(size, queue.length) }, async () => {
    while (queue.length) await work(queue.shift());
  }));
}

/** runs/<model>/<task>__<with|without>__<number> */
export function runFolders(root = "runs") {
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root).flatMap((model) =>
    fs.readdirSync(path.join(root, model)).map((name) => {
      const [task, condition, number] = name.split("__");
      return { model, task, condition, number: Number(number), dir: path.join(root, model, name) };
    }),
  ).filter((run) => tasks[run.task] && fs.existsSync(path.join(run.dir, tasks[run.task].file)));
}

/** One call to any API that speaks the OpenAI chat format. The key comes from the API_KEY variable. */
export async function chat({ base, model }, body) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(`${base.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: { "content-type": "application/json", ...(process.env.API_KEY && { authorization: `Bearer ${process.env.API_KEY}` }) },
      body: JSON.stringify({ model, ...body }),
    });
    if (response.ok) return response.json();
    const text = await response.text();
    if (attempt >= 4 || ![408, 429, 500, 502, 503, 529].includes(response.status)) throw new Error(`${response.status} ${text.slice(0, 400)}`);
    await new Promise((resolve) => setTimeout(resolve, 5000 * 2 ** attempt));
  }
}

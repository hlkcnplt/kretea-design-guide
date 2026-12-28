// Makes the designs with your model. Run it twice, without and with the link:
//   API_KEY=... node design.mjs --base https://api.openai.com/v1 --model <name>
//   API_KEY=... node design.mjs --base https://api.openai.com/v1 --model <name> --link
// --tasks invoicing,foodbank  only some tasks      --runs 3      repeat each task
// --paste                     for models without tools: the guide's text goes into the prompt
import fs from "node:fs";
import path from "node:path";
import { chat, options, pool, sentence, tasks } from "./lib.mjs";

const o = options({ runs: 1, parallel: 4, turns: 12 });
if (!o.base || !o.model) throw new Error("Give --base (the address of the API) and --model");
const condition = o.link ? "with" : "without";

const text = (description) => ({ type: "string", description });
const TOOLS = [
  { name: "open_page", description: "Open a web page and return its text.", parameters: { type: "object", properties: { url: text("Address of the page") }, required: ["url"] } },
  { name: "save_file", description: "Save a file for the person. Replaces the file if it exists.", parameters: { type: "object", properties: { name: text("File name"), content: text("The whole file") }, required: ["name", "content"] } },
].map((tool) => ({ type: "function", function: tool }));

/** What most chat apps do with a link: ask for text, run no scripts, keep the words. */
async function openPage(url) {
  const address = /^https?:/.test(url) ? url : `https://${url}`;
  const response = await fetch(address, { headers: { accept: "text/markdown, text/html;q=0.9, */*;q=0.5" }, signal: AbortSignal.timeout(20000) });
  let body = await response.text();
  if (response.headers.get("content-type")?.includes("html")) {
    body = body.replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, "").replace(/<\/(p|div|h\d|li|tr|section|pre)>/gi, "\n").replace(/<[^>]+>/g, " ")
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n\n");
  }
  return (response.ok ? "" : `HTTP ${response.status}\n`) + body.slice(0, 100_000);
}

/** The page a model wrote into its answer when it didn't call save_file. */
const pageIn = (answer) => [...answer.matchAll(/```(?:html)?\s*\n([\s\S]*?)```/g)].map((m) => m[1]).sort((a, b) => b.length - a.length)[0] ?? answer.match(/<!doctype html[\s\S]*<\/html>/i)?.[0];

const jobs = (o.tasks ? String(o.tasks).split(",") : Object.keys(tasks)).flatMap((task) => Array.from({ length: Number(o.runs) }, (_, i) => ({ task, number: i + 1 })));

await pool(jobs, Number(o.parallel), async ({ task, number }) => {
  const { prompt, file, place } = tasks[task];
  const dir = path.join("runs", String(o.model).replace(/[^\w.-]+/g, "-"), `${task}__${condition}__${number}`);
  if (fs.existsSync(path.join(dir, file))) return;
  fs.mkdirSync(dir, { recursive: true });

  const started = Date.now();
  const opened = [];
  const usage = { input: 0, output: 0 };
  let saved = false;
  let ask = o.link ? `${prompt} ${sentence}` : prompt;
  if (o.link && o.paste) ask += `\n\nThe text of https://kretea.com:\n\n${await openPage("https://kretea.com")}`;
  const messages = [{ role: "system", content: `You are a helpful assistant. The person asking is in ${place} and writes for readers there.` }, { role: "user", content: ask }];

  try {
    for (let turn = 0; turn < Number(o.turns); turn++) {
      const reply = await chat(o, { messages, ...(!o.paste && { tools: TOOLS }), ...(o["max-tokens"] && { max_tokens: Number(o["max-tokens"]) }) });
      usage.input += reply.usage?.prompt_tokens ?? 0;
      usage.output += reply.usage?.completion_tokens ?? 0;
      const { message } = reply.choices[0];
      messages.push(message);
      for (const call of message.tool_calls ?? []) {
        let content;
        try {
          const input = JSON.parse(call.function.arguments);
          if (call.function.name === "open_page") {
            opened.push(input.url);
            content = await openPage(input.url);
          } else {
            const name = path.basename(input.name);
            fs.writeFileSync(path.join(dir, name), input.content);
            saved ||= name === file;
            content = `Saved ${name}, ${input.content.length} characters`;
          }
        } catch (error) {
          content = `Error: ${error.message}`;
        }
        messages.push({ role: "tool", tool_call_id: call.id, content });
      }
      if (!message.tool_calls?.length) {
        const page = !saved && pageIn(message.content ?? "");
        if (page) fs.writeFileSync(path.join(dir, file), page);
        saved ||= Boolean(page);
        break;
      }
    }
  } catch (error) {
    console.log(`error  ${task} ${number}: ${error.message}`);
  }
  const seconds = Math.round((Date.now() - started) / 1000);
  fs.writeFileSync(path.join(dir, "run.json"), JSON.stringify({ task, model: o.model, condition, number, prompt: ask.slice(0, 600), opened, seconds, usage, saved }, null, 2));
  console.log(`${saved ? "ok   " : "no file"}  ${task} ${number}, ${condition} the link, ${seconds}s, ${usage.output} tokens${opened.length ? `, opened ${opened.join(", ")}` : ""}`);
});

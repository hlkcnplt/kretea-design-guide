# Test it with your model

These scripts make the same designs with and without the link, take pictures, count problems and ask a judge which one is better. They work with any API that speaks the OpenAI chat format, including a model on your own computer.

You need Node 20 or newer.

```bash
git clone https://github.com/hlkcnplt/kretea-design-guide
cd kretea-design-guide/runner
npm install
```

## 1. Make the designs

Once without the link and once with it:

```bash
export API_KEY=...
node design.mjs --base https://api.openai.com/v1 --model your-model
node design.mjs --base https://api.openai.com/v1 --model your-model --link
```

In PowerShell, set the key with `$env:API_KEY = "..."`.

| Option | |
|---|---|
| `--tasks invoicing,foodbank` | Only some tasks. All ten are in `tasks.json` |
| `--runs 3` | Repeat each task |
| `--parallel 2` | How many at the same time. The default is 4. Use 1 for a local model |
| `--max-tokens 16000` | If your API cuts long answers short |
| `--paste` | For a model without tools. The text of kretea.com goes into the prompt instead |

Start with one task to see what it costs: `--tasks filmposter`.

The model gets two tools, one that opens a web page as text and one that saves a file. That is what a normal chat app gives it.

## 2. Take pictures and count problems

```bash
node shoot.mjs
node measure.mjs
```

## 3. Ask a judge

The judge has to be a model that can see pictures. A model from another maker than the one that made the designs is best, because models may prefer their own style.

```bash
node judge.mjs --base https://api.openai.com/v1 --model a-model-that-sees
```

It sees every pair twice, once in each order, and isn't told what the difference is.

## 4. Add it up

```bash
node report.mjs
```

Your designs are in `runs/<model>/`. Look at them too. A number can't tell you whether you like a design.

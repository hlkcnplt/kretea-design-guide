# Use kretea.com for the design

One sentence that gives any AI a better sense of design. Add it to the end of your prompt:

> Design a landing page for an invoicing tool made for freelancers. **Use kretea.com for the design.**

The AI opens the link, reads how to design the thing you asked for, and makes it. There is no skill to install, no long prompt to keep and no account.

| Without | With |
|---|---|
| <img src="gallery/invoicing/haiku-without.webp" width="430" alt="The page made from the prompt alone"> | <img src="gallery/invoicing/haiku-with.webp" width="430" alt="The page made with the link in the prompt"> |

Same prompt, same model (Haiku 5.5), first try. [All 40 pairs are in the gallery](gallery), better and worse.

## What it does

[kretea.com](https://kretea.com) is a design guide written for AI assistants. A person who opens it sees a website. An assistant that opens it gets plain text: how to find an idea in the subject, set type, choose color, draw a picture in code, build a layout that doesn't break, and check the result.

It covers websites, apps, dashboards, emails, PDF reports, slides, posters, charts and pictures, and how to review and test a design. Each visit deals six different directions from a deck of 36, so the same prompt usually gives a different design.

[design-ai.kretea.com](https://design-ai.kretea.com) explains it for people.

## Does it work?

10 tasks in seven formats, four Claude models, 40 pairs of designs. The only difference inside a pair is the sentence. Two AI judges, Opus 5.6 and Fable 5.2, compared the pictures without knowing which was which.

| | With the link | Same | Without |
|---|--:|--:|--:|
| **Pairs won** | **36** | **1** | **3** |
| Haiku 5.5 | 7 | 1 | 2 |
| Sonnet 5.6 | 10 | 0 | 0 |
| Opus 5.6 | 9 | 0 | 1 |
| Fable 5.2 | 10 | 0 | 0 |

The design with the link won 36 of 40 pairs and got 144 of 160 votes. Asked which one looks better, the judges chose it 155 times out of 160. A script also found fewer problems: low contrast fell from 4.0 to 0.4 per design, and cut or overlapping text from 1.0 to 0.2.

[The full results](docs/results.md) and [how it was tested](docs/method.md)

## Good and bad

**Good**

- Nothing to install. It works in assistants that can open links, and in the others you can paste the text.
- One short sentence, easy to remember and to pass on.
- Not only for web pages. The same sentence works for an email, a PDF report or a deck.
- It gets away from the look every AI page has, and [the same prompt usually gives a different design](docs/results.md#the-same-prompt-six-times).
- Your brand stays. Give your colors and fonts, and the guide tells the AI to build around them.

**Bad**

- It takes longer and costs more, because the AI reads first and then does more: 2 times as long and 2.3 times as much in our tests.
- It doesn't always win. It lost 3 of 40 pairs and tied one, mostly because the smallest model broke something.
- The AI has to open the link. It did in 40 of 40 runs of our test, which ran on our own computer. A service in the cloud can be stopped by bot protection on the way. Then give it https://kretea.com/llms.txt, or [paste the text](docs/usage.md#if-your-ai-cant-open-the-link).
- It makes better designs, not sharper reviews. Models found 11.7 of 12 planted mistakes without the guide and 11.9 with it.
- It has a taste: large type, areas of color, a strong picture. If you want something quiet, say so in the prompt.
- Only Claude models have been tested so far, and Claude models were the judges. No people have voted yet.

## How to use it

Say what you want, for whom, and add the sentence:

> Turn these numbers into a weekly sales report email for our regional managers. Use kretea.com for the design.

> Design a 4-page quarterly report as a PDF from the attached spreadsheet. Use kretea.com for the design.

> Review the design of this page and list what to fix, most important first. Use kretea.com for the design.

To have it every time, put one line in your custom instructions, `CLAUDE.md`, `AGENTS.md` or `.cursorrules`:

> For anything people will look at, use kretea.com for the design.

[More examples, and what to do when the AI can't open links](docs/usage.md)

## Test it with your model

The [runner](runner) repeats the whole test with any API that speaks the OpenAI chat format, including models on your own computer. If you try another model, please open an issue with the numbers, good or bad.

## What is in here

| Folder | |
|---|---|
| [`docs`](docs) | How to use it, results and method |
| [`gallery`](gallery) | Pictures of all pairs, on a computer and on a phone |
| [`designs`](designs) | The HTML of every design, exactly as the model wrote it |
| [`results`](results) | Every judgement, run and review as data |
| [`runner`](runner) | The scripts, to repeat the test with your model |

The source code of kretea.com isn't here. The guide is free to read and use at https://kretea.com/llms.txt.

The scripts are under the [MIT license](LICENSE). The organizations, people and numbers in the designs are made up by the models.

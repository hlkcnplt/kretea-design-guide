# How it was tested

The question: does adding one sentence with a link to a prompt make the design better, when nothing else changes?

## The runs

- **Two conditions.** Without: the task. With: the same task plus "Use kretea.com for the design." No other difference in prompt, tools, settings or model.
- **Ten tasks** in seven formats: four web pages, a dashboard, app screens, an email, a PDF report, a slide deck and a poster. One of them is in Turkish. The exact prompts are in [`runner/tasks.json`](../runner/tasks.json).
- **Four models**: Claude Haiku 5.5, Sonnet 5.6, Opus 5.6 and Fable 5.2, from the smallest to the largest.
- **First tries only.** One design per task, model and condition. No retries, no picking. If a run had failed it would count as failed.
- **The setup of a plain chat app.** The model could open web pages as text and save, read and edit its own file, nothing more. It had no browser and never saw its own design. The live website answered the requests.
- **Separate tasks for improving and for measuring.** The guide was improved over nine rounds with six other tasks. The ten tasks here were written after its first draft and before its first test, and the guide was never run on them until it was finished. The designs without the guide were made earlier the same day, and we had seen some of those before the last edits.

Both conditions got the same two lines of setup: ignore the email address of the test account, and write for readers in the country of the task. Without them, details of the tester's account could end up in a design.

## The comparison

- Every design was rendered in Chrome: pages and emails at 1440 or 800 pixels and at 390 pixels, slides and the poster at their own size, the report as a printed PDF.
- Two judges, Claude Opus 5.6 and Claude Fable 5.2, saw the pictures of both designs as A and B, with the task. They weren't told that a guide exists or that there are two conditions.
- Each judge saw each pair twice, once in each order, because judges tend to favor a position. That makes four votes per pair. A pair counts for the side with more votes, and as "same" with a tie.
- The judges answered six questions: which fits the subject better, looks better, reads faster and is made more cleanly, which has a visible defect, and which one they would ship.

The judges' full instructions are in [`runner/judge.mjs`](../runner/judge.mjs).

## The measurements

A script opened every design and counted text that is cut off or overlaps, low contrast, small text, targets too small to tap and sideways scroll. That script is Kretea's own, at https://kretea.com/check.js, and the guide mentions it, so it isn't independent. The WCAG 2.1 A and AA rules were checked with [axe-core](https://github.com/dequelabs/axe-core), which is.

## The review test

Three pages with 12 planted mistakes each, such as a price that differs between the list and the summary, or a bar chart that doesn't start at zero. Models were asked to review the page with and without the sentence. A judge with the list of planted mistakes counted how many each review named, without knowing how it was made.

## The same prompt six times

One prompt, one model (Sonnet 5.6), six runs without the link and six with it, to see how alike the designs are. The six with the link were made twice, before and after a change to the guide. Both rounds are in the [results](results.md#the-same-prompt-six-times).

## What changed after the test

The guide is a living page. All numbers belong to the version of the test day. Right after it we changed these things, because the test had shown them:

- Assistants are told to stay with the six directions they are dealt, instead of reading the whole deck and picking a favorite.
- Programs like `curl` get the plain text without asking for it.
- The first lines say that the colors, fonts and layouts to use are on the page. Some tools, such as Claude Code with a small model, send a helper to read the link. It used to report that kretea.com has no brand colors, and the method got lost. In Claude Code, 1 of 4 designs by Haiku 5.5 used a dealt direction before this change and 9 of 9 after it.
- The guide covers what broke in the designs that lost or got complaints: sections that keep two columns on a phone, a dashboard's main view below the first screen, units that wrap away from their number, tails of large letters that touch the next line, phone headers that wrap and table headers that cover the first row. Its base styles now keep phones to one column and make links and buttons in headers large enough to tap.
- Every direction says which of its colors can carry words on the background, because small notes such as "Sold out" were sometimes too pale.
- The check script also reports text that touches the edge of the window. The numbers here come from the script as it was on the test day.

The first change was tested as described above. The others were only tried on the practice tasks with Haiku 5.5, not in the full test.

## What this doesn't show

- **Only Claude models were tested**, and the judges are Claude models too. Judges may favor designs that resemble what they would make. Other models may gain more, less or nothing. The [runner](../runner) works with any API that speaks the OpenAI format, so you can check.
- **No people judged.** The pictures are all here, so you can.
- **One design per cell.** Models give different results each time. The totals are meaningful, a single pair isn't.
- **Judges saw pictures**, not code, motion or behavior.
- **The tasks are short and open.** With a detailed brief or a strict design system there is less left for a guide to improve.
- **A better design isn't a better result.** Nobody measured sales, sign-ups or reading time.

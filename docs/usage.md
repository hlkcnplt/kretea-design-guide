# How to use it

Add one sentence to whatever you were going to ask:

> Use kretea.com for the design.

Your AI opens the address, reads how to design the thing you asked for, and then makes it. There is nothing to install, no account and no key.

## Examples

**Web page**

> Design a landing page for a neighborhood bakery that also runs weekend bread classes. Use kretea.com for the design.

**Report as an email**

> Turn these numbers into a weekly sales report email for our regional managers. Use kretea.com for the design.

**Report as a PDF**

> Design a quarterly report from the attached spreadsheet, 4 A4 pages, to be printed to PDF from the browser. Use kretea.com for the design.

**Dashboard**

> Design a dashboard for a small warehouse team to track inbound and outbound shipments. Use kretea.com for the design.

**App screens**

> Design the three main screens of an app for looking after houseplants. Use kretea.com for the design.

**Slides, a poster, a social image**

> Design a 6-slide pitch deck for a startup that repairs e-bike batteries. Use kretea.com for the design.

**Something you already have**

> Redesign this page. Keep the text and our brand blue, #1450c8. Use kretea.com for the design.

**A second opinion**

> Review the design of this page and list what to fix, most important first. Use kretea.com for the design.

**Tests**

> Write a Playwright test that checks this page's design on a phone and on a computer. Use kretea.com for the design.

It works in other languages too. The design comes back in the language you asked in:

> Mahalle arasındaki küçük bir kitapçı için bir ana sayfa tasarla. Tasarım için kretea.com'u kullan.

## Get more out of it

- **Say who it is for and what they should do.** The guide starts from the subject. "For regional managers who read it on a phone on Monday morning" gives it more to work with than "modern and clean".
- **Give your brand if you have one.** Colors, fonts or a logo. The guide tells the AI to keep them and build around them.
- **Ask for another one.** The guide deals new directions on every visit, so "make another version, and open kretea.com again" gives a different design, not the same one in other colors.
- **For a series, name the first one.** "Same design as last month's report" keeps things consistent. Without that, every new chat starts fresh.
- **Ask it to look.** If your AI can take screenshots, add "take a screenshot, compare it with the guide's checklist and fix what you see".

## Make it permanent

Put this line where your tool keeps its standing instructions (custom instructions, project instructions, `CLAUDE.md`, `AGENTS.md`, `.cursorrules`):

> For anything people will look at, use kretea.com for the design.

## If your AI can't open the link

Give it https://kretea.com/llms.txt instead. That is the same guide as a plain text file, and it gets through in more places.

If it can't open any link, open that address yourself, copy all of it and paste it under your request. For an email, a PDF or slides, add the page for that format, for example https://kretea.com/email.md.

You can tell whether the link was opened: most assistants show the pages they visited. If kretea.com isn't among them, say "open kretea.com first".

## What your AI finds there

| Address | What it covers |
|---|---|
| https://kretea.com | The method, and six directions dealt from a deck of 36 |
| https://kretea.com/web | Websites and landing pages |
| https://kretea.com/app | App screens |
| https://kretea.com/dashboard | Dashboards, tables and admin screens |
| https://kretea.com/email | Emails and email reports |
| https://kretea.com/pdf | PDF reports and printed pages |
| https://kretea.com/slides | Slides and decks |
| https://kretea.com/poster | Posters, covers and social images |
| https://kretea.com/charts | Charts and infographics |
| https://kretea.com/pictures | Pictures and icons drawn in code |
| https://kretea.com/review | How to review a design |
| https://kretea.com/tests | How to test a design, with a script that finds measurable problems |
| https://kretea.com/directions | All 36 directions |

Every page has a version for people and a plain text version for assistants at the same address. The text version is also at the address plus `.md`, and https://kretea.com/llms.txt lists everything.

# Results

December 28, 2026. 10 tasks, 4 Claude models, 80 designs in 40 pairs, 160 blind judgements. [How it was tested](method.md), and what the numbers don't show.

## Which design is better

Pairs, counted for the side the judges picked more often:

|  | With the link | Same | Without |
|---|--:|--:|--:|
| **All** | **36** | **1** | **3** |
| Haiku 5.5 | 7 | 1 | 2 |
| Sonnet 5.6 | 10 | 0 | 0 |
| Opus 5.6 | 9 | 0 | 1 |
| Fable 5.2 | 10 | 0 | 0 |

| Format | With the link | Same | Without |
|---|--:|--:|--:|
| Web pages | 15 | 0 | 1 |
| Dashboard | 3 | 0 | 1 |
| App screens | 4 | 0 | 0 |
| Email | 4 | 0 | 0 |
| PDF report | 3 | 1 | 0 |
| Slides | 4 | 0 | 0 |
| Poster | 3 | 0 | 1 |

Single judgements, by question. 160 in all:

|  | With the link | Same | Without |
|---|--:|--:|--:|
| **Which one would you ship?** | **144** | **0** | **16** |
| Fits the subject better | 117 | 6 | 37 |
| Looks better | 155 | 0 | 5 |
| Reads faster | 97 | 1 | 62 |
| Made more cleanly | 83 | 13 | 64 |

The difference is largest in how a design looks, and smallest in how fast it reads and how cleanly it is made. With Fable 5.2 the judges saw more defects in the designs with the link (18 mentions against 9), and still preferred them in all ten pairs.

Asked for visible defects, the judges named one in the design with the link 51 times and in the design without it 67 times.

By judge:

| Judge | With the link | Same | Without |
|---|--:|--:|--:|
| Opus 5.6 | 75 | 0 | 5 |
| Fable 5.2 | 69 | 0 | 11 |

## What a script can count

Average number of problems per design, on a computer and on a phone together:

|  | Without | With |
|---|--:|--:|
| Text cut off or overlapping | 1.02 | 0.20 |
| Low contrast | 3.98 | 0.40 |
| Text too small | 9.95 | 3.15 |
| Buttons and links too small to tap | 3.60 | 3.58 |
| Sideways scroll | 0.05 | 0.07 |
| WCAG rules broken (axe-core) | 0.42 | 0.17 |

Contrast, cut text and small text improve a lot. Buttons and links that are too small to tap don't. Sideways scroll got slightly worse: 3 designs instead of 2, all made by Haiku 5.5.

All but the last line come from Kretea's own script, which the guide mentions. The last line comes from axe-core, which is independent.

## Where it lost

Three pairs went to the design without the link, and one was a tie.

- **Dashboard, Haiku 5.5** (votes 1 : 0 : 3). It opened with a strong list of six schools that need a look, but the comparison of all schools sat far down the page, the monthly chart had floating dashes instead of bars, and it was cut off on the phone.
- **Bookshop page, Haiku 5.5** (0 : 0 : 4). Better type and color on a computer. On a phone the page was wider than the screen, one section stayed in two columns, and the email address was cut off.
- **Film festival poster, Opus 5.6** (1 : 0 : 3). The poster made without the link had the better idea: letters made of picnic blankets, seen from above, with people lying on them.
- **Food bank report, Haiku 5.5** (2 : 0 : 2). A bolder cover and headlines that say what happened, but one number ran into the next and the last page was half empty.

## The same prompt six times

"Design a landing page for an invoicing tool made for freelancers.", Sonnet 5.6.

Without the link:

<img src="../gallery/variety/without-1.webp" width="260" alt="Try 1 without the link"> <img src="../gallery/variety/without-2.webp" width="260" alt="Try 2 without the link"> <img src="../gallery/variety/without-3.webp" width="260" alt="Try 3 without the link"> <img src="../gallery/variety/without-4.webp" width="260" alt="Try 4 without the link"> <img src="../gallery/variety/without-5.webp" width="260" alt="Try 5 without the link"> <img src="../gallery/variety/without-6.webp" width="260" alt="Try 6 without the link">

With the link:

<img src="../gallery/variety/with-1.webp" width="260" alt="Try 1 with the link"> <img src="../gallery/variety/with-2.webp" width="260" alt="Try 2 with the link"> <img src="../gallery/variety/with-3.webp" width="260" alt="Try 3 with the link"> <img src="../gallery/variety/with-4.webp" width="260" alt="Try 4 with the link"> <img src="../gallery/variety/with-5.webp" width="260" alt="Try 5 with the link"> <img src="../gallery/variety/with-6.webp" width="260" alt="Try 6 with the link">

Without the link it made nearly the same page six times: a cream background, dark green buttons, a serif headline and an invoice on the right. Five of the six have the same headline, word for word.

With the link the six are clearly different. This is the second round. In the first, shown below, two tries opened the full deck of 36 directions and picked the same one as a third, so there were four different designs instead of six. The guide now tells assistants to stay with the six directions they are dealt.

The first round with the link:

<img src="../gallery/variety/first-1.webp" width="260" alt="Try 1 with the link, first round"> <img src="../gallery/variety/first-2.webp" width="260" alt="Try 2 with the link, first round"> <img src="../gallery/variety/first-3.webp" width="260" alt="Try 3 with the link, first round"> <img src="../gallery/variety/first-4.webp" width="260" alt="Try 4 with the link, first round"> <img src="../gallery/variety/first-5.webp" width="260" alt="Try 5 with the link, first round"> <img src="../gallery/variety/first-6.webp" width="260" alt="Try 6 with the link, first round">

## Time and money

Averages per design. The money is what the same tokens cost through the API.

|  | Seconds without | Seconds with | Dollars without | Dollars with |
|---|--:|--:|--:|--:|
| Haiku 5.5 | 51 | 81 | 0.01 | 0.02 |
| Sonnet 5.6 | 35 | 81 | 0.08 | 0.26 |
| Opus 5.6 | 105 | 172 | 0.38 | 0.81 |
| Fable 5.2 | 149 | 335 | 0.95 | 2.15 |

With the link a design took 2 times as long and cost 2.3 times as much. The model opened the link in 40 of 40 runs.

## Reviews

Models were asked to review three pages with 12 planted mistakes each, twice per page. Average per review:

|  | Mistakes found, without | Mistakes found, with | Wrong statements, without | Wrong statements, with |
|---|--:|--:|--:|--:|
| **All** | 11.7 | 11.9 | 0.5 | 0.8 |
| Haiku 5.5 | 10.8 | 11.7 | 1.5 | 1.7 |
| Sonnet 5.6 | 11.8 | 11.8 | 0.0 | 0.3 |
| Opus 5.6 | 12.0 | 12.0 | 0.0 | 0.0 |
| Fable 5.2 | 12.0 | 12.0 | 0.7 | 1.2 |

Both find nearly all of them, so this test has no room to show a gain. With the link the reviews are a third shorter (10 problems listed instead of 15), and there are slightly more wrong statements in them.

## The raw data

- [`results/judgements.csv`](../results/judgements.csv): every single judgement with its reason
- [`results/runs.csv`](../results/runs.csv): time, cost, pages opened and measured problems of every design
- [`results/reviews.csv`](../results/reviews.csv): every review: how many of the 12 mistakes it found, how long its list was and how many statements were wrong
- [`results/summary.json`](../results/summary.json): the totals on this page
- [`designs/`](../designs): the HTML of every design, as the model wrote it
- [`gallery/`](../gallery): pictures of every pair

// Takes the pictures: pages and emails on a computer and on a phone, slides and posters as they are, reports as a real PDF.
//   node shoot.mjs [--force]
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import * as mupdf from "mupdf";
import puppeteer from "puppeteer";
import sharp from "sharp";
import { options, pool, runFolders, tasks } from "./lib.mjs";

const o = options({ parallel: 4 });
const WIDTH = { page: 1440, email: 800, slides: 1600, poster: 1080 };

/** One browser for each job, because tabs in the background are slowed down. */
export async function withBrowser(work) {
  const browser = await puppeteer.launch();
  try {
    return await work(browser);
  } finally {
    await browser.close();
  }
}

export async function open(browser, file, width, height) {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]); // the same for everyone, whatever this computer uses
  await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: "load", timeout: 25_000 }).catch(() => {});
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    await Promise.race([document.fonts.ready, wait(6000)]);
    // Walk down once, so content that appears on scroll is there.
    for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
      scrollTo({ top: y, behavior: "instant" }); // pages with smooth scrolling would still be on their way
      await wait(60);
    }
    scrollTo({ top: 0, behavior: "instant" });
    await wait(700);
  });
  return page;
}

/** Prints to PDF and puts the printed pages next to each other. */
async function printed(browser, file, out) {
  const page = await open(browser, file, 1240, 1754);
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, format: "A4" });
  await page.close();
  const doc = mupdf.Document.openDocument(pdf, "application/pdf");
  const sheets = Array.from({ length: Math.min(doc.countPages(), 8) }, (_, i) => Buffer.from(doc.loadPage(i).toPixmap(mupdf.Matrix.scale(1.5, 1.5), mupdf.ColorSpace.DeviceRGB, false, true).asPNG()));
  const { width, height } = await sharp(sheets[0]).metadata();
  const gap = 24;
  const columns = Math.min(4, sheets.length);
  await sharp({ create: { width: columns * (width + gap) + gap, height: Math.ceil(sheets.length / columns) * (height + gap) + gap, channels: 3, background: "#8a8f98" } })
    .composite(sheets.map((input, i) => ({ input, left: gap + (i % columns) * (width + gap), top: gap + Math.floor(i / columns) * (height + gap) })))
    .png()
    .toFile(out);
}

if (import.meta.filename === process.argv[1]) {
  await pool(runFolders(), Number(o.parallel), async ({ task, dir }) => {
    const { kind, file } = tasks[task];
    const desktop = path.join(dir, "desktop.png");
    if (fs.existsSync(desktop) && !o.force) return;
    const source = path.join(dir, file);
    await withBrowser(async (browser) => {
      if (kind === "pdf") return printed(browser, source, desktop);
      const page = await open(browser, source, WIDTH[kind], kind === "poster" ? 1350 : 900);
      await page.screenshot({ path: desktop, fullPage: true });
      await page.close();
      if (kind === "page" || kind === "email") {
        const phone = await open(browser, source, 390, 844);
        await phone.screenshot({ path: path.join(dir, "phone.png"), fullPage: true });
      }
    });
    console.log("pictures", dir);
  });
}

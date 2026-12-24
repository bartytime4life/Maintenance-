// Remakes the pictures in docs/images from the sample plant and art.html.
// npm install --no-save playwright && npx playwright install chromium && node .github/art/capture.mjs
import { spawn } from "node:child_process";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const path = (name) => fileURLToPath(new URL(name, import.meta.url));
const image = (name) => path(`../../docs/images/${name}.png`);
const app = spawn(process.execPath, ["server.mjs", "--demo"], { cwd: path("../../plant/") });
await once(app.stdout, "data");
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  const open = async (view, to = page) => {
    await to.goto("http://127.0.0.1:4389/#" + view);
    await to.waitForTimeout(300);
  };
  const save = async (action) => {
    await page.locator(`form[data-action=${action}] button`).click();
    await page.getByText("Saved.").waitFor();
  };

  await open("home");
  await page.screenshot({ path: image("overview") });
  await open("asset/CV-02");
  await page.screenshot({ path: image("equipment") });
  const phone = await browser.newPage({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2 });
  await open("job/WO-0001", phone);
  await phone.screenshot({ path: image("phone-order") });

  await open("job/WO-0001");
  await page.locator("form[data-action=issue] select").selectOption("BR-6205");
  await save("issue");
  await open("home");
  await open("job/WO-0001");
  await page.screenshot({ path: image("work-order") });
  await save("prepare");
  await open("home");
  await open("suite");
  await page.screenshot({ path: image("business-apps") });

  await open("job/WO-0001");
  const order = page.locator("form[data-action=update]");
  await order.locator("[name=status]").selectOption("Complete");
  await order.locator("[name=note]").fill("Replaced the worn bearing and checked the guard.");
  await order.locator("[name=minutes]").fill("45");
  await order.locator("[name=labor]").fill("6000");
  await save("update");
  await open("history");
  await page.screenshot({ path: image("history") });

  const art = await browser.newPage({ viewport: { width: 1920, height: 1700 } });
  await art.goto(new URL("art.html", import.meta.url).href);
  await art.waitForLoadState("networkidle");
  for (const name of ["banner", "suite-map"])
    await art.locator("#" + name).screenshot({ path: image(name) });
} finally {
  await browser.close();
  app.kill();
}

import { chromium } from 'playwright';

(async () => {
    console.log("Testing discovery page navigation...");
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    
    try {
        await page.goto('https://www.skool.com/discovery?s=m', { waitUntil: 'domcontentloaded' });
        console.log("Navigated. Waiting 2 seconds...");
        await page.waitForTimeout(2000);
        console.log("Current URL:", page.url());
        console.log("Scrolling...");
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        console.log("Scrolled!");
    } catch (e) {
        console.error("Error:", e);
    }
    
    await browser.close();
})();

const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
    console.log("Starting headless browser...");
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    console.log("Navigating to Skool...");
    const response = await page.goto('https://www.skool.com/discovery', { waitUntil: 'networkidle' });
    console.log("Status code:", response.status());

    await page.waitForTimeout(5000); // 5 sec to wait
    
    await page.screenshot({ path: 'skool_debug.png', fullPage: true });
    fs.writeFileSync('skool_debug.html', await page.content());
    
    console.log("Screenshot saved to skool_debug.png");
    await browser.close();
})();

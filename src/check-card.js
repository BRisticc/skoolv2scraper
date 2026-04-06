import { chromium } from 'playwright';

(async () => {
    console.log("Starting local headless browser for analysis...");
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    
    await page.goto('https://www.skool.com/discovery', { waitUntil: 'load' });
    await page.waitForTimeout(5000); // Wait for cards to load

    const data = await page.evaluate(() => {
        // Scroll to trigger loading
        window.scrollBy(0, 500);
        
        let targetHTML = "NOT FOUND";
        // Grab all 'a' tags
        const links = document.querySelectorAll('a[href]');
        for (const a of links) {
            const text = a.textContent || '';
            // Just look for one card that has either 'Free' or '$'
            if ((text.includes('Free') || text.includes('$')) && text.length > 20 && text.length < 1000) {
                targetHTML = a.outerHTML;
                break;
            }
        }
        return targetHTML;
    });

    console.log("\n================ HTML STUCTURE OF A CARD ================\n");
    console.log(data);
    
    await browser.close();
})();

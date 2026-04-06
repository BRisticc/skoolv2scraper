import { chromium } from 'playwright';

(async () => {
    console.log("Starting local headless browser for analysis...");
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    
    await page.goto('https://www.skool.com/discovery', { waitUntil: 'load' });
    await page.waitForTimeout(3000); // 3 sec for cards to load

    const data = await page.evaluate(() => {
        // Scroll a bit to force cards
        window.scrollBy(0, 1000);
        
        let targetHTML = "NOT FOUND";
        const allElements = document.querySelectorAll('*');
        for (const el of allElements) {
            // Find an element that contains "members" and "$" and is reasonably small
            const text = el.textContent || '';
            if (text.includes('members') && text.includes('$') && text.length < 500 && text.length > 20) {
                targetHTML = el.outerHTML;
                break;
            }
        }
        return targetHTML;
    });

    console.log("\n================ HTML STUCTURE OF A CARD ================\n");
    console.log(data);
    
    await browser.close();
})();

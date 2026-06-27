const express = require('express');
const puppeteer = require('puppeteer');
const cors = require('cors');

const app = express();
app.use(cors()); // Allows your frontend index.html to communicate with this server

app.get('/api/get-stream', async (req, res) => {
    // Replace this with the target Vidking embed or player page URL
    const targetUrl = 'https://vidking.net'; 
    let browser;

    try {
        // 1. Launch a headless (invisible) browser instance
        browser = await puppeteer.launch({ 
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox'] 
        });
        
        const page = await browser.newPage();

        // Fake a realistic User-Agent to prevent anti-bot detection
        await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

        let discoveredM3u8Url = null;

        // 2. Intercept and listen to all incoming network requests
        page.on('request', request => {
            const url = request.url();
            // Look for any request containing ".m3u8"
            if (url.includes('.m3u8')) {
                discoveredM3u8Url = url;
            }
        });

        // 3. Navigate to the video page and wait for network activity to settle down
        await page.goto(targetUrl, { 
            waitUntil: 'networkidle2', 
            timeout: 30000 
        });

        // 4. (Optional Fallback) If the video requires a click to trigger the network request:
        // await page.click('#player-or-play-button-id'); 
        // await page.waitForTimeout(2000);

        if (discoveredM3u8Url) {
            console.log('Successfully Intercepted:', discoveredM3u8Url);
            res.json({ success: true, streamUrl: discoveredM3u8Url });
        } else {
            res.status(404).json({ success: false, error: 'M3U8 stream URL not found.' });
        }

    } catch (error) {
        console.error('Scraping Error:', error);
        res.status(500).json({ success: false, error: error.message });
    } finally {
        if (browser) {
            // Always close the browser instance to prevent memory leaks
            await browser.close(); 
        }
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Puppeteer interceptor running on http://localhost:${PORT}`);
});

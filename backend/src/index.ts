// backend/src/index.ts

import express from 'express';
import axios from 'axios';
import { JSDOM } from 'jsdom';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());

app.get('/', (req, res) => {
    res.send('Amazon Scraper Backend is running!');
});

async function scrapeAmazon(keyword: string) {
    const url = `https://www.amazon.com/s?k=${encodeURIComponent(keyword)}`;
    console.log(`Attempting to scrape: ${url}`);

    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                'Accept-Language': 'en-US,en;q=0.9',
            },
        });

        const dom = new JSDOM(response.data);
        const document = dom.window.document;

        const products: any[] = [];

        const productElements = document.querySelectorAll('div[data-component-type="s-search-result"]');

        console.log(`Found ${productElements.length} potential product elements.`);

        productElements.forEach((productEl) => {
            try {
                const titleEl = productEl.querySelector('h2 a span');
                const productTitle = titleEl ? titleEl.textContent?.trim() : 'N/A';

                const imageEl = productEl.querySelector('.s-image');
                const productImageUrl = imageEl ? (imageEl as HTMLImageElement).src : 'N/A';

                const ratingEl = productEl.querySelector('.a-icon-alt');
                let rating = 'N/A';
                if (ratingEl && ratingEl.textContent) {
                    const match = ratingEl.textContent.match(/(\d+\.?\d*) out of 5 stars/);
                    if (match && match[1]) {
                        rating = match[1];
                    } else {
                        rating = ratingEl.textContent.trim();
                    }
                }

                const reviewsEl = productEl.querySelector('span.a-size-base.s-underline-text');
                let numberOfReviews = 'N/A';
                if (reviewsEl && reviewsEl.textContent) {
                    const reviewsText = reviewsEl.textContent.trim().replace(/,/g, '');
                    if (!isNaN(parseInt(reviewsText))) {
                        numberOfReviews = parseInt(reviewsText).toString();
                    } else {
                        numberOfReviews = reviewsText;
                    }
                }

                products.push({
                    title: productTitle,
                    rating: rating,
                    numberOfReviews: numberOfReviews,
                    imageUrl: productImageUrl,
                });

            } catch (innerError) {
                console.error('Error parsing individual product:', innerError);
            }
        });

        return products;
    } catch (error: any) {
        console.error('Error fetching or parsing Amazon page:', error.message);
        throw new Error('Failed to scrape Amazon. Please check the keyword or try again later.');
    }
}

app.get('/api/scrape', async (req, res) => {
    const keyword = req.query.keyword as string;

    if (!keyword) {
        return res.status(400).json({ error: 'Keyword is required for scraping.' });
    }

    console.log(`Scraping request received for keyword: "${keyword}"`);

    try {
        const products = await scrapeAmazon(keyword);
        res.json(products);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'An unexpected error occurred during scraping.' });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
    console.log(`Access the scraping API at http://localhost:${PORT}/api/scrape?keyword=yourKeyword`);
});
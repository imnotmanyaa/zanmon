import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import * as cheerio from 'cheerio';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// zan.kz document URLs
const LAW_SOURCES = [
    { id: 'constitution', url: 'https://adilet.zan.kz/rus/docs/K950001000_' },
    { id: 'upk', url: 'https://adilet.zan.kz/rus/docs/K1400000231' },
    { id: 'gpk', url: 'https://adilet.zan.kz/rus/docs/K1500000377' },
    { id: 'crim-code', url: 'https://adilet.zan.kz/rus/docs/K1400000226' },
    { id: 'civil-code', url: 'https://adilet.zan.kz/rus/docs/K940001000_' }, // Общая часть ГК
    { id: 'tax-code', url: 'https://adilet.zan.kz/rus/docs/K1700000120' }
];

const DATA_DIR = path.join(__dirname, '..', 'src', 'data', 'laws');

import { exec as execCallback } from 'child_process';
import util from 'util';
const exec = util.promisify(execCallback);

async function scrapeLaw(source) {
    try {
        console.log(`Fetching ${source.id}...`);
        const { stdout, stderr } = await exec(`curl -sL "${source.url}" -H "User-Agent: Mozilla/5.0"`, { maxBuffer: 1024 * 1024 * 50 });
        if (!stdout || stdout.trim() === '') {
            throw new Error(`Failed to fetch via curl: ${stderr}`);
        }
        const html = stdout;
        const $ = cheerio.load(html);

        // The actual text is usually inside .doc_text or similar container.
        // We will extract basic text and structure.
        const contentContainer = $('.content .texta, #doc_text');
        let text = contentContainer.text().trim();

        // If we can't find specific container, fallback to body text but try to clean it
        if (!text) {
            text = $('body').text().replace(/\s+/g, ' ').trim().slice(0, 10000); // sample
        }

        // Basic parsing to extract title and articles (very simplified)
        const title = $('h1').first().text().trim() || source.id;

        const lawData = {
            id: source.id,
            title,
            sourceUrl: source.url,
            lastScraped: new Date().toISOString(),
            contentSnippet: text.slice(0, 500) + '...', // We store a snippet for now
            // In a real scenario, we would parse articles into an array:
            articles: []
        };

        // Save to JSON
        await fs.mkdir(DATA_DIR, { recursive: true });
        await fs.writeFile(
            path.join(DATA_DIR, `${source.id}.json`),
            JSON.stringify(lawData, null, 2),
            'utf-8'
        );

        console.log(`Saved ${source.id}.json successfully.`);
    } catch (error) {
        console.error(`Error scraping ${source.id}:`, error.message);
    }
}

async function main() {
    console.log('Starting laws update scrape...');
    for (const source of LAW_SOURCES) {
        await scrapeLaw(source);
        // Be polite, add small delay
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    console.log('Scrape completed.');
}

main();

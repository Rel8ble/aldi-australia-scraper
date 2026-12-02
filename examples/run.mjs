// Run the ALDI Australia Scraper & API on Apify from Node.js.
// npm install apify-client   then   APIFY_TOKEN=... node run.mjs
import { ApifyClient } from 'apify-client';
import { writeFileSync } from 'node:fs';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN ?? '<YOUR_APIFY_TOKEN>' });

const input = {
    "specialBuys": "all",
    "categories": [
        "Dairy, Eggs & Fridge"
    ],
    "searchQueries": [
        "chocolate",
        "nappies"
    ],
    "maxItems": 0,
    "store": "3000"
};

const run = await client.actor('rel8ble/aldi-au-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(`${items.length} rows`);
writeFileSync('aldi-australia-scraper.json', JSON.stringify(items, null, 2));
for (const row of items.slice(0, 5)) console.log(row.sku, row.name, row.brand);

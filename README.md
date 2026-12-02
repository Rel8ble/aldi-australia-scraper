# ALDI Australia Scraper - ALDI Prices API, Special Buys & Full Catalogue

**ALDI scraper** and unofficial **ALDI Australia prices API**: scrape aldi.com.au product prices, unit prices, pack sizes, brands, categories, images and the weekly **ALDI Special Buys** with their on-sale dates. Search by keyword, scrape whole categories, pull the entire ALDI catalogue (about 3,200 products) in one run, or look up products by SKU or URL, and export Australian grocery prices to JSON, CSV or Excel.

ALDI does not sell online in Australia, but its website lists every product with the current shelf price for the store you pick. This ALDI product scraper reads the same public data the website loads, over plain HTTP with **no headless browser and no login**. In the 12 Oct 2026 test runs every request succeeded, and the whole catalogue (3,195 products) finished in 29 seconds in an Apify cloud test at 1 GB memory. It is an independent tool: unofficial and not affiliated with, endorsed by or connected to ALDI.

> **Store page:** [ALDI Australia Scraper & API - Prices & Special Buys](https://apify.com/rel8ble/aldi-au-scraper) on Apify. I built and maintain this actor; it is a paid tool that runs on your own Apify account (Apify's free plan includes monthly credit). This repo holds free, copy-paste examples for calling it from Python and Node.

## What it extracts

- **Product**: `sku` (ALDI's 18-digit product number), `name`, `brand`, `size` (`2 l`, `200 g`, `approx. 1.9 kg per package`), product `url`, main `imageUrl` and all `images`.
- **Price**: `price` in AUD as a number, `priceText` (`$3.39`), `unitPrice` with its `unitPriceBasis` (`1 L`, `100 g`, `1 kg`) and `unitPriceText` (`$1.70 per 1 L`), and `soldBy` (`each`, `packaged-by-weight`, `loose-by-weight`) so meat and loose produce are easy to handle.
- **Category**: `department`, `category`, `categoryPath` (`Dairy, Eggs & Fridge > Milk`) and `categoryId`.
- **Special Buys**: `isSpecialBuy`, `onSaleDate` (`2026-10-14`) and `onSaleText` (`On Sale Wed 14 Oct`, `While Stocks Last`).
- **Store**: `storeId`, `storeSuburb` and `storeState` of the store the prices belong to. ALDI prices and range differ a little between stores and states.
- **Product details** (with `includeDetails`, or for products given by SKU or URL): `description`, `ingredients`, `allergenStatements` (`Contains: Eggs`, `May contain: Hazelnuts`), `storageInstructions`, `usageInstructions`, and the variant group (`variant`, `variantOptions`, `variantSkus`) for products that come in several flavours or types.
- **Bookkeeping**: `source`, `sourceQuery`, `position` in the list, `ageRestriction` (18 for liquor) and `scrapedAt`.

## Sample output

Real rows from `sample-output.json` (a cloud run of the actor), trimmed to a few columns. The full rows are in [`sample-output.json`](sample-output.json).

| name | brand | price | unitPrice | sku | size |
|---|---|---|---|---|---|
| Light Milk 2L | FARMDALE | 3.39 | 1.7 | 000000000000398691 | 2 l |
| Chocolate Ice Cream Topping 615g | BROOKDALE | 1.89 | 0.31 | 000000000365575001 | 615 g |
| Pool Chemical Buffer 2kg | POWER FORCE | 9.99 | 5 | 000000000400165001 | 2 kg |
| Baked Beans in Tomato Sauce 420g | CORALE | 1.09 | 0.26 | 000000000000261610 | 420 g |
| Gochujang Style Glaze Pork Belly Rashers | BRUEMAR | 14.84 | 26.99 | 000000000000781474 | approx. 0.55 kg per package |

## Run it

Get an API token at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations) and replace `<YOUR_APIFY_TOKEN>` (or set `APIFY_TOKEN`). Both scripts are in [`examples/`](examples/).

### Python

```bash
pip install apify-client
python examples/run.py
```

```python
from apify_client import ApifyClient

client = ApifyClient("<YOUR_APIFY_TOKEN>")
run = client.actor("rel8ble/aldi-au-scraper").call(run_input={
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
})
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
```

### Node.js

```bash
npm install apify-client
node examples/run.mjs
```

```js
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: '<YOUR_APIFY_TOKEN>' });
const run = await client.actor('rel8ble/aldi-au-scraper').call({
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
});
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
```

### One HTTP call (curl)

```bash
curl -X POST "https://api.apify.com/v2/acts/rel8ble~aldi-au-scraper/run-sync-get-dataset-items?token=<YOUR_APIFY_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"specialBuys":"all","categories":["Dairy, Eggs & Fridge"],"searchQueries":["chocolate","nappies"],"maxItems":0,"store":"3000"}'
```

All input fields are documented on the [Store page](https://apify.com/rel8ble/aldi-au-scraper) (Input tab). It also runs from the Apify console with no code, on a schedule, and from Make, Zapier, n8n or an AI agent via the [Apify MCP server](https://mcp.apify.com?tools=rel8ble/aldi-au-scraper).

## Pricing

**Pay per result: $0.75 per 1,000 results from 15 Dec 2026 (was $0.20).** One result is one product saved to the dataset. Product details (description, ingredients, allergen statements) are included at no extra charge. There is **no start fee**.

## Use cases

- **Scheduled price monitoring**: grocery price-history databases (schedule the whole catalogue daily for about $2.40 a run)
- ALDI Special Buys trackers and alerts: know what goes on sale next Wednesday and Saturday
- Supermarket price comparison: ALDI next to Coles and Woolworths, matched on unit price
- Price differences between states: run the same search for a Sydney, Melbourne, Brisbane and Perth postcode
- Market research for FMCG brands: private-label range, pack sizes and price per unit by category
- Feeding live ALDI prices to AI agents and shopping assistants via the Apify MCP server

## FAQ

### Is this an official ALDI API?

No. ALDI has no public API. This actor is unofficial and is not affiliated with, endorsed by or connected to ALDI. It reads the public product data the aldi.com.au website loads for any visitor.

### Does it need an ALDI account or a browser?

No. No login, no cookies to supply, no headless browser. It makes plain HTTPS requests.

### How do I scrape the whole ALDI catalogue?

Set `categories` to `["all"]` and `maxItems` to `0`. That is about 3,200 products; it took 29 seconds in the 12 Oct 2026 cloud test and costs about $2.40.

### How do I get this week's ALDI Special Buys?

Set `specialBuys` to `all`. You get every sale date ALDI currently lists (this week and the next few Wednesdays and Saturdays), with `onSaleDate` on every product. For one date or theme, paste its page URL into `startUrls`, for example `https://www.aldi.com.au/special-buys/2026-10-14?theme=Gardening`.

### How do I get prices for my state or store?

Put a postcode in `store` (`3000` for Melbourne, `4000` for Brisbane, `6000` for Perth) and the actor uses the nearest ALDI store ALDI's own store finder returns. Or give a store ID such as `G330`. Every result carries `storeId`, `storeSuburb` and `storeState`, and the run summary names the store.

### Why does a two-word search return so many products?

ALDI's search matches any of the words, so `cat food` returns cat products and food products. Results are sorted by relevance, so keep `maxItems` small, or use a category instead.

## Limits

- **No stock levels.** ALDI Australia does not sell online, so its website has no in-stock flag or quantity. A product being listed means it is in the range for that store.
- **No was-price or discount fields.** In our 12 Oct 2026 tests ALDI's data had no was-price for any product in any of the 6 stores we checked (NSW, VIC, QLD, SA, WA, ACT), so the actor does not output one. Track price drops by scheduling runs and comparing prices yourself.
- **Prices are per store.** Without `store` you get ALDI's default store (G452, Glenmore Park NSW). Between that store and one in Melbourne, Perth, Brisbane or Adelaide we saw 38 to 66 different prices (mostly fruit, vegetables and meat) and roughly 200 to 370 products that only one of the two stores ranges.
- **ALDI's own totals run a little high.** ALDI reported 3,214 products and returned 3,195 distinct ones. Products that come in several variants are sometimes listed once; turn on `includeDetails` to get the `variantSkus` of the others.
- **Ingredients and allergen statements are published for only about a quarter of products**, and ALDI's text is occasionally cut short at the source.
- **No barcodes, nutrition panels or customer reviews.** ALDI's website does not publish them.
- **`brand` is "BRANDED"** for some third-party products where ALDI does not name the brand in its data; the real brand is then often mentioned in the description.
- **No stores in Tasmania or the Northern Territory**, so postcodes there return an error.

## More scrapers

This is one of 150+ scrapers in the [rel8ble catalog](https://github.com/Rel8ble/rel8ble-scrapers-mcp) (leads, trade-fair exhibitors, company registers, B2B suppliers, e-commerce, jobs, real estate). All of them: [apify.com/rel8ble](https://apify.com/rel8ble).

## License

The example code in this repo is MIT licensed. The actor itself is a hosted Apify service, used under Apify's terms.

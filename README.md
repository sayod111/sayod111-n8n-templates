# SAYOD 111 n8n workflows for commercial research

[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/sayod111/sayod111-mcp-servers)
[![mcptry](https://mcptry.com/badge/io.github.sayod111/sayod111-intelligence-mcp)](https://mcptry.com/servers/io.github.sayod111/sayod111-intelligence-mcp)

Choose a workflow by its input, trigger and output. The catalog contains 13 workflow files. Five write to Google Sheets. The other workflows leave results in the n8n execution unless you connect a destination.

## Storefront catalog prices

[Download the n8n catalog comparison workflow](./13_compare_authorized_catalog_snapshots.json). Import the JSON into n8n and run it manually with the default settings. The first execution compares synthetic prices of USD 20 and USD 18 for the same Shopify variant. Its output identifies the data as synthetic. It needs no credentials.

To compare two of your own observations, open two successful catalog task runs for the same authorized storefront in Apify Console. Copy each run's default dataset ID. If you need a new observation, review and approve one run in your own Apify account. Check its status before starting another. The workflow itself only reads completed datasets.

1. In **Choose datasets**, enter the lowercase HTTPS store origin without a trailing slash and the two dataset IDs in chronological order.
2. In both **Read dataset** HTTP nodes, select the same n8n Header Auth credential. Use header name `Authorization` and value `Bearer YOUR_APIFY_TOKEN` in the credential store. Grant only the access needed to read those datasets. Keep the token out of the workflow JSON.
3. Execute manually and open **Compare observations**. Each result gives the identifier, observation times, source URLs, currencies and both prices. Reusing the same datasets initiates no Actor run.

Each export can contain up to ten product rows. Shopify uses native product and variant IDs. WooCommerce uses the observed product price. The comparison accepts numeric native IDs in the Actor's string format. Missing identity, duplicate keys, mixed storefronts and overlapping dates stop the comparison. Empty datasets return an explicit status. Missing prices, unsupported currencies and differing currencies produce separate outcomes. Row or variant absence describes only the two samples. The workflow does not estimate stock levels. For marketplace support include the run ID in the Actor's Issues tab. [Institutional quotation and invoice requests](https://sayod111.com/procurement).

For product IDs, variants, prices and source URLs, start with the [ten-product catalog task](https://apify.com/sayod111/shopify-catalog-pricing-scraper/examples/authorized-store-catalog-ten-products). Enter one authorized Shopify or WooCommerce storefront. Apify bills the customer's account. The saved task pins build 3.6.1, disables contact enrichment and sets a USD 0.025 maximum event charge per run.

In an n8n HTTP Request node, POST to `https://api.apify.com/v2/actor-tasks/SEjMOMTzeq0xa1XCX/run-sync-get-dataset-items` with your own Apify bearer credential and a JSON body containing `storeUrls` for your authorized store. Keep retries off to avoid starting a second paid run. The response is a JSON array.

## Engineering services

SAYOD 111 is the portfolio of an independent developer in Bahrain. Request installation or customization of a workflow in your own n8n environment, or ask for a fixed-scope engineering quote.

| Service | Example deliverable | Indicative fee |
|---|---|---:|
| API and webhook reliability | Duplicate-event protection, replay tests and recovery instructions | BHD 450 |
| CRM and database synchronization | Field mapping, incremental updates and a reconciliation check | BHD 750 |
| Customer-hosted data infrastructure | A pipeline for authorized sources, validated output and an operating runbook | BHD 1,200 |

Installation, customization and recurring maintenance are quoted against the systems, volume and support coverage you need. [Request a written engineering quote by email](mailto:billing@sayod111.com?subject=Engineering%20quotation%20request). Include the workflow or systems involved, the result you need and your target date. You can also copy **billing@sayod111.com** into your email app. A quote request is free and requires no SAYOD 111 account. For an agency licensing inquiry, the [procurement page](https://sayod111.com/proposal) also offers a **Request Invoice / Wire** email link.

| Workflow | Trigger | Data service | Output |
|---|---|---|---|
| [US public bids](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/01_daily_sled_gov_bids_radar.json) | Scheduled | Apify Actor | Deduplicated items in the run output |
| [Storefront marketing observations](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/01_shopify_pixel_klaviyo_audit.json) | Manual | Apify Actor | Writes to Google Sheets |
| [US adviser and trust-center research](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/01_wealthpulse_to_trust_center_audit.json) | Scheduled | Apify Actor | HTTP response in the run output |
| [US healthcare research](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/01_weekly_medtech_kol_medicare_radar.json) | Scheduled | Apify Actor | Deduplicated items in the run output |
| [US adviser domain research](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/01_weekly_new_and_updated_rias_to_dmarc_audit.json) | Scheduled | Apify Actor | HTTP response in the run output |
| [Domain and technology observations](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/02_b2b_dmarc_tech_stack_audit.json) | Manual | Apify Actor | Writes to Google Sheets |
| [US adviser firm longevity](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/02_ria_ma_boutique_longevity_upsert_sheets.json) | Scheduled | Apify Actor | Writes to Google Sheets |
| [Ashby and Greenhouse hiring activity](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/03_ashby_greenhouse_hiring_alerts.json) | Manual | Apify Actor | Writes to Google Sheets |
| [New US adviser registrations](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/03_new_ria_radar_90d_upsert_sheets.json) | Scheduled | Apify Actor | Writes to Google Sheets |
| [US UCC filings](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/10_daily_ucc1_refinance_radar.json) | Scheduled | Apify Actor | Deduplicated items in the run output |
| [US life-sciences records](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/11_weekly_biotech_nih_trials_fda_radar.json) | Scheduled | Apify Actor | Deduplicated items in the run output |
| [Weekly compound radar](https://github.com/sayod111/sayod111-n8n-templates/blob/d28048d7657aebeedf0f3b238e05ff2a603a84a0/12_sayod111_compound_radar_weekly_delta.json) | Scheduled | SAYOD Radar API | Split records in the run output |

## Preview before connecting a service

Download the workflow JSON using its file link. Open the file in a text editor or import it into an inactive n8n workflow. Inspect the trigger, the data source, the input examples and the last node. Importing a file and keeping it inactive lets you inspect the graph before an API run.

For a first look at procurement monitoring, open **US public bids**. The schedule starts an HTTP request for the SLED bid Actor on Apify. The final node deduplicates the returned items. To retain results across runs, choose your own approved destination and specify a stable record key in that destination. A Remove Duplicates node alone does not prove persistence across executions.

For a Sheets workflow, choose the destination spreadsheet and tab before enabling the writer. Check the column mapping and the deduplication or update key. Append actions can produce repeated rows when inputs recur. A workflow ending at an HTTP or split node leaves persistence to your integration.

## Connect and run

1. Confirm access to the named Actor or Radar API and check its current pricing and terms. The repository offers template files. An execution can consume provider credits.
2. Bind the service credential through your n8n credential store. Keep credentials out of exported workflow JSON. Select the input jurisdiction, volume and business purpose for your intended research.
3. Review the sample inputs and replace them with your permitted inputs. For Sheets writers, use a destination you can test before changing a production sheet.
4. Use a bounded manual run after authorizing its cost. Verify HTTP success, returned item count, empty and error handling, and any downstream writes.
5. If the workflow has a scheduled trigger, set its timezone and interval and confirm its activation status in your own n8n instance.

The workflow files were read and their node references checked at commit [d28048d7657a](https://github.com/sayod111/sayod111-n8n-templates/tree/d28048d7657aebeedf0f3b238e05ff2a603a84a0). This inspection did not execute an Actor, query a paid feed or activate a schedule.

## Quick-Start: Shopify Klaviyo & Ad Pixel Audit (`01_shopify_pixel_klaviyo_audit.json`)

**Workflow Nodes:** `When clicking Execute Workflow` -> `Run Sayod 111 (shopify-klaviyo-pixel-auditor)` -> `Append Flat Columns to Google Sheets` (plus standalone `Setup Instructions` note).

**1. Exact Input Payload (`storeUrls`):**
```json
{
  "storeUrls": [
    "https://hexclad.com",
    "https://ourplace.com"
  ]
}
```

**2. Google Sheets `Sheet1` Headers (`autoMapInputData`):**
`domain | platform | has_klaviyo | klaviyo_company_id | meta_pixel_id | tiktok_pixel_id | google_ads_id | apps_detected_csv | http_status`

Run directly on Apify Store: https://apify.com/sayod111/shopify-klaviyo-pixel-auditor

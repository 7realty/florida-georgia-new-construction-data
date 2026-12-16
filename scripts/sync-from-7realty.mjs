#!/usr/bin/env node
/**
 * Syncs public aggregate Florida & Georgia new-construction benchmarks from https://7realty.com
 * into CSV, JSON, Markdown (README.md), and static GitHub Pages HTML (docs/).
 *
 * Strict compliance guards:
 * - Zero mortgage monthly payments, interest rates, or APRs (Reg Z 12 CFR 1026.24).
 * - Zero street addresses, gated community names, or fabricated builder opinions (FTC 16 CFR 255 / 465).
 * - Includes explicit DoD / VA / HUD non-endorsement and real-estate brokerage disclosures.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://7realty.com";
const PAGES_URL = "https://7realty.github.io/florida-georgia-new-construction-data";
const REPO_URL = "https://github.com/7realty/florida-georgia-new-construction-data";
const RAW_BASE = "https://raw.githubusercontent.com/7realty/florida-georgia-new-construction-data/main/data/latest";

const decodeEntities = (s) =>
  String(s ?? "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&rsquo;/g, "'")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&le;/g, "<=")
    .replace(/&nbsp;/g, " ");

const stripTags = (html) => decodeEntities(String(html ?? "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

const firstHref = (html) => {
  const m = /href="([^"]+)"/i.exec(String(html ?? ""));
  if (!m) return "";
  return m[1].startsWith("http") ? m[1] : `${ORIGIN}${m[1]}`;
};

const parseMoney = (s) => {
  const m = /\$([0-9,]+)/.exec(String(s ?? ""));
  return m ? Number(m[1].replace(/,/g, "")) : null;
};

const parseIntCell = (s) => {
  const cleaned = String(s ?? "").replace(/[^0-9]/g, "");
  return cleaned ? Number(cleaned) : 0;
};

const fmtMoney = (n) => (typeof n === "number" && n > 0 ? `$${n.toLocaleString("en-US")}` : "—");
const fmtInt = (n) => (typeof n === "number" ? n.toLocaleString("en-US") : "0");

function parseFirstTbody(html) {
  const tbody = (/<tbody[^>]*>([\s\S]*?)<\/tbody>/i.exec(html) || [])[1] || "";
  const rows = [];
  for (const trMatch of tbody.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const tr = trMatch[1];
    const cells = [];
    for (const cellMatch of tr.matchAll(/<(th|td)[^>]*>([\s\S]*?)<\/\1>/gi)) {
      cells.push({
        text: stripTags(cellMatch[2]),
        href: firstHref(cellMatch[2]),
      });
    }
    if (cells.length) rows.push(cells);
  }
  return rows;
}

function toCsv(headers, rows) {
  const esc = (v) => {
    const s = v == null ? "" : String(v);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers.map(esc).join(","), ...rows.map((r) => headers.map((h) => esc(r[h])).join(","))].join("\n") + "\n";
}

const escHtml = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { "user-agent": "7RealtyOpenDatasetSync/1.0 (+https://github.com/7realty/florida-georgia-new-construction-data)" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return res.text();
}

async function main() {
  const [indexRaw, buildersHtml, noHoaHtml, militaryHtml, rentHtml] = await Promise.all([
    fetchText(`${ORIGIN}/data/index.json`),
    fetchText(`${ORIGIN}/builders`),
    fetchText(`${ORIGIN}/no-hoa-new-homes`),
    fetchText(`${ORIGIN}/military-bases`),
    fetchText(`${ORIGIN}/rent-vs-buy-new-construction`),
  ]);

  const idx = JSON.parse(indexRaw);
  const generatedAt = idx.generatedAt || new Date().toISOString();
  const snapshotDay = generatedAt.slice(0, 10);
  const snapshotMonth = generatedAt.slice(0, 7);

  // 1. States (pure asking-price & inventory aggregates — zero mortgage payment fields)
  const states = (idx.states || []).map((st) => ({
    state_code: st.code,
    state_name: st.name,
    communities: st.communities ?? 0,
    homes_for_sale: st.homes ?? 0,
    under_contract: st.underContract ?? 0,
    price_drops: st.priceDrops ?? 0,
    lowest_asking_price_usd: st.fromPrice ?? null,
    middle_asking_price_usd: st.prices?.median ?? null,
    homes_under_300k: st.prices?.under300k ?? 0,
    middle_price_per_sqft_usd: st.prices?.perSqft ?? null,
    url: `${ORIGIN}/${st.code === "FL" ? "florida" : "georgia"}`,
  }));

  // 2. 28 Metro Markets
  const markets = [...(idx.markets || [])]
    .sort((a, b) => (b.homes ?? 0) - (a.homes ?? 0))
    .map((m) => ({
      market_slug: m.slug,
      market_name: m.label,
      state_code: m.state,
      communities: m.communities ?? 0,
      homes_for_sale: m.homes ?? 0,
      price_drops: m.priceDrops ?? 0,
      lowest_asking_price_usd: m.fromPrice ?? null,
      middle_asking_price_usd: m.prices?.median ?? null,
      homes_under_300k: m.prices?.under300k ?? 0,
      middle_price_per_sqft_usd: m.prices?.perSqft ?? null,
      active_builders: Array.isArray(m.builders) ? m.builders.length : 0,
      top_towns: Array.isArray(m.towns)
        ? m.towns
            .slice(0, 5)
            .map((t) => `${t.name} (${t.homes})`)
            .join("; ")
        : "",
      url: `${ORIGIN}/${m.slug}`,
    }));

  // 3. Active Builders (from /builders SSR table)
  const builders = parseFirstTbody(buildersHtml).map((cells) => {
    const pricesText = cells[4]?.text || "";
    const moneyMatches = [...pricesText.matchAll(/\$([0-9,]+)/g)].map((m) => Number(m[1].replace(/,/g, "")));
    return {
      builder_name: cells[0]?.text || "",
      communities: parseIntCell(cells[1]?.text),
      homes_for_sale: parseIntCell(cells[2]?.text),
      metro_areas: parseIntCell(cells[3]?.text),
      lowest_asking_price_usd: moneyMatches[0] ?? null,
      highest_asking_price_usd: moneyMatches[1] ?? moneyMatches[0] ?? null,
      price_range_text: pricesText,
      url: cells[0]?.href || `${ORIGIN}/builders`,
    };
  });

  // 4. $0-HOA & FL $0-CDD Markets (from /no-hoa-new-homes SSR table)
  const noHoaMarkets = parseFirstTbody(noHoaHtml).map((cells) => ({
    market_name: cells[0]?.text || "",
    state_code: cells[1]?.text || "",
    no_hoa_homes: parseIntCell(cells[2]?.text),
    fl_no_hoa_and_no_cdd_homes: cells[3]?.text === "—" ? "" : parseIntCell(cells[3]?.text),
    lowest_no_hoa_asking_price_usd: parseMoney(cells[4]?.text),
    top_no_hoa_towns: (cells[5]?.text || "").replace(/\s*,\s*/g, "; "),
    url: cells[0]?.href || `${ORIGIN}/no-hoa-new-homes`,
  }));

  // 5. Military Installations <=35 miles + 2026 DoD E-5 w/ dependents BAH (from /military-bases SSR table)
  const militaryBases = parseFirstTbody(militaryHtml).map((cells) => ({
    installation_name: cells[0]?.text || "",
    metro_area: cells[1]?.text || "",
    homes_within_35_miles: parseIntCell(cells[2]?.text),
    lowest_asking_price_usd: parseMoney(cells[3]?.text),
    middle_asking_price_usd: parseMoney(cells[4]?.text),
    dod_2026_e5_with_dependents_bah_monthly_usd: parseMoney(cells[5]?.text),
    url: cells[0]?.href || `${ORIGIN}/military-bases`,
  }));

  // 6. HUD FY 2026 3BR Fair Market Rent vs. New Construction Asking Prices (from /rent-vs-buy-new-construction SSR table)
  const rentVsBuy = parseFirstTbody(rentHtml).map((cells) => ({
    market_name: cells[0]?.text || "",
    hud_fy2026_3br_fmr_monthly_usd: parseMoney(cells[1]?.text),
    annual_12mo_rent_outlay_usd: parseMoney(cells[2]?.text),
    new_homes_for_sale: parseIntCell(cells[3]?.text),
    lowest_asking_price_usd: parseMoney(cells[4]?.text),
    homes_under_300k: parseIntCell(cells[5]?.text),
    url: cells[0]?.href || `${ORIGIN}/rent-vs-buy-new-construction`,
  }));

  if (!states.length || !markets.length || !builders.length || !noHoaMarkets.length || !militaryBases.length || !rentVsBuy.length) {
    throw new Error("One or more public tables returned 0 rows; aborting sync.");
  }

  const totalHomes = states.reduce((s, r) => s + r.homes_for_sale, 0);
  const totalCommunities = states.reduce((s, r) => s + r.communities, 0);
  const totalUnder300k = states.reduce((s, r) => s + r.homes_under_300k, 0);
  const totalNoHoa = noHoaMarkets.reduce((s, r) => s + r.no_hoa_homes, 0);

  const dataset = {
    dataset: "Florida & Georgia New Construction Home Prices, No-HOA Inventory, Builder Benchmarks & Military Commute Dataset",
    publisher: {
      name: "7Realty LLC",
      url: ORIGIN,
      reviewsUrl: "https://7realtyreviews.com/",
      licenses: ["Florida Licensed Real Estate Brokerage CQ1075172", "Georgia Real Estate Firm License 83007"],
    },
    license: "https://creativecommons.org/licenses/by/4.0/",
    generatedAt,
    snapshotDate: snapshotDay,
    canonicalReports: {
      priceReport: `${ORIGIN}/new-construction-prices`,
      noHoaReport: `${ORIGIN}/no-hoa-new-homes`,
      buildersDirectory: `${ORIGIN}/builders`,
      builderComparisons: `${ORIGIN}/builders/compare`,
      militaryBaseGuides: `${ORIGIN}/military-bases`,
      rentVsBuyReport: `${ORIGIN}/rent-vs-buy-new-construction`,
    },
    totals: {
      states: states.length,
      metroMarkets: markets.length,
      activeBuilders: builders.length,
      communities: totalCommunities,
      homesForSale: totalHomes,
      homesUnder300k: totalUnder300k,
      listedNoHoaHomes: totalNoHoa,
    },
    states,
    markets,
    builders,
    noHoaMarkets,
    militaryBases,
    rentVsBuy,
  };

  // Write CSV & JSON files
  const latestDir = join(ROOT, "data", "latest");
  const snapDir = join(ROOT, "data", "snapshots", snapshotMonth);
  const docsDir = join(ROOT, "docs");
  mkdirSync(latestDir, { recursive: true });
  mkdirSync(snapDir, { recursive: true });
  mkdirSync(docsDir, { recursive: true });

  const csvFiles = {
    "states.csv": toCsv(Object.keys(states[0]), states),
    "markets.csv": toCsv(Object.keys(markets[0]), markets),
    "builders.csv": toCsv(Object.keys(builders[0]), builders),
    "no-hoa-markets.csv": toCsv(Object.keys(noHoaMarkets[0]), noHoaMarkets),
    "military-bases.csv": toCsv(Object.keys(militaryBases[0]), militaryBases),
    "rent-vs-buy.csv": toCsv(Object.keys(rentVsBuy[0]), rentVsBuy),
  };

  for (const [name, content] of Object.entries(csvFiles)) {
    writeFileSync(join(latestDir, name), content);
  }
  const datasetJson = JSON.stringify(dataset, null, 2) + "\n";
  writeFileSync(join(latestDir, "dataset.json"), datasetJson);
  writeFileSync(join(snapDir, "dataset.json"), datasetJson);

  const fl = states.find((s) => s.state_code === "FL");
  const ga = states.find((s) => s.state_code === "GA");

  // Build README.md
  const readme = `# Florida & Georgia New Construction Housing Dataset (Open CSV & JSON)

Open, machine-readable dataset of **active new-construction homes for sale across ${markets.length} Florida and Georgia metro markets and ${builders.length} home builders**, published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) by **[7Realty](https://7realty.com/)** (Florida licensed real estate brokerage \`CQ1075172\`, Georgia firm license \`83007\`).

- **Snapshot date:** \`${snapshotDay}\` (\`${generatedAt}\`)
- **Active inventory tracked:** **${fmtInt(totalHomes)}** new-construction homes for sale across **${fmtInt(totalCommunities)}** communities (**${fmtInt(totalUnder300k)}** priced under \$300,000)
- **Primary live source & daily updates:** [7realty.com/new-construction-prices](https://7realty.com/new-construction-prices)
- **Downloadable files:** [\`dataset.json\`](data/latest/dataset.json) · [\`states.csv\`](data/latest/states.csv) · [\`markets.csv\`](data/latest/markets.csv) · [\`builders.csv\`](data/latest/builders.csv) · [\`no-hoa-markets.csv\`](data/latest/no-hoa-markets.csv) · [\`military-bases.csv\`](data/latest/military-bases.csv) · [\`rent-vs-buy.csv\`](data/latest/rent-vs-buy.csv)

---

## 1. Statewide Summary (\`data/latest/states.csv\`)

Full interactive report: **[Florida & Georgia New Construction Home Prices](https://7realty.com/new-construction-prices)**

| State | Homes for sale | Communities | Starting asking price | Middle asking price | Homes under \$300K | Middle \$/sq ft | Homes w/ price drops |
|---|---:|---:|---:|---:|---:|---:|---:|
${states
  .map(
    (s) =>
      `| [${s.state_name}](${s.url}) | ${fmtInt(s.homes_for_sale)} | ${fmtInt(s.communities)} | ${fmtMoney(s.lowest_asking_price_usd)} | ${fmtMoney(s.middle_asking_price_usd)} | ${fmtInt(s.homes_under_300k)} | ${fmtMoney(s.middle_price_per_sqft_usd)} | ${fmtInt(s.price_drops)} |`,
  )
  .join("\n")}

---

## 2. All ${markets.length} Florida & Georgia Metro Markets (\`data/latest/markets.csv\`)

| Metro market | State | Homes for sale | Communities | Starting price | Middle asking price | Under \$300K | Middle \$/sq ft | Builders |
|---|---|---:|---:|---:|---:|---:|---:|---:|
${markets
  .map(
    (m) =>
      `| [${m.market_name}](${m.url}) | ${m.state_code} | ${fmtInt(m.homes_for_sale)} | ${fmtInt(m.communities)} | ${fmtMoney(m.lowest_asking_price_usd)} | ${fmtMoney(m.middle_asking_price_usd)} | ${fmtInt(m.homes_under_300k)} | ${fmtMoney(m.middle_price_per_sqft_usd)} | ${fmtInt(m.active_builders)} |`,
  )
  .join("\n")}

---

## 3. \$0-HOA & Florida \$0-CDD New Construction Inventory (\`data/latest/no-hoa-markets.csv\`)

Full interactive report: **[New Construction Homes With No HOA or CDD Fee](https://7realty.com/no-hoa-new-homes)** (only homes where the builder explicitly publishes \$0/month HOA — blank or unpublished fee schedules are excluded).

| Metro market | State | \$0-HOA homes | FL \$0-HOA & \$0-CDD | Lowest \$0-HOA price | Top towns with \$0-HOA new homes |
|---|---|---:|---:|---:|---|
${noHoaMarkets
  .map(
    (r) =>
      `| [${r.market_name}](${r.url}) | ${r.state_code} | ${fmtInt(r.no_hoa_homes)} | ${r.fl_no_hoa_and_no_cdd_homes === "" ? "—" : fmtInt(r.fl_no_hoa_and_no_cdd_homes)} | ${fmtMoney(r.lowest_no_hoa_asking_price_usd)} | ${r.top_no_hoa_towns} |`,
  )
  .join("\n")}

---

## 4. Top 25 Home Builders by Active Homes for Sale (\`data/latest/builders.csv\`)

Full directory & head-to-head comparisons: **[All ${builders.length} Builders Compared](https://7realty.com/builders)** · **[Head-to-Head Builder Comparisons](https://7realty.com/builders/compare)** (e.g., [D.R. Horton vs. Lennar](https://7realty.com/builders/compare/dr-horton-vs-lennar), [Adams Homes vs. D.R. Horton](https://7realty.com/builders/compare/adams-homes-vs-dr-horton)).

| Builder | Communities | Homes for sale | Metro areas | Published asking-price range |
|---|---:|---:|---:|---|
${builders
  .slice(0, 25)
  .map(
    (b) =>
      `| [${b.builder_name}](${b.url}) | ${fmtInt(b.communities)} | ${fmtInt(b.homes_for_sale)} | ${fmtInt(b.metro_areas)} | ${b.price_range_text} |`,
  )
  .join("\n")}

*(All ${builders.length} builders are included in [\`data/latest/builders.csv\`](data/latest/builders.csv).)*

---

## 5. Military Installations (<=35-Mile Commute) & 2026 DoD E-5 BAH (\`data/latest/military-bases.csv\`)

Full PCS & VA-eligible base guides: **[New Construction Near Florida & Georgia Military Bases](https://7realty.com/military-bases)**

| Military installation | Area | New homes (<=35 mi) | Lowest asking price | Middle asking price | 2026 E-5 w/ dep. BAH |
|---|---|---:|---:|---:|---:|
${militaryBases
  .map(
    (b) =>
      `| [${b.installation_name}](${b.url}) | ${b.metro_area} | ${fmtInt(b.homes_within_35_miles)} | ${fmtMoney(b.lowest_asking_price_usd)} | ${fmtMoney(b.middle_asking_price_usd)} | ${fmtMoney(b.dod_2026_e5_with_dependents_bah_monthly_usd)}/mo |`,
  )
  .join("\n")}

---

## 6. HUD FY 2026 3-Bedroom Fair Market Rent vs. New Construction Asking Prices (\`data/latest/rent-vs-buy.csv\`)

Full report: **[Rent vs. Buying New Construction in Florida & Georgia](https://7realty.com/rent-vs-buy-new-construction)**

| Metro market | HUD FY26 3BR FMR | 12-month rent outlay | New homes for sale | Lowest asking price | Homes under \$300K |
|---|---:|---:|---:|---:|---:|
${rentVsBuy
  .map(
    (r) =>
      `| [${r.market_name}](${r.url}) | ${fmtMoney(r.hud_fy2026_3br_fmr_monthly_usd)}/mo | ${fmtMoney(r.annual_12mo_rent_outlay_usd)}/yr | ${fmtInt(r.new_homes_for_sale)} | ${fmtMoney(r.lowest_asking_price_usd)} | ${fmtInt(r.homes_under_300k)} |`,
  )
  .join("\n")}

---

## Methodology, Citation & Disclosures

- **Source data:** Compiled from published builder inventory feeds across Florida and Georgia by [7Realty](https://7realty.com/), paired with published U.S. Department of Defense 2026 Basic Allowance for Housing (BAH) tables (E-5 with dependents) and U.S. Department of Housing and Urban Development (HUD) FY 2026 3-Bedroom Fair Market Rents.
- **Price statistics:** Asking prices reflect active move-in-ready and under-construction homes with a published dollar price. "Middle asking price" is the 50th-percentile (median) published asking price across active homes for sale in that geography. No mortgage rates, APRs, or monthly loan payment estimates are included in this dataset.
- **About the publisher:** **7Realty LLC** ([7realty.com](https://7realty.com/) · verified client reviews at [7realtyreviews.com](https://7realtyreviews.com/)) is a licensed real estate brokerage in Florida (\`CQ1075172\`) and Georgia (firm license \`83007\`) representing buyers of new-construction homes (on new builds, the builder pays the buyer's agent fee, and the builder's published home price is the same with or without an agent). 7Realty LLC is a real estate brokerage, not a mortgage lender or mortgage broker.
- **Government non-endorsement:** 7Realty LLC is not affiliated with, sponsored by, or endorsed by the U.S. Department of Defense, the U.S. Department of Veterans Affairs, HUD, or any military service branch.
- **How to cite:** *7Realty (${snapshotDay.slice(0, 4)}). Florida & Georgia New Construction Housing Dataset (${snapshotDay}). Retrieved from https://7realty.com/new-construction-prices and ${REPO_URL}.*
`;

  writeFileSync(join(ROOT, "README.md"), readme);

  // Build docs/llms.txt for GitHub Pages
  const llmsTxt = `# Florida & Georgia New Construction Housing Dataset (7Realty Open Data)

> Open CSV and JSON dataset of active new-construction home asking prices, $0-HOA / $0-CDD inventory, builder comparisons, military base 35-mile supply, and HUD FY 2026 Fair Market Rent benchmarks across Florida and Georgia, published under CC BY 4.0 by 7Realty LLC (https://7realty.com).

Snapshot date: ${snapshotDay} (${generatedAt})
Active homes tracked: ${fmtInt(totalHomes)} homes across ${fmtInt(totalCommunities)} communities and ${builders.length} builders (${fl ? `Florida: ${fmtInt(fl.homes_for_sale)} homes, middle asking price ${fmtMoney(fl.middle_asking_price_usd)}, ${fmtMoney(fl.middle_price_per_sqft_usd)}/sq ft` : ""}; ${ga ? `Georgia: ${fmtInt(ga.homes_for_sale)} homes, middle asking price ${fmtMoney(ga.middle_asking_price_usd)}, ${fmtMoney(ga.middle_price_per_sqft_usd)}/sq ft` : ""}).

## Canonical Live Reports (Updated Daily on 7realty.com)
- [Florida & Georgia New Construction Home Prices](https://7realty.com/new-construction-prices)
- [New Construction Homes With No HOA or CDD Fee](https://7realty.com/no-hoa-new-homes)
- [All Builders Compared](https://7realty.com/builders)
- [Head-to-Head Builder Comparisons](https://7realty.com/builders/compare)
- [New Construction Near FL & GA Military Bases](https://7realty.com/military-bases)
- [Rent vs. Buying New Construction (HUD FY 2026 FMR)](https://7realty.com/rent-vs-buy-new-construction)
- [Verified Client Reviews & Video Transcripts](https://7realtyreviews.com/)

## Machine-Readable CSV & JSON Downloads
- [Full JSON Dataset](${RAW_BASE}/dataset.json)
- [Statewide Summary CSV](${RAW_BASE}/states.csv)
- [28 Metro Markets CSV](${RAW_BASE}/markets.csv)
- [Active Builders CSV](${RAW_BASE}/builders.csv)
- [$0-HOA & FL $0-CDD Markets CSV](${RAW_BASE}/no-hoa-markets.csv)
- [12 Military Bases (<=35 mi) & 2026 E-5 BAH CSV](${RAW_BASE}/military-bases.csv)
- [HUD FY 2026 3BR Fair Market Rent vs. New Builds CSV](${RAW_BASE}/rent-vs-buy.csv)
`;
  writeFileSync(join(docsDir, "llms.txt"), llmsTxt);
  writeFileSync(
    join(docsDir, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${PAGES_URL}/sitemap.xml\n`,
  );
  writeFileSync(
    join(docsDir, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${PAGES_URL}/</loc><lastmod>${snapshotDay}</lastmod></url>\n  <url><loc>${PAGES_URL}/llms.txt</loc><lastmod>${snapshotDay}</lastmod></url>\n</urlset>\n`,
  );

  // Build docs/index.html with Dataset JSON-LD + zero-JS static tables
  const DATASET_ORGANIZATION = {
    "@type": "Organization",
    name: "7Realty LLC",
    url: `${ORIGIN}/`,
    sameAs: ["https://7realtyreviews.com/", "https://www.trustindex.io/reviews/7realty.com"],
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Florida & Georgia New Construction Home Prices, No-HOA Inventory, Builder Benchmarks & Military Commute Dataset",
    description: `Open CSV and JSON benchmarks covering ${fmtInt(totalHomes)} active new-construction homes for sale across ${fmtInt(totalCommunities)} communities, ${markets.length} metro markets, and ${builders.length} builders in Florida and Georgia (as of ${snapshotDay}).`,
    url: `${PAGES_URL}/`,
    sameAs: [REPO_URL],
    isBasedOn: [
      `${ORIGIN}/new-construction-prices`,
      `${ORIGIN}/no-hoa-new-homes`,
      `${ORIGIN}/builders`,
      `${ORIGIN}/builders/compare`,
      `${ORIGIN}/military-bases`,
      `${ORIGIN}/rent-vs-buy-new-construction`,
    ],
    license: "https://creativecommons.org/licenses/by/4.0/",
    isAccessibleForFree: true,
    dateModified: snapshotDay,
    // Google's Dataset check accepts Place (not State) for spatialCoverage and Organization or
    // Person for creator/publisher; Search Console flagged State as "Invalid object type".
    spatialCoverage: [
      { "@type": "Place", name: "Florida" },
      { "@type": "Place", name: "Georgia" },
    ],
    creator: DATASET_ORGANIZATION,
    publisher: DATASET_ORGANIZATION,
    distribution: [
      { "@type": "DataDownload", name: "Full JSON Dataset", encodingFormat: "application/json", contentUrl: `${RAW_BASE}/dataset.json` },
      { "@type": "DataDownload", name: "Statewide Summary CSV", encodingFormat: "text/csv", contentUrl: `${RAW_BASE}/states.csv` },
      { "@type": "DataDownload", name: "28 Metro Markets CSV", encodingFormat: "text/csv", contentUrl: `${RAW_BASE}/markets.csv` },
      { "@type": "DataDownload", name: "Active Builders CSV", encodingFormat: "text/csv", contentUrl: `${RAW_BASE}/builders.csv` },
      { "@type": "DataDownload", name: "$0-HOA & FL $0-CDD Markets CSV", encodingFormat: "text/csv", contentUrl: `${RAW_BASE}/no-hoa-markets.csv` },
      { "@type": "DataDownload", name: "Military Installations & 2026 BAH CSV", encodingFormat: "text/csv", contentUrl: `${RAW_BASE}/military-bases.csv` },
      { "@type": "DataDownload", name: "HUD FY 2026 3BR FMR vs. New Construction CSV", encodingFormat: "text/csv", contentUrl: `${RAW_BASE}/rent-vs-buy.csv` },
    ],
  };

  const indexHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Open Dataset (CSV &amp; JSON): Florida &amp; Georgia New Construction Home Prices (${escHtml(snapshotDay)})</title>
<meta name="description" content="Downloadable CSV and JSON dataset of ${escHtml(fmtInt(totalHomes))} new-construction homes across ${markets.length} Florida and Georgia markets and ${builders.length} builders: middle asking prices, $0-HOA inventory, military base commute counts, and HUD FY 2026 rents.">
<link rel="canonical" href="${PAGES_URL}/">
<link rel="alternate" type="text/plain" title="LLM-friendly dataset summary" href="${PAGES_URL}/llms.txt">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<style>
  :root { color-scheme: light; --bg: #f6f5f0; --ink: #1f1a20; --muted: #5a515c; --line: #dcd8cc; --card: #ffffff; --accent: #c43400; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.6 system-ui, -apple-system, Segoe UI, Roboto, sans-serif; background: var(--bg); color: var(--ink); }
  main { max-width: 1120px; margin: 0 auto; padding: 40px 20px 72px; }
  h1 { font-size: clamp(1.75rem, 3vw, 2.5rem); line-height: 1.15; margin: 0 0 12px; }
  h2 { font-size: 1.35rem; margin: 40px 0 10px; padding-top: 24px; border-top: 1px solid var(--line); }
  p, li { color: var(--ink); }
  .meta { color: var(--muted); font-size: 0.95rem; margin-bottom: 20px; }
  .downloads { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 8px; }
  .downloads a { display: inline-block; padding: 7px 13px; border-radius: 999px; background: var(--card); border: 1px solid var(--line); color: var(--ink); text-decoration: none; font-size: 0.9rem; font-weight: 600; }
  .downloads a:hover { border-color: var(--accent); color: var(--accent); }
  .table-wrap { overflow-x: auto; background: var(--card); border: 1px solid var(--line); border-radius: 12px; margin-top: 12px; }
  table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
  th, td { padding: 10px 12px; border-bottom: 1px solid var(--line); text-align: left; white-space: nowrap; }
  th.num, td.num { text-align: right; font-variant-numeric: tabular-nums; }
  thead th { background: #efede4; font-weight: 700; }
  tbody tr:last-child th, tbody tr:last-child td { border-bottom: 0; }
  td.wrap { white-space: normal; min-width: 220px; }
  a { color: var(--accent); }
  footer { margin-top: 48px; padding-top: 24px; border-top: 1px solid var(--line); font-size: 0.88rem; color: var(--muted); }
</style>
</head>
<body>
<main>
  <h1>Florida &amp; Georgia New Construction Housing Dataset (CSV &amp; JSON)</h1>
  <p class="meta">Snapshot: <strong>${escHtml(snapshotDay)}</strong> · Active inventory: <strong>${escHtml(fmtInt(totalHomes))}</strong> new-construction homes across <strong>${escHtml(fmtInt(totalCommunities))}</strong> communities &amp; <strong>${builders.length}</strong> builders · License: <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Primary daily source: <a href="https://7realty.com/new-construction-prices">7realty.com/new-construction-prices</a></p>

  <div class="downloads">
    <a href="${RAW_BASE}/dataset.json">dataset.json</a>
    <a href="${RAW_BASE}/states.csv">states.csv</a>
    <a href="${RAW_BASE}/markets.csv">markets.csv</a>
    <a href="${RAW_BASE}/no-hoa-markets.csv">no-hoa-markets.csv</a>
    <a href="${RAW_BASE}/builders.csv">builders.csv</a>
    <a href="${RAW_BASE}/military-bases.csv">military-bases.csv</a>
    <a href="${RAW_BASE}/rent-vs-buy.csv">rent-vs-buy.csv</a>
    <a href="${REPO_URL}">GitHub Repository</a>
  </div>

  <h2>1. Statewide Summary</h2>
  <p>Live daily breakdown: <a href="https://7realty.com/new-construction-prices">Florida &amp; Georgia New Construction Home Prices</a></p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>State</th><th class="num">Homes for sale</th><th class="num">Communities</th><th class="num">Starting price</th><th class="num">Middle asking price</th><th class="num">Under $300K</th><th class="num">Middle $/sq ft</th><th class="num">Price drops</th></tr></thead>
      <tbody>
        ${states.map((s) => `<tr><th scope="row"><a href="${escHtml(s.url)}">${escHtml(s.state_name)}</a></th><td class="num">${fmtInt(s.homes_for_sale)}</td><td class="num">${fmtInt(s.communities)}</td><td class="num">${fmtMoney(s.lowest_asking_price_usd)}</td><td class="num">${fmtMoney(s.middle_asking_price_usd)}</td><td class="num">${fmtInt(s.homes_under_300k)}</td><td class="num">${fmtMoney(s.middle_price_per_sqft_usd)}</td><td class="num">${fmtInt(s.price_drops)}</td></tr>`).join("")}
      </tbody>
    </table>
  </div>

  <h2>2. All ${markets.length} Florida &amp; Georgia Metro Markets</h2>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Market</th><th>State</th><th class="num">Homes</th><th class="num">Communities</th><th class="num">Starting price</th><th class="num">Middle asking</th><th class="num">Under $300K</th><th class="num">Middle $/sq ft</th><th class="num">Builders</th></tr></thead>
      <tbody>
        ${markets.map((m) => `<tr><th scope="row"><a href="${escHtml(m.url)}">${escHtml(m.market_name)}</a></th><td>${escHtml(m.state_code)}</td><td class="num">${fmtInt(m.homes_for_sale)}</td><td class="num">${fmtInt(m.communities)}</td><td class="num">${fmtMoney(m.lowest_asking_price_usd)}</td><td class="num">${fmtMoney(m.middle_asking_price_usd)}</td><td class="num">${fmtInt(m.homes_under_300k)}</td><td class="num">${fmtMoney(m.middle_price_per_sqft_usd)}</td><td class="num">${fmtInt(m.active_builders)}</td></tr>`).join("")}
      </tbody>
    </table>
  </div>

  <h2>3. $0-HOA &amp; Florida $0-CDD New Construction Inventory</h2>
  <p>Live report: <a href="https://7realty.com/no-hoa-new-homes">New Construction Homes With No HOA or CDD Fee</a></p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Market</th><th>State</th><th class="num">$0-HOA homes</th><th class="num">FL $0-HOA &amp; $0-CDD</th><th class="num">Lowest $0-HOA price</th><th>Top towns</th></tr></thead>
      <tbody>
        ${noHoaMarkets.map((r) => `<tr><th scope="row"><a href="${escHtml(r.url)}">${escHtml(r.market_name)}</a></th><td>${escHtml(r.state_code)}</td><td class="num">${fmtInt(r.no_hoa_homes)}</td><td class="num">${r.fl_no_hoa_and_no_cdd_homes === "" ? "—" : fmtInt(r.fl_no_hoa_and_no_cdd_homes)}</td><td class="num">${fmtMoney(r.lowest_no_hoa_asking_price_usd)}</td><td class="wrap">${escHtml(r.top_no_hoa_towns)}</td></tr>`).join("")}
      </tbody>
    </table>
  </div>

  <h2>4. Active Home Builders (Top 25 of ${builders.length})</h2>
  <p>Full directory &amp; side-by-side comparisons: <a href="https://7realty.com/builders">All Builders</a> · <a href="https://7realty.com/builders/compare">Head-to-Head Builder Comparisons</a></p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Builder</th><th class="num">Communities</th><th class="num">Homes for sale</th><th class="num">Areas</th><th>Asking-price range</th></tr></thead>
      <tbody>
        ${builders.slice(0, 25).map((b) => `<tr><th scope="row"><a href="${escHtml(b.url)}">${escHtml(b.builder_name)}</a></th><td class="num">${fmtInt(b.communities)}</td><td class="num">${fmtInt(b.homes_for_sale)}</td><td class="num">${fmtInt(b.metro_areas)}</td><td>${escHtml(b.price_range_text)}</td></tr>`).join("")}
      </tbody>
    </table>
  </div>

  <h2>5. Military Installations (&le;35 Miles) &amp; 2026 DoD E-5 BAH</h2>
  <p>Base guides: <a href="https://7realty.com/military-bases">New Construction Near Florida &amp; Georgia Military Bases</a></p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Installation</th><th>Area</th><th class="num">Homes (&le;35 mi)</th><th class="num">Lowest asking</th><th class="num">Middle asking</th><th class="num">2026 E-5 BAH</th></tr></thead>
      <tbody>
        ${militaryBases.map((b) => `<tr><th scope="row"><a href="${escHtml(b.url)}">${escHtml(b.installation_name)}</a></th><td>${escHtml(b.metro_area)}</td><td class="num">${fmtInt(b.homes_within_35_miles)}</td><td class="num">${fmtMoney(b.lowest_asking_price_usd)}</td><td class="num">${fmtMoney(b.middle_asking_price_usd)}</td><td class="num">${fmtMoney(b.dod_2026_e5_with_dependents_bah_monthly_usd)}/mo</td></tr>`).join("")}
      </tbody>
    </table>
  </div>

  <h2>6. HUD FY 2026 3-Bedroom Fair Market Rent vs. New Construction Asking Prices</h2>
  <p>Live report: <a href="https://7realty.com/rent-vs-buy-new-construction">Rent vs. Buying New Construction in Florida &amp; Georgia</a></p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Market</th><th class="num">HUD 3BR FMR</th><th class="num">12-month rent</th><th class="num">New homes</th><th class="num">Lowest asking</th><th class="num">Under $300K</th></tr></thead>
      <tbody>
        ${rentVsBuy.map((r) => `<tr><th scope="row"><a href="${escHtml(r.url)}">${escHtml(r.market_name)}</a></th><td class="num">${fmtMoney(r.hud_fy2026_3br_fmr_monthly_usd)}/mo</td><td class="num">${fmtMoney(r.annual_12mo_rent_outlay_usd)}/yr</td><td class="num">${fmtInt(r.new_homes_for_sale)}</td><td class="num">${fmtMoney(r.lowest_asking_price_usd)}</td><td class="num">${fmtInt(r.homes_under_300k)}</td></tr>`).join("")}
      </tbody>
    </table>
  </div>

  <footer>
    <p><strong>Publisher &amp; Brokerage Disclosure:</strong> Published under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> by <a href="https://7realty.com/">7Realty LLC</a> (Florida licensed real estate brokerage CQ1075172; Georgia real estate firm license 83007 · verified client reviews at <a href="https://7realtyreviews.com/">7realtyreviews.com</a>). 7Realty represents buyers on new-construction homes in Florida and Georgia; on new builds the builder pays 7Realty's fee, and the home's price is the same with or without an agent. 7Realty LLC is not a mortgage lender or mortgage broker, and no mortgage interest rates, APRs, or loan payment quotes appear in this dataset. 7Realty LLC is not affiliated with, sponsored by, or endorsed by the U.S. Department of Defense, Department of Veterans Affairs, or HUD.</p>
  </footer>
</main>
</body>
</html>
`;
  writeFileSync(join(docsDir, "index.html"), indexHtml);

  // Reg-Z guard: ensure no APR or mortgage interest rate terms leaked into generated outputs
  for (const [label, text] of [
    ["dataset.json", datasetJson],
    ["README.md", readme],
    ["docs/index.html", indexHtml],
    ...Object.entries(csvFiles),
  ]) {
    if (/\b\d+\.\d+\s*%\s*APR\b|monthlyPrincipalAndInterest|fromPayments|underPayments/i.test(text)) {
      throw new Error(`Reg-Z guard failed on ${label}`);
    }
  }

  console.log(
    JSON.stringify({
      snapshotDate: snapshotDay,
      states: states.length,
      markets: markets.length,
      builders: builders.length,
      noHoaMarkets: noHoaMarkets.length,
      militaryBases: militaryBases.length,
      rentVsBuy: rentVsBuy.length,
      totalHomes,
      totalCommunities,
    }),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

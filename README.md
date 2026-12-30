# Florida & Georgia New Construction Housing Dataset (Open CSV & JSON)

Open, machine-readable dataset of **active new-construction homes for sale across 28 Florida and Georgia metro markets and 131 home builders**, published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) by **[7Realty](https://7realty.com/)** (Florida licensed real estate brokerage `CQ1075172`, Georgia firm license `83007`).

- **Snapshot date:** `2026-12-30` (`2026-12-30T16:34:58.959Z`)
- **Active inventory tracked:** **16,486** new-construction homes for sale across **3,318** communities (**2,580** priced under $300,000)
- **Primary live source & daily updates:** [7realty.com/new-construction-prices](https://7realty.com/new-construction-prices)
- **Downloadable files:** [`dataset.json`](data/latest/dataset.json) · [`states.csv`](data/latest/states.csv) · [`markets.csv`](data/latest/markets.csv) · [`builders.csv`](data/latest/builders.csv) · [`no-hoa-markets.csv`](data/latest/no-hoa-markets.csv) · [`military-bases.csv`](data/latest/military-bases.csv) · [`rent-vs-buy.csv`](data/latest/rent-vs-buy.csv) · [`floor-plans.csv`](data/latest/floor-plans.csv) · [`cdd-fees.csv`](data/latest/cdd-fees.csv)
- **Figures that do not change:** [`data/snapshots`](data/snapshots) keeps the same files for each month. A month's files are last written on its last day, so cite those when a figure has to stay put.

---

## 1. Statewide Summary (`data/latest/states.csv`)

Full interactive report: **[Florida & Georgia New Construction Home Prices](https://7realty.com/new-construction-prices)**

| State | Homes for sale | Communities | Starting asking price | Middle asking price | Homes under $300K | Middle $/sq ft |
|---|---:|---:|---:|---:|---:|---:|
| [Florida](https://7realty.com/florida) | 12,097 | 2,328 | $156,989 | $399,900 | 1,812 | $203 |
| [Georgia](https://7realty.com/georgia) | 4,389 | 990 | $199,000 | $401,520 | 768 | $183 |

---

## 2. All 28 Florida & Georgia Metro Markets (`data/latest/markets.csv`)

Each market is the map area on its own 7realty.com page, and its figures match that page and the [price report](https://7realty.com/new-construction-prices) table. The state totals above count every home in the state, including homes outside every market's map area, so these rows add up to 13,680 homes, not 16,486.

| Metro market | State | Homes for sale | Communities | Starting price | Under $300K | Middle $/sq ft |
|---|---|---:|---:|---:|---:|---:|
| [Sarasota & Bradenton](https://7realty.com/sarasota) | FL | 1,535 | 197 | $245,000 | 115 | $222 |
| [Orlando](https://7realty.com/orlando) | FL | 1,352 | 259 | $228,499 | 101 | $220 |
| [Tampa Bay](https://7realty.com/tampa) | FL | 1,240 | 206 | $202,990 | 139 | $199 |
| [Atlanta East](https://7realty.com/atlanta-east) | GA | 981 | 185 | $259,990 | 80 | $194 |
| [Jacksonville](https://7realty.com/jacksonville) | FL | 855 | 157 | $179,990 | 156 | $192 |
| [Atlanta North](https://7realty.com/atlanta-north) | GA | 809 | 180 | $219,900 | 46 | $214 |
| [Port St. Lucie, Jupiter & Fort Pierce](https://7realty.com/port-st-lucie) | FL | 751 | 91 | $219,990 | 32 | $253 |
| [Fort Myers & Southwest Florida](https://7realty.com/fort-myers) | FL | 666 | 69 | $156,989 | 171 | $206 |
| [Athens & Northeast Georgia](https://7realty.com/athens) | GA | 629 | 107 | $234,888 | 41 | $187 |
| [Lakeland & Polk County](https://7realty.com/lakeland) | FL | 532 | 86 | $199,990 | 135 | $178 |
| [Atlanta South](https://7realty.com/atlanta-south) | GA | 523 | 124 | $240,490 | 84 | $173 |
| [Savannah & The Coast](https://7realty.com/savannah) | GA | 481 | 64 | $208,266 | 155 | $178 |
| [Palm Bay](https://7realty.com/palm-bay) | FL | 453 | 43 | $247,755 | 43 | $191 |
| [Pensacola](https://7realty.com/pensacola) | FL | 431 | 62 | $238,900 | 87 | $186 |
| [Panama City & 30A](https://7realty.com/panama-city) | FL | 345 | 52 | $184,990 | 116 | $187 |
| [Atlanta West](https://7realty.com/atlanta-west) | GA | 338 | 80 | $224,900 | 85 | $176 |
| [Ocala](https://7realty.com/ocala) | FL | 298 | 44 | $194,390 | 77 | $179 |
| [Daytona & Volusia](https://7realty.com/daytona) | FL | 235 | 45 | $249,994 | 48 | $198 |
| [West Palm Beach](https://7realty.com/west-palm-beach) | FL | 229 | 35 | $431,710 | 0 | $394 |
| [Brunswick & The Golden Isles](https://7realty.com/brunswick) | GA | 194 | 26 | $229,990 | 58 | $172 |
| [Macon & Warner Robins](https://7realty.com/macon) | GA | 188 | 34 | $199,888 | 117 | $150 |
| [Augusta](https://7realty.com/augusta) | GA | 145 | 24 | $199,000 | 63 | $159 |
| [Miami Area](https://7realty.com/miami) | FL | 135 | 39 | $332,790 | 0 | $269 |
| [Gainesville](https://7realty.com/gainesville) | FL | 130 | 22 | $173,990 | 46 | $178 |
| [Tallahassee](https://7realty.com/tallahassee) | FL | 92 | 10 | $229,900 | 30 | $187 |
| [Dalton & Northwest Georgia](https://7realty.com/dalton) | GA | 54 | 11 | $229,888 | 27 | $167 |
| [Fort Lauderdale & Boca Raton](https://7realty.com/fort-lauderdale) | FL | 35 | 9 | $535,990 | 0 | $410 |
| [Valdosta](https://7realty.com/valdosta) | GA | 24 | 6 | $239,900 | 12 | $164 |

---

## 3. $0-HOA & Florida $0-CDD New Construction Inventory (`data/latest/no-hoa-markets.csv`)

Full interactive report: **[New Construction Homes With No HOA or CDD Fee](https://7realty.com/no-hoa-new-homes)** (only homes where the builder explicitly publishes $0/month HOA — blank or unpublished fee schedules are excluded).

| Metro market | State | $0-HOA homes | FL $0-HOA & $0-CDD | Lowest $0-HOA price | Top towns with $0-HOA new homes |
|---|---|---:|---:|---:|---|
| [Fort Myers & Southwest Florida](https://7realty.com/fort-myers) | FL | 177 | 119 | $259,990 | Cape Coral (91); Lehigh Acres (46); Port Charlotte (20); Englewood (11) |
| [Palm Bay](https://7realty.com/palm-bay) | FL | 59 | 29 | $272,990 | Palm Bay (54); Cocoa (5) |
| [Tampa Bay](https://7realty.com/tampa) | FL | 42 | 28 | $325,000 | St. Petersburg (18); Tampa (9); Spring Hill (8); Weeki Wachee (7) |
| [Port St. Lucie, Jupiter & Fort Pierce](https://7realty.com/port-st-lucie) | FL | 22 | 0 | $279,000 | Port St Lucie (10); Vero Beach (6); Sebastian (3); Fort Pierce (2) |
| [Ocala & The Villages](https://7realty.com/ocala) | FL | 21 | 14 | $244,990 | Ocala (15); Dunnellon (6) |
| [Miami Area](https://7realty.com/miami) | FL | 15 | 3 | $665,990 | Homestead (6); Miami (6); Cutler Bay (3) |
| [Daytona & Volusia](https://7realty.com/daytona) | FL | 11 | 0 | $269,440 | Deltona (10); Palm Coast (1) |
| [Lakeland & Polk County](https://7realty.com/lakeland) | FL | 7 | 0 | $269,400 | Sebring (7) |
| [Panama City & 30A](https://7realty.com/panama-city) | FL | 7 | 0 | $246,984 | Chipley (3); Port St. Joe (2); Southport (2) |
| [Pensacola & The Emerald Coast](https://7realty.com/pensacola) | FL | 1 | 0 | $969,900 | Santa Rosa Beach (1) |
| [Sarasota & Bradenton](https://7realty.com/sarasota) | FL | 1 | 0 | $1,799,990 | Parrish (1) |
| [Fort Lauderdale & Boca Raton](https://7realty.com/fort-lauderdale) | FL | 0 | 0 | — |  |
| [Gainesville](https://7realty.com/gainesville) | FL | 0 | 0 | — |  |
| [Jacksonville & St. Augustine](https://7realty.com/jacksonville) | FL | 0 | 0 | — |  |
| [Orlando](https://7realty.com/orlando) | FL | 0 | 0 | — |  |

---

## 4. Top 25 Home Builders by Active Homes for Sale (`data/latest/builders.csv`)

Full directory & head-to-head comparisons: **[All 131 Builders Compared](https://7realty.com/builders)** · **[Head-to-Head Builder Comparisons](https://7realty.com/builders/compare)** (e.g., [D.R. Horton vs. Lennar](https://7realty.com/builders/compare/dr-horton-vs-lennar), [Adams Homes vs. D.R. Horton](https://7realty.com/builders/compare/adams-homes-vs-dr-horton)).

| Builder | Communities | Homes for sale | Metro areas | Published asking-price range |
|---|---:|---:|---:|---|
| [Lennar](https://7realty.com/builders/lennar/homes) | 475 | 1,490 | 24 | $156,989 to $3,363,215 |
| [D.R. Horton](https://7realty.com/builders/dr-horton/homes) | 440 | 2,795 | 28 | $199,990 to $1,649,900 |
| [Pulte](https://7realty.com/builders/pulte/homes) | 176 | 749 | 20 | $253,390 to $1,974,830 |
| [Dream Finders Homes](https://7realty.com/builders/dream-finders-homes/homes) | 131 | 665 | 15 | $179,990 to $2,419,000 |
| [Toll Brothers](https://7realty.com/builders/toll-brothers/homes) | 122 | 411 | 14 | $324,000 to $4,583,900 |
| [Adams Homes](https://7realty.com/builders/adams-homes/homes) | 110 | 794 | 20 | $232,400 to $707,937 |
| [Century Communities](https://7realty.com/builders/century-communities/homes) | 99 | 498 | 21 | $179,888 to $1,562,215 |
| [David Weekley Homes](https://7realty.com/builders/david-weekley-homes/homes) | 98 | 319 | 12 | $249,995 to $1,599,000 |
| [Meritage Homes](https://7realty.com/builders/meritage-homes/homes) | 96 | 566 | 14 | $232,990 to $669,260 |
| [Taylor Morrison](https://7realty.com/builders/taylor-morrison/homes) | 86 | 454 | 14 | $235,000 to $1,533,792 |
| [Ryan Homes](https://7realty.com/builders/ryan-homes/homes) | 72 | 83 | 17 | $226,990 to $699,990 |
| [DRB Homes](https://7realty.com/builders/drb-homes/homes) | 67 | 206 | 11 | $274,990 to $938,243 |
| [Maronda Homes](https://7realty.com/builders/maronda-homes/homes) | 65 | 370 | 12 | $249,900 to $1,299,900 |
| [KB Home](https://7realty.com/builders/kb-home/homes) | 65 | 68 | 9 | $229,695 to $599,256 |
| [Mattamy Homes](https://7realty.com/builders/mattamy-homes/homes) | 48 | 591 | 8 | $232,500 to $1,958,859 |
| [Smith Douglas Homes](https://7realty.com/builders/smith-douglas-homes/homes) | 46 | 172 | 7 | $200,190 to $473,990 |
| [M/I Homes](https://7realty.com/builders/m-i-homes/homes) | 45 | 483 | 5 | $279,990 to $2,099,990 |
| [LGI Homes](https://7realty.com/builders/lgi-homes/homes) | 45 | 0 | 14 | $223,900 to $959,900 |
| [Holiday Builders](https://7realty.com/builders/holiday-builders/homes) | 40 | 610 | 11 | $219,990 to $689,538 |
| [Stanley Martin Homes](https://7realty.com/builders/stanley-martin-homes/homes) | 38 | 201 | 11 | $224,900 to $554,990 |
| [Trademark Quality Homes](https://7realty.com/builders/trademark-quality-homes/homes) | 38 | 31 | 3 | $367,914 to $769,914 |
| [Highland Homes](https://7realty.com/builders/highland-homes/homes) | 34 | 166 | 6 | $229,900 to $511,205 |
| [Richmond American Homes](https://7realty.com/builders/richmond-american-homes/homes) | 33 | 148 | 7 | $279,999 to $679,999 |
| [Ashton Woods](https://7realty.com/builders/ashton-woods/homes) | 29 | 78 | 11 | $269,900 to $989,900 |
| [Starlight Homes](https://7realty.com/builders/starlight-homes/homes) | 26 | 181 | 12 | $219,900 to $479,740 |

*(All 131 builders are included in [`data/latest/builders.csv`](data/latest/builders.csv).)*

---

## 5. Military Installations (<=35-Mile Commute) & 2026 DoD E-5 BAH (`data/latest/military-bases.csv`)

Full PCS & VA-eligible base guides: **[New Construction Near Florida & Georgia Military Bases](https://7realty.com/military-bases)**

| Military installation | Area | New homes (<=35 mi) | Lowest asking price | Middle asking price | 2026 E-5 w/ dep. BAH |
|---|---|---:|---:|---:|---:|
| [MacDill Air Force Base](https://7realty.com/military-bases/macdill-afb) | Tampa, FL | 2,046 | $202,990 | $449,990 | $2,709/mo |
| [Naval Air Station Jacksonville](https://7realty.com/military-bases/nas-jacksonville) | Jacksonville, FL | 1,235 | $179,990 | $419,000 | $2,181/mo |
| [Naval Station Mayport](https://7realty.com/military-bases/naval-station-mayport) | Jacksonville, FL | 1,253 | $179,990 | $418,000 | $2,181/mo |
| [Eglin Air Force Base](https://7realty.com/military-bases/eglin-afb) | Fort Walton Beach, FL | 485 | $179,888 | $369,500 | $2,433/mo |
| [Naval Air Station Pensacola](https://7realty.com/military-bases/nas-pensacola) | Pensacola, FL | 427 | $238,900 | $353,231 | $1,863/mo |
| [Tyndall Air Force Base](https://7realty.com/military-bases/tyndall-afb) | Panama City, FL | 349 | $184,990 | $339,975 | $2,163/mo |
| [Patrick Space Force Base](https://7realty.com/military-bases/patrick-sfb) | Cocoa Beach & Melbourne, FL | 560 | $247,755 | $376,555 | $2,502/mo |
| [Moody Air Force Base](https://7realty.com/military-bases/moody-afb) | Valdosta, GA | 24 | $239,900 | $301,900 | $1,524/mo |
| [Fort Stewart & Hunter Army Airfield](https://7realty.com/military-bases/fort-stewart) | Hinesville & Savannah, GA | 438 | $224,900 | $342,184 | $2,310/mo |
| [Robins Air Force Base](https://7realty.com/military-bases/robins-afb) | Warner Robins & Macon, GA | 181 | $199,888 | $292,200 | $1,800/mo |
| [Naval Submarine Base Kings Bay](https://7realty.com/military-bases/kings-bay) | St. Marys & Brunswick, GA | 498 | $179,990 | $354,668 | $2,133/mo |
| [Fort Eisenhower](https://7realty.com/military-bases/fort-eisenhower) | Augusta, GA | 145 | $199,000 | $324,400 | $1,890/mo |

---

## 6. HUD FY 2026 3-Bedroom Fair Market Rent vs. New Construction Asking Prices (`data/latest/rent-vs-buy.csv`)

Full report: **[Rent vs. Buying New Construction in Florida & Georgia](https://7realty.com/rent-vs-buy-new-construction)**

| Metro market | HUD FY26 3BR FMR | 12-month rent outlay | New homes for sale | Lowest asking price | Homes under $300K |
|---|---:|---:|---:|---:|---:|
| [Sarasota & Bradenton, FL](https://7realty.com/sarasota) | $2,537/mo | $30,444/yr | 1,535 | $245,000 | 115 |
| [Orlando, FL](https://7realty.com/orlando) | $2,476/mo | $29,712/yr | 1,352 | $228,499 | 101 |
| [Tampa Bay, FL](https://7realty.com/tampa) | $2,527/mo | $30,324/yr | 1,240 | $202,990 | 139 |
| [Atlanta East, GA](https://7realty.com/atlanta-east) | $2,182/mo | $26,184/yr | 981 | $259,990 | 80 |
| [Jacksonville, FL](https://7realty.com/jacksonville) | $2,043/mo | $24,516/yr | 855 | $179,990 | 156 |
| [Atlanta North, GA](https://7realty.com/atlanta-north) | $2,182/mo | $26,184/yr | 809 | $219,900 | 46 |
| [Port St. Lucie, Jupiter & Fort Pierce, FL](https://7realty.com/port-st-lucie) | $2,421/mo | $29,052/yr | 751 | $219,990 | 32 |
| [Fort Myers & Southwest Florida, FL](https://7realty.com/fort-myers) | $2,560/mo | $30,720/yr | 666 | $156,989 | 171 |
| [Athens & Northeast Georgia, GA](https://7realty.com/athens) | $1,734/mo | $20,808/yr | 629 | $234,888 | 41 |
| [Lakeland & Polk County, FL](https://7realty.com/lakeland) | $2,023/mo | $24,276/yr | 532 | $199,990 | 135 |
| [Atlanta South, GA](https://7realty.com/atlanta-south) | $2,182/mo | $26,184/yr | 523 | $240,490 | 84 |
| [Savannah & The Coast, GA](https://7realty.com/savannah) | $2,235/mo | $26,820/yr | 481 | $208,266 | 155 |
| [Palm Bay, FL](https://7realty.com/palm-bay) | $2,330/mo | $27,960/yr | 453 | $247,755 | 43 |
| [Pensacola, FL](https://7realty.com/pensacola) | $1,952/mo | $23,424/yr | 431 | $238,900 | 87 |
| [Panama City & 30A, FL](https://7realty.com/panama-city) | $2,169/mo | $26,028/yr | 345 | $184,990 | 116 |
| [Atlanta West, GA](https://7realty.com/atlanta-west) | $2,182/mo | $26,184/yr | 338 | $224,900 | 85 |
| [Ocala, FL](https://7realty.com/ocala) | $1,772/mo | $21,264/yr | 298 | $194,390 | 77 |
| [Daytona & Volusia, FL](https://7realty.com/daytona) | $2,241/mo | $26,892/yr | 235 | $249,994 | 48 |
| [West Palm Beach, FL](https://7realty.com/west-palm-beach) | $2,920/mo | $35,040/yr | 229 | $431,710 | 0 |
| [Brunswick & The Golden Isles, GA](https://7realty.com/brunswick) | $1,550/mo | $18,600/yr | 194 | $229,990 | 58 |
| [Macon & Warner Robins, GA](https://7realty.com/macon) | $1,567/mo | $18,804/yr | 188 | $199,888 | 117 |
| [Augusta, GA](https://7realty.com/augusta) | $1,627/mo | $19,524/yr | 145 | $199,000 | 63 |
| [Miami Area, FL](https://7realty.com/miami) | $3,127/mo | $37,524/yr | 135 | $332,790 | 0 |
| [Gainesville, FL](https://7realty.com/gainesville) | $1,868/mo | $22,416/yr | 130 | $173,990 | 46 |
| [Tallahassee, FL](https://7realty.com/tallahassee) | $1,674/mo | $20,088/yr | 92 | $229,900 | 30 |
| [Dalton & Northwest Georgia, GA](https://7realty.com/dalton) | $1,461/mo | $17,532/yr | 54 | $229,888 | 27 |
| [Fort Lauderdale & Boca Raton, FL](https://7realty.com/fort-lauderdale) | $3,216/mo | $38,592/yr | 35 | $535,990 | 0 |
| [Valdosta, GA](https://7realty.com/valdosta) | $1,583/mo | $18,996/yr | 24 | $239,900 | 12 |

---

## 7. The 25 Most Widely Sold Floor Plans (`data/latest/floor-plans.csv`)

Each plan has its own page on 7realty.com with every community that sells it, starting from its builder's list (e.g., [D.R. Horton floor plans](https://7realty.com/builders/dr-horton/plans), [Lennar floor plans](https://7realty.com/builders/lennar/plans)).

| Floor plan | Builder | Bedrooms | Baths | Sq ft | Lowest asking price | Homes for sale | Communities |
|---|---|---:|---:|---:|---:|---:|---:|
| [Cali](https://7realty.com/builders/dr-horton/plans/cali) | D.R. Horton | 4 | 2 | 1,744–2,018 | $246,984 | 239 | 155 |
| [Hayden](https://7realty.com/builders/dr-horton/plans/hayden) | D.R. Horton | 5 | 3 | 2,499–2,645 | $298,961 | 114 | 116 |
| [Aria](https://7realty.com/builders/dr-horton/plans/aria) | D.R. Horton | 3 | 2 | 1,618–1,714 | $249,880 | 78 | 97 |
| [Robie](https://7realty.com/builders/dr-horton/plans/robie) | D.R. Horton | 4–5 | 3 | 2,361–2,499 | $289,900 | 69 | 74 |
| [Mystique](https://7realty.com/builders/pulte/plans/mystique) | Pulte | 2–5 | 2–4 | 1,808–2,149 | $359,990 | 62 | 67 |
| [Lakeside](https://7realty.com/builders/dr-horton/plans/lakeside) | D.R. Horton | 5 | 3 | 2,012–2,078 | $285,000 | 63 | 59 |
| [Harper](https://7realty.com/builders/dr-horton/plans/harper) | D.R. Horton | 4 | 2 | 1,605–1,665 | $259,395 | 59 | 58 |
| [Drexel](https://7realty.com/builders/maronda-homes/plans/drexel) | Maronda Homes | 3–4 | 2 | 1,971–1,988 | $299,900 | 45 | 47 |
| [Madison](https://7realty.com/builders/dr-horton/plans/madison) | D.R. Horton | 4 | 3 | 1,940–2,035 | $333,990 | 43 | 46 |
| [Prestige](https://7realty.com/builders/pulte/plans/prestige) | Pulte | 2–4 | 2–3.5 | 1,987–2,114 | $439,050 | 19 | 45 |
| [1820](https://7realty.com/builders/adams-homes/plans/1820) | Adams Homes | 4 | 2 | 1,820 | $299,450 | 73 | 44 |
| [Camden](https://7realty.com/builders/dr-horton/plans/camden) | D.R. Horton | 4 | 3–3.5 | 2,758–2,894 | $400,000 | 19 | 41 |
| [Miramar](https://7realty.com/builders/maronda-homes/plans/miramar) | Maronda Homes | 3–4 | 2–3 | 2,151–2,154 | $339,900 | 28 | 40 |
| [Allex](https://7realty.com/builders/dr-horton/plans/allex) | D.R. Horton | 3 | 2 | 1,453–1,504 | $250,000 | 48 | 39 |
| [Sheffield](https://7realty.com/builders/maronda-homes/plans/sheffield) | Maronda Homes | 4 | 3 | 2,198 | $321,900 | 27 | 38 |
| [Concord](https://7realty.com/builders/pulte/plans/concord) | Pulte | 4 | 3 | 2,294–2,419 | $439,980 | 5 | 37 |
| [2117](https://7realty.com/builders/adams-homes/plans/2117) | Adams Homes | 4 | 3 | 2,117 | $321,550 | 32 | 36 |
| [Stellar](https://7realty.com/builders/pulte/plans/stellar) | Pulte | 2–4 | 2–5 | 2,240–2,523 | $515,070 | 16 | 36 |
| [Elston](https://7realty.com/builders/dr-horton/plans/elston) | D.R. Horton | 4 | 2.5 | 2,160–2,260 | $303,500 | 37 | 35 |
| [Palmary](https://7realty.com/builders/pulte/plans/palmary) | Pulte | 2–4 | 2–3 | 1,858–1,981 | $377,000 | 11 | 35 |
| [2265](https://7realty.com/builders/adams-homes/plans/2265) | Adams Homes | 4 | 3 | 2,265 | $343,950 | 39 | 34 |
| [Freeport II](https://7realty.com/builders/dr-horton/plans/freeport-ii) | D.R. Horton | 4 | 2 | 1,449–1,499 | $267,990 | 32 | 34 |
| [Archer II](https://7realty.com/builders/dr-horton/plans/archer-ii) | D.R. Horton | 3 | 2 | 1,306–1,328 | $249,999 | 39 | 33 |
| [Renown](https://7realty.com/builders/pulte/plans/renown) | Pulte | 3–4 | 3–5.5 | 2,712–2,808 | $659,990 | 7 | 33 |
| [1755](https://7realty.com/builders/adams-homes/plans/1755) | Adams Homes | 4 | 2 | 1,755 | $285,000 | 39 | 32 |

*(All 461 plans are included in [`data/latest/floor-plans.csv`](data/latest/floor-plans.csv).)*

---

## 8. CDD Fees a Year in 19 Tampa Bay Districts, FY 2027 (`data/latest/cdd-fees.csv`)

What a home owner pays a community development district each year, from each district's own published budget: **[What is a CDD fee on a new home in Florida?](https://7realty.com/faq/what-is-a-cdd-fee-in-florida)**

| District | Town | Lowest fee a year | Highest fee a year |
|---|---|---:|---:|
| [Pasadena Ridge CDD](https://pasadenaridgecdd.net) | Dade City | $1,019 | $2,229 |
| [Woodcreek CDD](https://woodcreekcdd.net) | Wesley Chapel | $1,048 | $2,516 |
| [Towns at Woodsdale CDD](https://townsatwoodsdalecdd.net) | Wesley Chapel | $1,220 | $2,524 |
| [North AR-1 of Pasco CDD](https://www.northar1ofpascocdd.org) | Land O’ Lakes | $1,982 | $3,461 |
| [Northridge CDD](https://www.northridgecdd.com) | Spring Hill | $2,194 | $3,020 |
| [Balm Grove CDD](https://www.balmgrovecdd.com) | Wimauma | $2,261 | $3,392 |
| [Westwood of Pasco CDD](https://westwoodofpascocdd.net) | Land O’ Lakes | $2,265 | $2,265 |
| [Varrea South CDD](https://varreasouthcdd.net) | Plant City | $2,280 | $3,692 |
| [Waterford CDD](https://waterfordcdd.org) | Brooksville | $2,386 | $2,863 |
| [Summit View CDD](https://www.summitviewcdd.org) | Dade City | $2,434 | $4,232 |
| [Berry Bay CDD](https://berrybaycdd.com) | Wimauma | $2,490 | $3,113 |
| [Two Rivers East CDD](https://www.tworiverseastcdd.com) | Zephyrhills | $2,597 | $3,895 |
| [Somerset Bay CDD](https://somersetbaycdd.org) | Spring Hill | $2,701 | $4,321 |
| [Zephyr Lakes CDD](https://www.zephyrlakescdd.org) | Zephyrhills | $2,765 | $3,456 |
| [Sherwood Manor CDD](https://www.sherwoodmanorcdd.com) | Ruskin | $2,802 | $3,363 |
| [Two Rivers North CDD](https://www.tworiversnorthcdd.com) | Zephyrhills | $2,849 | $3,561 |
| [Deerbrook CDD](https://deerbrookcdd.org) | Land O’ Lakes | $3,045 | $4,567 |
| [Two Rivers West CDD](https://www.tworiverswestcdd.com) | Zephyrhills | $3,534 | $4,948 |
| [Lake Hideaway CDD](https://www.lakehideawaycdd.com) | Weeki Wachee | $3,566 | $4,457 |

---

## Methodology, Citation & Disclosures

- **Source data:** Compiled from published builder inventory feeds across Florida and Georgia by [7Realty](https://7realty.com/), paired with published U.S. Department of Defense 2026 Basic Allowance for Housing (BAH) tables (E-5 with dependents) and U.S. Department of Housing and Urban Development (HUD) FY 2026 3-Bedroom Fair Market Rents.
- **Price statistics:** Asking prices reflect active move-in-ready and under-construction homes with a published dollar price. "Middle asking price" is the 50th-percentile (median) published asking price across active homes for sale in that geography. No mortgage rates, APRs, or monthly loan payment estimates are included in this dataset.
- **About the publisher:** **7Realty LLC** ([7realty.com](https://7realty.com/) · verified client reviews at [7realtyreviews.com](https://7realtyreviews.com/)) is a licensed real estate brokerage in Florida (`CQ1075172`) and Georgia (firm license `83007`) representing buyers of new-construction homes (on new builds, the builder pays the buyer's agent fee, and the builder's published home price is the same with or without an agent). 7Realty LLC is a real estate brokerage, not a mortgage lender or mortgage broker.
- **Government non-endorsement:** 7Realty LLC is not affiliated with, sponsored by, or endorsed by the U.S. Department of Defense, the U.S. Department of Veterans Affairs, HUD, or any military service branch.
- **How to cite:** *7Realty (2026). Florida & Georgia New Construction Housing Dataset (2026-12-30). Retrieved from https://7realty.com/new-construction-prices and https://github.com/7realty/florida-georgia-new-construction-data.*

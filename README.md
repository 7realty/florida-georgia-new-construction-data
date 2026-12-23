# Florida & Georgia New Construction Housing Dataset (Open CSV & JSON)

Open, machine-readable dataset of **active new-construction homes for sale across 28 Florida and Georgia metro markets and 58 home builders**, published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) by **[7Realty](https://7realty.com/)** (Florida licensed real estate brokerage `CQ1075172`, Georgia firm license `83007`).

- **Snapshot date:** `2026-12-23` (`2026-12-23T16:30:11.243Z`)
- **Active inventory tracked:** **14,188** new-construction homes for sale across **2,834** communities (**2,184** priced under $300,000)
- **Primary live source & daily updates:** [7realty.com/new-construction-prices](https://7realty.com/new-construction-prices)
- **Downloadable files:** [`dataset.json`](data/latest/dataset.json) · [`states.csv`](data/latest/states.csv) · [`markets.csv`](data/latest/markets.csv) · [`builders.csv`](data/latest/builders.csv) · [`no-hoa-markets.csv`](data/latest/no-hoa-markets.csv) · [`military-bases.csv`](data/latest/military-bases.csv) · [`rent-vs-buy.csv`](data/latest/rent-vs-buy.csv)

---

## 1. Statewide Summary (`data/latest/states.csv`)

Full interactive report: **[Florida & Georgia New Construction Home Prices](https://7realty.com/new-construction-prices)**

| State | Homes for sale | Communities | Starting asking price | Middle asking price | Homes under $300K | Middle $/sq ft |
|---|---:|---:|---:|---:|---:|---:|
| [Florida](https://7realty.com/florida) | 11,046 | 2,119 | $156,989 | $399,360 | 1,630 | $202 |
| [Georgia](https://7realty.com/georgia) | 3,142 | 715 | $199,888 | $404,493 | 554 | $183 |

---

## 2. All 28 Florida & Georgia Metro Markets (`data/latest/markets.csv`)

Each market is the map area on its own 7realty.com page, and its figures match that page and the [price report](https://7realty.com/new-construction-prices) table. The state totals above count every home in the state, including homes outside every market's map area, so these rows add up to 11,636 homes, not 14,188.

| Metro market | State | Homes for sale | Communities | Starting price | Under $300K | Middle $/sq ft |
|---|---|---:|---:|---:|---:|---:|
| [Sarasota & Bradenton](https://7realty.com/sarasota) | FL | 1,373 | 176 | $245,000 | 112 | $223 |
| [Orlando](https://7realty.com/orlando) | FL | 1,239 | 241 | $228,499 | 99 | $219 |
| [Tampa Bay](https://7realty.com/tampa) | FL | 1,190 | 197 | $202,990 | 133 | $197 |
| [Atlanta East](https://7realty.com/atlanta-east) | GA | 750 | 142 | $259,990 | 31 | $195 |
| [Jacksonville](https://7realty.com/jacksonville) | FL | 739 | 129 | $179,990 | 147 | $190 |
| [Port St. Lucie, Jupiter & Fort Pierce](https://7realty.com/port-st-lucie) | FL | 729 | 87 | $219,990 | 33 | $250 |
| [Atlanta North](https://7realty.com/atlanta-north) | GA | 619 | 135 | $219,900 | 44 | $213 |
| [Fort Myers & Southwest Florida](https://7realty.com/fort-myers) | FL | 566 | 67 | $156,989 | 122 | $205 |
| [Lakeland & Polk County](https://7realty.com/lakeland) | FL | 447 | 73 | $199,990 | 112 | $177 |
| [Palm Bay](https://7realty.com/palm-bay) | FL | 432 | 43 | $247,755 | 43 | $191 |
| [Athens & Northeast Georgia](https://7realty.com/athens) | GA | 398 | 68 | $234,888 | 29 | $187 |
| [Pensacola](https://7realty.com/pensacola) | FL | 397 | 51 | $224,900 | 84 | $183 |
| [Atlanta South](https://7realty.com/atlanta-south) | GA | 381 | 79 | $199,999 | 66 | $170 |
| [Panama City & 30A](https://7realty.com/panama-city) | FL | 288 | 45 | $171,888 | 108 | $185 |
| [Ocala](https://7realty.com/ocala) | FL | 282 | 40 | $194,390 | 73 | $179 |
| [Savannah & The Coast](https://7realty.com/savannah) | GA | 278 | 36 | $208,266 | 100 | $180 |
| [Atlanta West](https://7realty.com/atlanta-west) | GA | 264 | 57 | $224,900 | 61 | $171 |
| [West Palm Beach](https://7realty.com/west-palm-beach) | FL | 227 | 33 | $438,900 | 0 | $392 |
| [Daytona & Volusia](https://7realty.com/daytona) | FL | 220 | 40 | $249,994 | 50 | $197 |
| [Macon & Warner Robins](https://7realty.com/macon) | GA | 145 | 24 | $199,888 | 93 | $149 |
| [Brunswick & The Golden Isles](https://7realty.com/brunswick) | GA | 126 | 18 | $235,990 | 27 | $178 |
| [Gainesville](https://7realty.com/gainesville) | FL | 118 | 22 | $173,990 | 37 | $177 |
| [Miami Area](https://7realty.com/miami) | FL | 118 | 35 | $332,790 | 0 | $263 |
| [Augusta](https://7realty.com/augusta) | GA | 114 | 15 | $210,000 | 63 | $156 |
| [Tallahassee](https://7realty.com/tallahassee) | FL | 94 | 10 | $229,900 | 30 | $188 |
| [Dalton & Northwest Georgia](https://7realty.com/dalton) | GA | 39 | 9 | $229,888 | 28 | $160 |
| [Fort Lauderdale & Boca Raton](https://7realty.com/fort-lauderdale) | FL | 38 | 9 | $522,470 | 0 | $407 |
| [Valdosta](https://7realty.com/valdosta) | GA | 25 | 6 | $239,900 | 12 | $164 |

---

## 3. $0-HOA & Florida $0-CDD New Construction Inventory (`data/latest/no-hoa-markets.csv`)

Full interactive report: **[New Construction Homes With No HOA or CDD Fee](https://7realty.com/no-hoa-new-homes)** (only homes where the builder explicitly publishes $0/month HOA — blank or unpublished fee schedules are excluded).

| Metro market | State | $0-HOA homes | FL $0-HOA & $0-CDD | Lowest $0-HOA price | Top towns with $0-HOA new homes |
|---|---|---:|---:|---:|---|
| [Fort Myers & Southwest Florida, FL](https://7realty.com/fort-myers) | 63 | 8 | 5 | $269,990 | Cape Coral 35 Labelle 14 Lake Suzy 5 Port Charlotte 5 |
| [Palm Bay, FL](https://7realty.com/palm-bay) | 56 | 41 | 29 | $299,000 | Palm Bay 56 |
| [Tampa Bay, FL](https://7realty.com/tampa) | 42 | 175 | 28 | $325,000 | St. Petersburg 18 Tampa 9 Spring Hill 8 Weeki Wachee 7 |
| [Port St. Lucie, Jupiter & Fort Pierce, FL](https://7realty.com/port-st-lucie) | 23 | 9 | 0 | $279,000 | Port St Lucie 11 Vero Beach 8 Sebastian 3 Okeechobee 1 |
| [Ocala & The Villages, FL](https://7realty.com/ocala) | 20 | 48 | 13 | $244,990 | Ocala 15 Dunnellon 5 |
| [Miami Area, FL](https://7realty.com/miami) | 13 | 3 | 3 | $695,990 | Miami 6 Homestead 4 Cutler Bay 3 |
| [Daytona & Volusia, FL](https://7realty.com/daytona) | 11 | 5 | 0 | $269,440 | Deltona 10 Palm Coast 1 |
| [Lakeland & Polk County, FL](https://7realty.com/lakeland) | 8 | 39 | 0 | $269,400 | Sebring 8 |
| [Panama City & 30A, FL](https://7realty.com/panama-city) | 7 | 0 | 0 | $246,984 | Chipley 3 Port St. Joe 2 Southport 2 |
| [Pensacola & The Emerald Coast, FL](https://7realty.com/pensacola) | 1 | 0 | 0 | $969,900 | Santa Rosa Beach 1 |
| [Fort Lauderdale & Boca Raton, FL](https://7realty.com/fort-lauderdale) | 0 | 5 | 0 | — | — |
| [Gainesville, FL](https://7realty.com/gainesville) | 0 | 14 | 0 | — | — |
| [Jacksonville & St. Augustine, FL](https://7realty.com/jacksonville) | 0 | 97 | 0 | — | — |
| [Orlando, FL](https://7realty.com/orlando) | 0 | 65 | 0 | — | — |
| [Sarasota & Bradenton, FL](https://7realty.com/sarasota) | 0 | 54 | 0 | — | — |

---

## 4. Top 25 Home Builders by Active Homes for Sale (`data/latest/builders.csv`)

Full directory & head-to-head comparisons: **[All 58 Builders Compared](https://7realty.com/builders)** · **[Head-to-Head Builder Comparisons](https://7realty.com/builders/compare)** (e.g., [D.R. Horton vs. Lennar](https://7realty.com/builders/compare/dr-horton-vs-lennar), [Adams Homes vs. D.R. Horton](https://7realty.com/builders/compare/adams-homes-vs-dr-horton)).

| Builder | Communities | Homes for sale | Metro areas | Published asking-price range |
|---|---:|---:|---:|---|
| [Lennar](https://7realty.com/builders/lennar/homes) | 1,569,893,363,215 | 1,463 | 465 | 24 |
| [D.R. Horton](https://7realty.com/builders/dr-horton/homes) | 1,999,901,649,900 | 2,765 | 436 | 28 |
| [Pulte](https://7realty.com/builders/pulte/homes) | 2,483,901,974,830 | 759 | 176 | 20 |
| [Dream Finders Homes](https://7realty.com/builders/dream-finders-homes/homes) | 1,799,902,419,000 | 665 | 131 | 15 |
| [Toll Brothers](https://7realty.com/builders/toll-brothers/homes) | 3,240,004,583,900 | 397 | 122 | 14 |
| [Adams Homes](https://7realty.com/builders/adams-homes/homes) | 232,400,707,937 | 790 | 110 | 20 |
| [Century Communities](https://7realty.com/builders/century-communities/homes) | 1,718,881,562,215 | 478 | 97 | 21 |
| [David Weekley Homes](https://7realty.com/builders/david-weekley-homes/homes) | 2,499,951,828,268 | 314 | 97 | 12 |
| [Meritage Homes](https://7realty.com/builders/meritage-homes/homes) | 232,990,669,260 | 539 | 96 | 14 |
| [Taylor Morrison](https://7realty.com/builders/taylor-morrison/homes) | 2,350,001,533,792 | 464 | 86 | 14 |
| [Ryan Homes](https://7realty.com/builders/ryan-homes/homes) | 226,990,699,990 | 83 | 72 | 17 |
| [DRB Homes](https://7realty.com/builders/drb-homes/homes) | 274,990,938,243 | 208 | 67 | 11 |
| [Maronda Homes](https://7realty.com/builders/maronda-homes/homes) | 2,499,001,299,900 | 371 | 65 | 12 |
| [KB Home](https://7realty.com/builders/kb-home/homes) | 248,428,599,256 | 68 | 65 | 9 |
| [Mattamy Homes](https://7realty.com/builders/mattamy-homes/homes) | 2,325,001,958,859 | 603 | 48 | 8 |
| [Smith Douglas Homes](https://7realty.com/builders/smith-douglas-homes/homes) | 199,999,473,990 | 170 | 47 | 7 |
| [M/I Homes](https://7realty.com/builders/m-i-homes/homes) | 2,799,902,099,990 | 485 | 45 | 5 |
| [LGI Homes](https://7realty.com/builders/lgi-homes/homes) | 223,900,959,900 | 0 | 45 | 14 |
| [Holiday Builders](https://7realty.com/builders/holiday-builders/homes) | 219,990,689,538 | 610 | 40 | 11 |
| [Stanley Martin Homes](https://7realty.com/builders/stanley-martin-homes/homes) | 224,900,554,990 | 192 | 38 | 11 |
| [Highland Homes](https://7realty.com/builders/highland-homes/homes) | 229,900,511,205 | 170 | 34 | 6 |
| [Ashton Woods](https://7realty.com/builders/ashton-woods/homes) | 279,900,989,900 | 76 | 29 | 11 |
| [Starlight Homes](https://7realty.com/builders/starlight-homes/homes) | 219,900,479,740 | 188 | 26 | 12 |
| [Traton Homes](https://7realty.com/builders/traton-homes/homes) | 2,799,001,700,000 | 80 | 24 | 6 |
| [K. Hovnanian Homes](https://7realty.com/builders/k-hovnanian-homes/homes) | 2,499,901,349,990 | 118 | 23 | 8 |

*(All 58 builders are included in [`data/latest/builders.csv`](data/latest/builders.csv).)*

---

## 5. Military Installations (<=35-Mile Commute) & 2026 DoD E-5 BAH (`data/latest/military-bases.csv`)

Full PCS & VA-eligible base guides: **[New Construction Near Florida & Georgia Military Bases](https://7realty.com/military-bases)**

| Military installation | Area | New homes (<=35 mi) | Lowest asking price | Middle asking price | 2026 E-5 w/ dep. BAH |
|---|---|---:|---:|---:|---:|
| [MacDill Air Force Base Tampa, FL · U.S. Air Force · U.S. Central Command · USSOCOM](https://7realty.com/military-bases/macdill-afb) | 1,879 | 27 | $202,990 | $446,000 | $2,709/mo |
| [Naval Air Station Jacksonville Jacksonville, FL · U.S. Navy](https://7realty.com/military-bases/nas-jacksonville) | 1,074 | 0 | $179,990 | $402,245 | $2,181/mo |
| [Naval Station Mayport Jacksonville, FL · U.S. Navy](https://7realty.com/military-bases/naval-station-mayport) | 1,090 | 0 | $179,990 | $399,990 | $2,181/mo |
| [Eglin Air Force Base Fort Walton Beach, FL · U.S. Air Force](https://7realty.com/military-bases/eglin-afb) | 436 | 1 | $179,888 | $364,536 | $2,433/mo |
| [Naval Air Station Pensacola Pensacola, FL · U.S. Navy](https://7realty.com/military-bases/nas-pensacola) | 394 | 0 | $224,900 | $341,175 | $1,863/mo |
| [Tyndall Air Force Base Panama City, FL · U.S. Air Force](https://7realty.com/military-bases/tyndall-afb) | 286 | 7 | $171,888 | $325,999 | $2,163/mo |
| [Patrick Space Force Base Cocoa Beach & Melbourne, FL · U.S. Space Force](https://7realty.com/military-bases/patrick-sfb) | 524 | 59 | $247,755 | $372,982 | $2,502/mo |
| [Moody Air Force Base Valdosta, GA · U.S. Air Force](https://7realty.com/military-bases/moody-afb) | 25 | 0 | $239,900 | $303,900 | $1,524/mo |
| [Fort Stewart & Hunter Army Airfield Hinesville & Savannah, GA · U.S. Army](https://7realty.com/military-bases/fort-stewart) | 194 | 0 | $229,000 | $362,957 | $2,310/mo |
| [Robins Air Force Base Warner Robins & Macon, GA · U.S. Air Force](https://7realty.com/military-bases/robins-afb) | 138 | 0 | $199,888 | $290,900 | $1,800/mo |
| [Naval Submarine Base Kings Bay St. Marys & Brunswick, GA · U.S. Navy](https://7realty.com/military-bases/kings-bay) | 433 | 0 | $199,990 | $343,990 | $2,133/mo |
| [Fort Eisenhower Augusta, GA · U.S. Army](https://7realty.com/military-bases/fort-eisenhower) | 114 | 0 | $210,000 | $280,975 | $1,890/mo |

---

## 6. HUD FY 2026 3-Bedroom Fair Market Rent vs. New Construction Asking Prices (`data/latest/rent-vs-buy.csv`)

Full report: **[Rent vs. Buying New Construction in Florida & Georgia](https://7realty.com/rent-vs-buy-new-construction)**

| Metro market | HUD FY26 3BR FMR | 12-month rent outlay | New homes for sale | Lowest asking price | Homes under $300K |
|---|---:|---:|---:|---:|---:|
| [Sarasota & Bradenton, FL](https://7realty.com/sarasota) | $2,537/mo | $30,444/yr | 1,373 | $245,000 | 112 |
| [Orlando, FL](https://7realty.com/orlando) | $2,476/mo | $29,712/yr | 1,239 | $228,499 | 99 |
| [Tampa Bay, FL](https://7realty.com/tampa) | $2,527/mo | $30,324/yr | 1,190 | $202,990 | 133 |
| [Atlanta East, GA](https://7realty.com/atlanta-east) | $2,182/mo | $26,184/yr | 750 | $259,990 | 31 |
| [Jacksonville, FL](https://7realty.com/jacksonville) | $2,043/mo | $24,516/yr | 739 | $179,990 | 147 |
| [Port St. Lucie, Jupiter & Fort Pierce, FL](https://7realty.com/port-st-lucie) | $2,421/mo | $29,052/yr | 729 | $219,990 | 33 |
| [Atlanta North, GA](https://7realty.com/atlanta-north) | $2,182/mo | $26,184/yr | 619 | $219,900 | 44 |
| [Fort Myers & Southwest Florida, FL](https://7realty.com/fort-myers) | $2,560/mo | $30,720/yr | 566 | $156,989 | 122 |
| [Lakeland & Polk County, FL](https://7realty.com/lakeland) | $2,023/mo | $24,276/yr | 447 | $199,990 | 112 |
| [Palm Bay, FL](https://7realty.com/palm-bay) | $2,330/mo | $27,960/yr | 432 | $247,755 | 43 |
| [Athens & Northeast Georgia, GA](https://7realty.com/athens) | $1,734/mo | $20,808/yr | 398 | $234,888 | 29 |
| [Pensacola, FL](https://7realty.com/pensacola) | $1,952/mo | $23,424/yr | 397 | $224,900 | 84 |
| [Atlanta South, GA](https://7realty.com/atlanta-south) | $2,182/mo | $26,184/yr | 381 | $199,999 | 66 |
| [Panama City & 30A, FL](https://7realty.com/panama-city) | $2,169/mo | $26,028/yr | 288 | $171,888 | 108 |
| [Ocala, FL](https://7realty.com/ocala) | $1,772/mo | $21,264/yr | 282 | $194,390 | 73 |
| [Savannah & The Coast, GA](https://7realty.com/savannah) | $2,235/mo | $26,820/yr | 278 | $208,266 | 100 |
| [Atlanta West, GA](https://7realty.com/atlanta-west) | $2,182/mo | $26,184/yr | 264 | $224,900 | 61 |
| [West Palm Beach, FL](https://7realty.com/west-palm-beach) | $2,920/mo | $35,040/yr | 227 | $438,900 | 0 |
| [Daytona & Volusia, FL](https://7realty.com/daytona) | $2,241/mo | $26,892/yr | 220 | $249,994 | 50 |
| [Macon & Warner Robins, GA](https://7realty.com/macon) | $1,567/mo | $18,804/yr | 145 | $199,888 | 93 |
| [Brunswick & The Golden Isles, GA](https://7realty.com/brunswick) | $1,550/mo | $18,600/yr | 126 | $235,990 | 27 |
| [Gainesville, FL](https://7realty.com/gainesville) | $1,868/mo | $22,416/yr | 118 | $173,990 | 37 |
| [Miami Area, FL](https://7realty.com/miami) | $3,127/mo | $37,524/yr | 118 | $332,790 | 0 |
| [Augusta, GA](https://7realty.com/augusta) | $1,627/mo | $19,524/yr | 114 | $210,000 | 63 |
| [Tallahassee, FL](https://7realty.com/tallahassee) | $1,674/mo | $20,088/yr | 94 | $229,900 | 30 |
| [Dalton & Northwest Georgia, GA](https://7realty.com/dalton) | $1,461/mo | $17,532/yr | 39 | $229,888 | 28 |
| [Fort Lauderdale & Boca Raton, FL](https://7realty.com/fort-lauderdale) | $3,216/mo | $38,592/yr | 38 | $522,470 | 0 |
| [Valdosta, GA](https://7realty.com/valdosta) | $1,583/mo | $18,996/yr | 25 | $239,900 | 12 |

---

## Methodology, Citation & Disclosures

- **Source data:** Compiled from published builder inventory feeds across Florida and Georgia by [7Realty](https://7realty.com/), paired with published U.S. Department of Defense 2026 Basic Allowance for Housing (BAH) tables (E-5 with dependents) and U.S. Department of Housing and Urban Development (HUD) FY 2026 3-Bedroom Fair Market Rents.
- **Price statistics:** Asking prices reflect active move-in-ready and under-construction homes with a published dollar price. "Middle asking price" is the 50th-percentile (median) published asking price across active homes for sale in that geography. No mortgage rates, APRs, or monthly loan payment estimates are included in this dataset.
- **About the publisher:** **7Realty LLC** ([7realty.com](https://7realty.com/) · verified client reviews at [7realtyreviews.com](https://7realtyreviews.com/)) is a licensed real estate brokerage in Florida (`CQ1075172`) and Georgia (firm license `83007`) representing buyers of new-construction homes (on new builds, the builder pays the buyer's agent fee, and the builder's published home price is the same with or without an agent). 7Realty LLC is a real estate brokerage, not a mortgage lender or mortgage broker.
- **Government non-endorsement:** 7Realty LLC is not affiliated with, sponsored by, or endorsed by the U.S. Department of Defense, the U.S. Department of Veterans Affairs, HUD, or any military service branch.
- **How to cite:** *7Realty (2026). Florida & Georgia New Construction Housing Dataset (2026-12-23). Retrieved from https://7realty.com/new-construction-prices and https://github.com/7realty/florida-georgia-new-construction-data.*

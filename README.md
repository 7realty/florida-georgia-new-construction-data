# Florida & Georgia New Construction Housing Dataset (Open CSV & JSON)

Open, machine-readable dataset of **active new-construction homes for sale across 28 Florida and Georgia metro markets and 58 home builders**, published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) by **[7Realty](https://7realty.com/)** (Florida licensed real estate brokerage `CQ1075172`, Georgia firm license `83007`).

- **Snapshot date:** `2026-12-21` (`2026-12-21T02:34:11.495Z`)
- **Active inventory tracked:** **14,102** new-construction homes for sale across **2,826** communities (**2,153** priced under $300,000)
- **Primary live source & daily updates:** [7realty.com/new-construction-prices](https://7realty.com/new-construction-prices)
- **Downloadable files:** [`dataset.json`](data/latest/dataset.json) · [`states.csv`](data/latest/states.csv) · [`markets.csv`](data/latest/markets.csv) · [`builders.csv`](data/latest/builders.csv) · [`no-hoa-markets.csv`](data/latest/no-hoa-markets.csv) · [`military-bases.csv`](data/latest/military-bases.csv) · [`rent-vs-buy.csv`](data/latest/rent-vs-buy.csv)

---

## 1. Statewide Summary (`data/latest/states.csv`)

Full interactive report: **[Florida & Georgia New Construction Home Prices](https://7realty.com/new-construction-prices)**

| State | Homes for sale | Communities | Starting asking price | Middle asking price | Homes under $300K | Middle $/sq ft |
|---|---:|---:|---:|---:|---:|---:|
| [Florida](https://7realty.com/florida) | 10,957 | 2,110 | $156,989 | $399,875 | 1,594 | $202 |
| [Georgia](https://7realty.com/georgia) | 3,145 | 716 | $199,999 | $402,592 | 559 | $182 |

---

## 2. All 28 Florida & Georgia Metro Markets (`data/latest/markets.csv`)

Each market is the map area on its own 7realty.com page, and its figures match that page and the [price report](https://7realty.com/new-construction-prices) table. The state totals above count every home in the state, including homes outside every market's map area, so these rows add up to 11,556 homes, not 14,102.

| Metro market | State | Homes for sale | Communities | Starting price | Under $300K | Middle $/sq ft |
|---|---|---:|---:|---:|---:|---:|
| [Sarasota & Bradenton](https://7realty.com/sarasota) | FL | 1,362 | 176 | $245,000 | 110 | $223 |
| [Orlando](https://7realty.com/orlando) | FL | 1,240 | 241 | $228,499 | 99 | $218 |
| [Tampa Bay](https://7realty.com/tampa) | FL | 1,195 | 197 | $202,990 | 134 | $196 |
| [Atlanta East](https://7realty.com/atlanta-east) | GA | 763 | 144 | $259,990 | 34 | $195 |
| [Jacksonville](https://7realty.com/jacksonville) | FL | 750 | 129 | $179,990 | 154 | $190 |
| [Port St. Lucie, Jupiter & Fort Pierce](https://7realty.com/port-st-lucie) | FL | 734 | 87 | $219,990 | 33 | $252 |
| [Atlanta North](https://7realty.com/atlanta-north) | GA | 618 | 134 | $219,900 | 45 | $211 |
| [Fort Myers & Southwest Florida](https://7realty.com/fort-myers) | FL | 553 | 68 | $156,989 | 122 | $205 |
| [Lakeland & Polk County](https://7realty.com/lakeland) | FL | 444 | 73 | $199,990 | 103 | $178 |
| [Palm Bay](https://7realty.com/palm-bay) | FL | 437 | 43 | $247,755 | 42 | $191 |
| [Athens & Northeast Georgia](https://7realty.com/athens) | GA | 389 | 67 | $234,888 | 29 | $186 |
| [Atlanta South](https://7realty.com/atlanta-south) | GA | 376 | 78 | $199,999 | 66 | $170 |
| [Pensacola](https://7realty.com/pensacola) | FL | 350 | 50 | $224,900 | 83 | $182 |
| [Savannah & The Coast](https://7realty.com/savannah) | GA | 286 | 37 | $208,401 | 102 | $178 |
| [Panama City & 30A](https://7realty.com/panama-city) | FL | 276 | 44 | $171,888 | 104 | $184 |
| [Ocala](https://7realty.com/ocala) | FL | 272 | 40 | $209,390 | 63 | $179 |
| [Atlanta West](https://7realty.com/atlanta-west) | GA | 268 | 57 | $224,900 | 63 | $171 |
| [West Palm Beach](https://7realty.com/west-palm-beach) | FL | 225 | 33 | $438,900 | 0 | $389 |
| [Daytona & Volusia](https://7realty.com/daytona) | FL | 217 | 39 | $239,990 | 45 | $198 |
| [Macon & Warner Robins](https://7realty.com/macon) | GA | 140 | 24 | $200,190 | 92 | $150 |
| [Brunswick & The Golden Isles](https://7realty.com/brunswick) | GA | 127 | 18 | $235,990 | 26 | $177 |
| [Gainesville](https://7realty.com/gainesville) | FL | 122 | 21 | $188,990 | 36 | $176 |
| [Miami Area](https://7realty.com/miami) | FL | 122 | 35 | $332,790 | 0 | $265 |
| [Augusta](https://7realty.com/augusta) | GA | 117 | 15 | $209,900 | 65 | $156 |
| [Tallahassee](https://7realty.com/tallahassee) | FL | 78 | 8 | $229,900 | 30 | $186 |
| [Fort Lauderdale & Boca Raton](https://7realty.com/fort-lauderdale) | FL | 37 | 8 | $522,470 | 0 | $408 |
| [Dalton & Northwest Georgia](https://7realty.com/dalton) | GA | 33 | 9 | $229,888 | 25 | $159 |
| [Valdosta](https://7realty.com/valdosta) | GA | 25 | 6 | $239,900 | 12 | $164 |

---

## 3. $0-HOA & Florida $0-CDD New Construction Inventory (`data/latest/no-hoa-markets.csv`)

Full interactive report: **[New Construction Homes With No HOA or CDD Fee](https://7realty.com/no-hoa-new-homes)** (only homes where the builder explicitly publishes $0/month HOA — blank or unpublished fee schedules are excluded).

| Metro market | State | $0-HOA homes | FL $0-HOA & $0-CDD | Lowest $0-HOA price | Top towns with $0-HOA new homes |
|---|---|---:|---:|---:|---|
| [Fort Myers & Southwest Florida, FL](https://7realty.com/fort-myers) | 61 | 8 | 5 | $269,999 | Cape Coral 32 Labelle 15 Lake Suzy 5 Port Charlotte 5 |
| [Palm Bay, FL](https://7realty.com/palm-bay) | 56 | 41 | 29 | $299,000 | Palm Bay 56 |
| [Tampa Bay, FL](https://7realty.com/tampa) | 41 | 178 | 27 | $325,000 | St. Petersburg 18 Spring Hill 8 Tampa 8 Weeki Wachee 7 |
| [Port St. Lucie, Jupiter & Fort Pierce, FL](https://7realty.com/port-st-lucie) | 22 | 9 | 0 | $279,000 | Port St Lucie 11 Vero Beach 7 Sebastian 3 Okeechobee 1 |
| [Ocala & The Villages, FL](https://7realty.com/ocala) | 21 | 41 | 14 | $244,990 | Ocala 16 Dunnellon 5 |
| [Miami Area, FL](https://7realty.com/miami) | 13 | 3 | 3 | $680,990 | Homestead 5 Miami 5 Cutler Bay 3 |
| [Daytona & Volusia, FL](https://7realty.com/daytona) | 11 | 5 | 0 | $269,440 | Deltona 10 Palm Coast 1 |
| [Panama City & 30A, FL](https://7realty.com/panama-city) | 7 | 0 | 0 | $246,984 | Chipley 3 Port St. Joe 2 Southport 2 |
| [Lakeland & Polk County, FL](https://7realty.com/lakeland) | 5 | 39 | 0 | $269,400 | Sebring 5 |
| [Pensacola & The Emerald Coast, FL](https://7realty.com/pensacola) | 1 | 0 | 0 | $969,900 | Santa Rosa Beach 1 |
| [Fort Lauderdale & Boca Raton, FL](https://7realty.com/fort-lauderdale) | 0 | 5 | 0 | — | — |
| [Gainesville, FL](https://7realty.com/gainesville) | 0 | 15 | 0 | — | — |
| [Jacksonville & St. Augustine, FL](https://7realty.com/jacksonville) | 0 | 93 | 0 | — | — |
| [Orlando, FL](https://7realty.com/orlando) | 0 | 62 | 0 | — | — |
| [Sarasota & Bradenton, FL](https://7realty.com/sarasota) | 0 | 55 | 0 | — | — |

---

## 4. Top 25 Home Builders by Active Homes for Sale (`data/latest/builders.csv`)

Full directory & head-to-head comparisons: **[All 58 Builders Compared](https://7realty.com/builders)** · **[Head-to-Head Builder Comparisons](https://7realty.com/builders/compare)** (e.g., [D.R. Horton vs. Lennar](https://7realty.com/builders/compare/dr-horton-vs-lennar), [Adams Homes vs. D.R. Horton](https://7realty.com/builders/compare/adams-homes-vs-dr-horton)).

| Builder | Communities | Homes for sale | Metro areas | Published asking-price range |
|---|---:|---:|---:|---|
| [Lennar](https://7realty.com/builders/lennar/homes) | 1,569,893,363,215 | 1,467 | 465 | 24 |
| [D.R. Horton](https://7realty.com/builders/dr-horton/homes) | 1,999,901,649,900 | 2,712 | 433 | 28 |
| [Pulte](https://7realty.com/builders/pulte/homes) | 2,483,901,620,415 | 729 | 176 | 20 |
| [Dream Finders Homes](https://7realty.com/builders/dream-finders-homes/homes) | 1,799,902,419,000 | 657 | 131 | 15 |
| [Toll Brothers](https://7realty.com/builders/toll-brothers/homes) | 3,240,004,583,900 | 399 | 123 | 14 |
| [Adams Homes](https://7realty.com/builders/adams-homes/homes) | 232,400,707,937 | 793 | 110 | 20 |
| [Century Communities](https://7realty.com/builders/century-communities/homes) | 1,718,881,562,215 | 480 | 97 | 21 |
| [David Weekley Homes](https://7realty.com/builders/david-weekley-homes/homes) | 2,499,951,828,268 | 325 | 97 | 12 |
| [Meritage Homes](https://7realty.com/builders/meritage-homes/homes) | 232,990,669,260 | 544 | 96 | 14 |
| [Taylor Morrison](https://7realty.com/builders/taylor-morrison/homes) | 2,150,001,533,792 | 452 | 86 | 14 |
| [Ryan Homes](https://7realty.com/builders/ryan-homes/homes) | 226,990,729,990 | 81 | 72 | 17 |
| [DRB Homes](https://7realty.com/builders/drb-homes/homes) | 274,990,938,243 | 212 | 67 | 11 |
| [KB Home](https://7realty.com/builders/kb-home/homes) | 248,428,587,190 | 73 | 66 | 9 |
| [Maronda Homes](https://7realty.com/builders/maronda-homes/homes) | 2,499,001,299,900 | 371 | 65 | 12 |
| [Mattamy Homes](https://7realty.com/builders/mattamy-homes/homes) | 2,335,001,958,859 | 593 | 48 | 8 |
| [Smith Douglas Homes](https://7realty.com/builders/smith-douglas-homes/homes) | 199,999,473,990 | 172 | 47 | 7 |
| [M/I Homes](https://7realty.com/builders/m-i-homes/homes) | 2,799,902,099,990 | 499 | 45 | 5 |
| [LGI Homes](https://7realty.com/builders/lgi-homes/homes) | 223,900,959,900 | 0 | 45 | 14 |
| [Holiday Builders](https://7realty.com/builders/holiday-builders/homes) | 219,990,689,538 | 613 | 40 | 11 |
| [Stanley Martin Homes](https://7realty.com/builders/stanley-martin-homes/homes) | 209,900,554,990 | 195 | 38 | 11 |
| [Highland Homes](https://7realty.com/builders/highland-homes/homes) | 229,900,511,205 | 175 | 34 | 6 |
| [Ashton Woods](https://7realty.com/builders/ashton-woods/homes) | 279,900,989,900 | 77 | 29 | 11 |
| [Starlight Homes](https://7realty.com/builders/starlight-homes/homes) | 219,900,479,740 | 184 | 26 | 12 |
| [K. Hovnanian Homes](https://7realty.com/builders/k-hovnanian-homes/homes) | 2,499,901,349,990 | 119 | 23 | 8 |
| [Homes by WestBay](https://7realty.com/builders/homes-by-westbay/homes) | 3,849,902,775,000 | 57 | 20 | 2 |

*(All 58 builders are included in [`data/latest/builders.csv`](data/latest/builders.csv).)*

---

## 5. Military Installations (<=35-Mile Commute) & 2026 DoD E-5 BAH (`data/latest/military-bases.csv`)

Full PCS & VA-eligible base guides: **[New Construction Near Florida & Georgia Military Bases](https://7realty.com/military-bases)**

| Military installation | Area | New homes (<=35 mi) | Lowest asking price | Middle asking price | 2026 E-5 w/ dep. BAH |
|---|---|---:|---:|---:|---:|
| [MacDill Air Force Base Tampa, FL · U.S. Air Force · U.S. Central Command · USSOCOM](https://7realty.com/military-bases/macdill-afb) | 1,875 | 26 | $202,990 | $443,990 | $2,709/mo |
| [Naval Air Station Jacksonville Jacksonville, FL · U.S. Navy](https://7realty.com/military-bases/nas-jacksonville) | 1,078 | 0 | $179,990 | $399,990 | $2,181/mo |
| [Naval Station Mayport Jacksonville, FL · U.S. Navy](https://7realty.com/military-bases/naval-station-mayport) | 1,095 | 0 | $179,990 | $399,900 | $2,181/mo |
| [Eglin Air Force Base Fort Walton Beach, FL · U.S. Air Force](https://7realty.com/military-bases/eglin-afb) | 429 | 1 | $179,888 | $363,433 | $2,433/mo |
| [Naval Air Station Pensacola Pensacola, FL · U.S. Navy](https://7realty.com/military-bases/nas-pensacola) | 348 | 0 | $224,900 | $336,438 | $1,863/mo |
| [Tyndall Air Force Base Panama City, FL · U.S. Air Force](https://7realty.com/military-bases/tyndall-afb) | 274 | 7 | $171,888 | $328,290 | $2,163/mo |
| [Patrick Space Force Base Cocoa Beach & Melbourne, FL · U.S. Space Force](https://7realty.com/military-bases/patrick-sfb) | 529 | 59 | $247,755 | $373,258 | $2,502/mo |
| [Moody Air Force Base Valdosta, GA · U.S. Air Force](https://7realty.com/military-bases/moody-afb) | 25 | 0 | $239,900 | $303,900 | $1,524/mo |
| [Fort Stewart & Hunter Army Airfield Hinesville & Savannah, GA · U.S. Army](https://7realty.com/military-bases/fort-stewart) | 201 | 0 | $229,000 | $362,115 | $2,310/mo |
| [Robins Air Force Base Warner Robins & Macon, GA · U.S. Air Force](https://7realty.com/military-bases/robins-afb) | 133 | 0 | $200,190 | $290,400 | $1,800/mo |
| [Naval Submarine Base Kings Bay St. Marys & Brunswick, GA · U.S. Navy](https://7realty.com/military-bases/kings-bay) | 442 | 0 | $179,990 | $344,140 | $2,133/mo |
| [Fort Eisenhower Augusta, GA · U.S. Army](https://7realty.com/military-bases/fort-eisenhower) | 117 | 0 | $209,900 | $282,050 | $1,890/mo |

---

## 6. HUD FY 2026 3-Bedroom Fair Market Rent vs. New Construction Asking Prices (`data/latest/rent-vs-buy.csv`)

Full report: **[Rent vs. Buying New Construction in Florida & Georgia](https://7realty.com/rent-vs-buy-new-construction)**

| Metro market | HUD FY26 3BR FMR | 12-month rent outlay | New homes for sale | Lowest asking price | Homes under $300K |
|---|---:|---:|---:|---:|---:|
| [Sarasota & Bradenton, FL](https://7realty.com/sarasota) | $2,537/mo | $30,444/yr | 1,362 | $245,000 | 110 |
| [Orlando, FL](https://7realty.com/orlando) | $2,476/mo | $29,712/yr | 1,240 | $228,499 | 99 |
| [Tampa Bay, FL](https://7realty.com/tampa) | $2,527/mo | $30,324/yr | 1,195 | $202,990 | 134 |
| [Atlanta East, GA](https://7realty.com/atlanta-east) | $2,182/mo | $26,184/yr | 763 | $259,990 | 34 |
| [Jacksonville, FL](https://7realty.com/jacksonville) | $2,043/mo | $24,516/yr | 750 | $179,990 | 154 |
| [Port St. Lucie, Jupiter & Fort Pierce, FL](https://7realty.com/port-st-lucie) | $2,421/mo | $29,052/yr | 734 | $219,990 | 33 |
| [Atlanta North, GA](https://7realty.com/atlanta-north) | $2,182/mo | $26,184/yr | 618 | $219,900 | 45 |
| [Fort Myers & Southwest Florida, FL](https://7realty.com/fort-myers) | $2,560/mo | $30,720/yr | 553 | $156,989 | 122 |
| [Lakeland & Polk County, FL](https://7realty.com/lakeland) | $2,023/mo | $24,276/yr | 444 | $199,990 | 103 |
| [Palm Bay, FL](https://7realty.com/palm-bay) | $2,330/mo | $27,960/yr | 437 | $247,755 | 42 |
| [Athens & Northeast Georgia, GA](https://7realty.com/athens) | $1,734/mo | $20,808/yr | 389 | $234,888 | 29 |
| [Atlanta South, GA](https://7realty.com/atlanta-south) | $2,182/mo | $26,184/yr | 376 | $199,999 | 66 |
| [Pensacola, FL](https://7realty.com/pensacola) | $1,952/mo | $23,424/yr | 350 | $224,900 | 83 |
| [Savannah & The Coast, GA](https://7realty.com/savannah) | $2,235/mo | $26,820/yr | 286 | $208,401 | 102 |
| [Panama City & 30A, FL](https://7realty.com/panama-city) | $2,169/mo | $26,028/yr | 276 | $171,888 | 104 |
| [Ocala, FL](https://7realty.com/ocala) | $1,772/mo | $21,264/yr | 272 | $209,390 | 63 |
| [Atlanta West, GA](https://7realty.com/atlanta-west) | $2,182/mo | $26,184/yr | 268 | $224,900 | 63 |
| [West Palm Beach, FL](https://7realty.com/west-palm-beach) | $2,920/mo | $35,040/yr | 225 | $438,900 | 0 |
| [Daytona & Volusia, FL](https://7realty.com/daytona) | $2,241/mo | $26,892/yr | 217 | $239,990 | 45 |
| [Macon & Warner Robins, GA](https://7realty.com/macon) | $1,567/mo | $18,804/yr | 140 | $200,190 | 92 |
| [Brunswick & The Golden Isles, GA](https://7realty.com/brunswick) | $1,550/mo | $18,600/yr | 127 | $235,990 | 26 |
| [Gainesville, FL](https://7realty.com/gainesville) | $1,868/mo | $22,416/yr | 122 | $188,990 | 36 |
| [Miami Area, FL](https://7realty.com/miami) | $3,127/mo | $37,524/yr | 122 | $332,790 | 0 |
| [Augusta, GA](https://7realty.com/augusta) | $1,627/mo | $19,524/yr | 117 | $209,900 | 65 |
| [Tallahassee, FL](https://7realty.com/tallahassee) | $1,674/mo | $20,088/yr | 78 | $229,900 | 30 |
| [Fort Lauderdale & Boca Raton, FL](https://7realty.com/fort-lauderdale) | $3,216/mo | $38,592/yr | 37 | $522,470 | 0 |
| [Dalton & Northwest Georgia, GA](https://7realty.com/dalton) | $1,461/mo | $17,532/yr | 33 | $229,888 | 25 |
| [Valdosta, GA](https://7realty.com/valdosta) | $1,583/mo | $18,996/yr | 25 | $239,900 | 12 |

---

## Methodology, Citation & Disclosures

- **Source data:** Compiled from published builder inventory feeds across Florida and Georgia by [7Realty](https://7realty.com/), paired with published U.S. Department of Defense 2026 Basic Allowance for Housing (BAH) tables (E-5 with dependents) and U.S. Department of Housing and Urban Development (HUD) FY 2026 3-Bedroom Fair Market Rents.
- **Price statistics:** Asking prices reflect active move-in-ready and under-construction homes with a published dollar price. "Middle asking price" is the 50th-percentile (median) published asking price across active homes for sale in that geography. No mortgage rates, APRs, or monthly loan payment estimates are included in this dataset.
- **About the publisher:** **7Realty LLC** ([7realty.com](https://7realty.com/) · verified client reviews at [7realtyreviews.com](https://7realtyreviews.com/)) is a licensed real estate brokerage in Florida (`CQ1075172`) and Georgia (firm license `83007`) representing buyers of new-construction homes (on new builds, the builder pays the buyer's agent fee, and the builder's published home price is the same with or without an agent). 7Realty LLC is a real estate brokerage, not a mortgage lender or mortgage broker.
- **Government non-endorsement:** 7Realty LLC is not affiliated with, sponsored by, or endorsed by the U.S. Department of Defense, the U.S. Department of Veterans Affairs, HUD, or any military service branch.
- **How to cite:** *7Realty (2026). Florida & Georgia New Construction Housing Dataset (2026-12-21). Retrieved from https://7realty.com/new-construction-prices and https://github.com/7realty/florida-georgia-new-construction-data.*

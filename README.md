# Florida & Georgia New Construction Housing Dataset (Open CSV & JSON)

Open, machine-readable dataset of **active new-construction homes for sale across 28 Florida and Georgia metro markets and 59 home builders**, published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) by **[7Realty](https://7realty.com/)** (Florida licensed real estate brokerage `CQ1075172`, Georgia firm license `83007`).

- **Snapshot date:** `2026-12-15` (`2026-12-15T00:36:15.888Z`)
- **Active inventory tracked:** **13,898** new-construction homes for sale across **2,818** communities (**2,128** priced under $300,000)
- **Primary live source & daily updates:** [7realty.com/new-construction-prices](https://7realty.com/new-construction-prices)
- **Downloadable files:** [`dataset.json`](data/latest/dataset.json) · [`states.csv`](data/latest/states.csv) · [`markets.csv`](data/latest/markets.csv) · [`builders.csv`](data/latest/builders.csv) · [`no-hoa-markets.csv`](data/latest/no-hoa-markets.csv) · [`military-bases.csv`](data/latest/military-bases.csv) · [`rent-vs-buy.csv`](data/latest/rent-vs-buy.csv)

---

## 1. Statewide Summary (`data/latest/states.csv`)

Full interactive report: **[Florida & Georgia New Construction Home Prices](https://7realty.com/new-construction-prices)**

| State | Homes for sale | Communities | Starting asking price | Middle asking price | Homes under $300K | Middle $/sq ft | Homes w/ price drops |
|---|---:|---:|---:|---:|---:|---:|---:|
| [Florida](https://7realty.com/florida) | 10,788 | 2,097 | $156,989 | $399,900 | 1,561 | $201 | 2,954 |
| [Georgia](https://7realty.com/georgia) | 3,110 | 721 | $199,888 | $402,785 | 567 | $182 | 597 |

---

## 2. All 28 Florida & Georgia Metro Markets (`data/latest/markets.csv`)

| Metro market | State | Homes for sale | Communities | Starting price | Middle asking price | Under $300K | Middle $/sq ft | Builders |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| [Tampa Bay](https://7realty.com/tampa) | FL | 1,419 | 299 | $202,990 | $414,990 | 156 | $193 | 30 |
| [Sarasota & Bradenton](https://7realty.com/sarasota) | FL | 1,324 | 217 | $245,000 | $439,999 | 111 | $221 | 30 |
| [Fort Myers & Southwest Florida](https://7realty.com/fort-myers) | FL | 1,240 | 210 | $156,989 | $369,572 | 252 | $201 | 23 |
| [Jacksonville & St. Augustine](https://7realty.com/jacksonville) | FL | 1,079 | 243 | $179,990 | $399,900 | 187 | $204 | 20 |
| [Ocala & The Villages](https://7realty.com/ocala) | FL | 983 | 226 | $199,990 | $357,320 | 230 | $180 | 30 |
| [Orlando](https://7realty.com/orlando) | FL | 840 | 181 | $264,888 | $489,990 | 12 | $231 | 25 |
| [Atlanta East](https://7realty.com/atlanta-east) | GA | 747 | 175 | $259,990 | $455,990 | 38 | $195 | 26 |
| [Port St. Lucie, Jupiter & Fort Pierce](https://7realty.com/port-st-lucie) | FL | 733 | 115 | $219,990 | $505,625 | 32 | $246 | 19 |
| [Lakeland & Polk County](https://7realty.com/lakeland) | FL | 688 | 151 | $209,990 | $335,305 | 179 | $178 | 22 |
| [Atlanta North](https://7realty.com/atlanta-north) | GA | 640 | 165 | $219,900 | $493,210 | 50 | $211 | 25 |
| [Daytona & Volusia](https://7realty.com/daytona) | FL | 606 | 102 | $230,888 | $379,200 | 68 | $199 | 27 |
| [Pensacola & The Emerald Coast](https://7realty.com/pensacola) | FL | 602 | 104 | $180,888 | $360,307 | 127 | $186 | 9 |
| [Palm Bay](https://7realty.com/palm-bay) | FL | 438 | 62 | $247,755 | $367,650 | 43 | $191 | 20 |
| [Athens & Northeast Georgia](https://7realty.com/athens) | GA | 371 | 76 | $239,888 | $438,668 | 26 | $185 | 23 |
| [Atlanta South](https://7realty.com/atlanta-south) | GA | 365 | 97 | $199,999 | $399,095 | 63 | $169 | 19 |
| [Atlanta West](https://7realty.com/atlanta-west) | GA | 277 | 73 | $219,900 | $374,990 | 70 | $171 | 17 |
| [Savannah & The Coast](https://7realty.com/savannah) | GA | 275 | 45 | $207,388 | $344,900 | 97 | $178 | 12 |
| [Panama City & 30A](https://7realty.com/panama-city) | FL | 269 | 51 | $197,990 | $330,995 | 100 | $185 | 10 |
| [West Palm Beach](https://7realty.com/west-palm-beach) | FL | 193 | 48 | $464,000 | $940,793 | 0 | $397 | 8 |
| [Macon & Warner Robins](https://7realty.com/macon) | GA | 139 | 36 | $199,888 | $284,900 | 95 | $148 | 7 |
| [Miami Area](https://7realty.com/miami) | FL | 122 | 41 | $332,790 | $434,190 | 0 | $263 | 3 |
| [Gainesville](https://7realty.com/gainesville) | FL | 121 | 26 | $188,990 | $329,250 | 34 | $177 | 5 |
| [Augusta](https://7realty.com/augusta) | GA | 119 | 16 | $209,900 | $285,930 | 64 | $156 | 3 |
| [Brunswick & The Golden Isles](https://7realty.com/brunswick) | GA | 117 | 19 | $235,990 | $339,930 | 25 | $177 | 8 |
| [Tallahassee](https://7realty.com/tallahassee) | FL | 80 | 8 | $229,900 | $345,900 | 30 | $185 | 1 |
| [Fort Lauderdale & Boca Raton](https://7realty.com/fort-lauderdale) | FL | 51 | 13 | $522,470 | $783,490 | 0 | $403 | 4 |
| [Dalton & Northwest Georgia](https://7realty.com/dalton) | GA | 34 | 12 | $229,888 | $284,735 | 26 | $159 | 4 |
| [Valdosta](https://7realty.com/valdosta) | GA | 26 | 7 | $239,900 | $301,900 | 13 | $164 | 2 |

---

## 3. $0-HOA & Florida $0-CDD New Construction Inventory (`data/latest/no-hoa-markets.csv`)

Full interactive report: **[New Construction Homes With No HOA or CDD Fee](https://7realty.com/no-hoa-new-homes)** (only homes where the builder explicitly publishes $0/month HOA — blank or unpublished fee schedules are excluded).

| Metro market | State | $0-HOA homes | FL $0-HOA & $0-CDD | Lowest $0-HOA price | Top towns with $0-HOA new homes |
|---|---|---:|---:|---:|---|
| [Fort Myers & Southwest Florida](https://7realty.com/fort-myers) | FL | 63 | 5 | $269,999 | Cape Coral (33); Labelle (15); Port Charlotte (6); Lake Suzy (5) |
| [Palm Bay](https://7realty.com/palm-bay) | FL | 59 | 29 | $305,655 | Palm Bay (59) |
| [Tampa Bay](https://7realty.com/tampa) | FL | 43 | 28 | $325,000 | St. Petersburg (18); Spring Hill (9); Tampa (8); Weeki Wachee (8) |
| [Port St. Lucie, Jupiter & Fort Pierce](https://7realty.com/port-st-lucie) | FL | 24 | 0 | $279,000 | Port St Lucie (12); Vero Beach (8); Sebastian (3); Okeechobee (1) |
| [Ocala & The Villages](https://7realty.com/ocala) | FL | 20 | 13 | $244,990 | Ocala (15); Dunnellon (5) |
| [Miami Area](https://7realty.com/miami) | FL | 12 | 3 | $680,990 | Miami (5); Homestead (4); Cutler Bay (3) |
| [Daytona & Volusia](https://7realty.com/daytona) | FL | 10 | 0 | $269,440 | Deltona (9); Palm Coast (1) |
| [Lakeland & Polk County](https://7realty.com/lakeland) | FL | 6 | 0 | $274,400 | Sebring (6) |
| [Panama City & 30A](https://7realty.com/panama-city) | FL | 6 | 0 | $246,984 | Chipley (3); Southport (2); Port St. Joe (1) |
| [Pensacola & The Emerald Coast](https://7realty.com/pensacola) | FL | 1 | 0 | $969,900 | Santa Rosa Beach (1) |
| [Fort Lauderdale & Boca Raton](https://7realty.com/fort-lauderdale) | FL | 0 | 0 | — | — |
| [Gainesville](https://7realty.com/gainesville) | FL | 0 | 0 | — | — |
| [Jacksonville & St. Augustine](https://7realty.com/jacksonville) | FL | 0 | 0 | — | — |
| [Orlando](https://7realty.com/orlando) | FL | 0 | 0 | — | — |
| [Sarasota & Bradenton](https://7realty.com/sarasota) | FL | 0 | 0 | — | — |

---

## 4. Top 25 Home Builders by Active Homes for Sale (`data/latest/builders.csv`)

Full directory & head-to-head comparisons: **[All 59 Builders Compared](https://7realty.com/builders)** · **[Head-to-Head Builder Comparisons](https://7realty.com/builders/compare)** (e.g., [D.R. Horton vs. Lennar](https://7realty.com/builders/compare/dr-horton-vs-lennar), [Adams Homes vs. D.R. Horton](https://7realty.com/builders/compare/adams-homes-vs-dr-horton)).

| Builder | Communities | Homes for sale | Metro areas | Published asking-price range |
|---|---:|---:|---:|---|
| [Lennar](https://7realty.com/builders/lennar/homes) | 458 | 1,461 | 24 | $156,989 to $3,363,215 |
| [D.R. Horton](https://7realty.com/builders/dr-horton/homes) | 432 | 2,631 | 28 | $199,990 to $1,649,900 |
| [Pulte](https://7realty.com/builders/pulte/homes) | 175 | 742 | 20 | $248,390 to $2,293,645 |
| [Toll Brothers](https://7realty.com/builders/toll-brothers/homes) | 125 | 386 | 14 | $60,000 to $7,290,000 |
| [Dream Finders Homes](https://7realty.com/builders/dream-finders-homes/homes) | 117 | 546 | 16 | $179,990 to $2,575,000 |
| [Adams Homes](https://7realty.com/builders/adams-homes/homes) | 110 | 786 | 20 | $232,400 to $707,937 |
| [Meritage Homes](https://7realty.com/builders/meritage-homes/homes) | 97 | 545 | 14 | $232,990 to $999,999 |
| [David Weekley Homes](https://7realty.com/builders/david-weekley-homes/homes) | 97 | 329 | 12 | $249,995 to $1,828,268 |
| [Century Communities](https://7realty.com/builders/century-communities/homes) | 95 | 433 | 21 | $180,888 to $1,562,215 |
| [Taylor Morrison](https://7realty.com/builders/taylor-morrison/homes) | 85 | 465 | 14 | $215,000 to $1,533,792 |
| [Ryan Homes](https://7realty.com/builders/ryan-homes/homes) | 71 | 89 | 17 | $224,990 to $729,990 |
| [KB Home](https://7realty.com/builders/kb-home/homes) | 67 | 68 | 9 | $228,495 to $587,190 |
| [Maronda Homes](https://7realty.com/builders/maronda-homes/homes) | 66 | 351 | 12 | $249,900 to $1,299,900 |
| [DRB Homes](https://7realty.com/builders/drb-homes/homes) | 66 | 210 | 11 | $274,990 to $938,243 |
| [Mattamy Homes](https://7realty.com/builders/mattamy-homes/homes) | 48 | 562 | 8 | $233,500 to $1,958,859 |
| [Smith Douglas Homes](https://7realty.com/builders/smith-douglas-homes/homes) | 47 | 178 | 7 | $159,990 to $473,990 |
| [LGI Homes](https://7realty.com/builders/lgi-homes/homes) | 45 | 0 | 14 | $223,900 to $959,900 |
| [M/I Homes](https://7realty.com/builders/m-i-homes/homes) | 44 | 502 | 5 | $249,990 to $2,099,990 |
| [Holiday Builders](https://7realty.com/builders/holiday-builders/homes) | 41 | 629 | 11 | $219,990 to $9,999,999 |
| [Stanley Martin Homes](https://7realty.com/builders/stanley-martin-homes/homes) | 38 | 211 | 11 | $209,900 to $554,990 |
| [Highland Homes](https://7realty.com/builders/highland-homes/homes) | 34 | 178 | 6 | $229,900 to $511,205 |
| [Ashton Woods](https://7realty.com/builders/ashton-woods/homes) | 29 | 79 | 11 | $279,900 to $1,161,990 |
| [Starlight Homes](https://7realty.com/builders/starlight-homes/homes) | 27 | 189 | 12 | $219,900 to $485,790 |
| [K. Hovnanian Homes](https://7realty.com/builders/k-hovnanian-homes/homes) | 23 | 125 | 8 | $244,990 to $1,349,990 |
| [Homes by WestBay](https://7realty.com/builders/homes-by-westbay/homes) | 20 | 61 | 2 | $384,990 to $2,775,000 |

*(All 59 builders are included in [`data/latest/builders.csv`](data/latest/builders.csv).)*

---

## 5. Military Installations (<=35-Mile Commute) & 2026 DoD E-5 BAH (`data/latest/military-bases.csv`)

Full PCS & VA-eligible base guides: **[New Construction Near Florida & Georgia Military Bases](https://7realty.com/military-bases)**

| Military installation | Area | New homes (<=35 mi) | Lowest asking price | Middle asking price | 2026 E-5 w/ dep. BAH |
|---|---|---:|---:|---:|---:|
| [MacDill Air Force Base](https://7realty.com/military-bases/macdill-afb) | Tampa, FL | 1,832 | $202,990 | $443,178 | $2,709/mo |
| [Naval Air Station Jacksonville](https://7realty.com/military-bases/nas-jacksonville) | Jacksonville, FL | 1,055 | $179,990 | $399,990 | $2,181/mo |
| [Naval Station Mayport](https://7realty.com/military-bases/naval-station-mayport) | Jacksonville, FL | 1,079 | $179,990 | $399,900 | $2,181/mo |
| [Eglin Air Force Base](https://7realty.com/military-bases/eglin-afb) | Fort Walton Beach, FL | 403 | $180,888 | $364,221 | $2,433/mo |
| [Naval Air Station Pensacola](https://7realty.com/military-bases/nas-pensacola) | Pensacola, FL | 322 | $227,900 | $339,900 | $1,863/mo |
| [Tyndall Air Force Base](https://7realty.com/military-bases/tyndall-afb) | Panama City, FL | 269 | $197,990 | $332,211 | $2,163/mo |
| [Patrick Space Force Base](https://7realty.com/military-bases/patrick-sfb) | Cocoa Beach & Melbourne, FL | 515 | $247,755 | $374,000 | $2,502/mo |
| [Moody Air Force Base](https://7realty.com/military-bases/moody-afb) | Valdosta, GA | 26 | $239,900 | $301,900 | $1,524/mo |
| [Fort Stewart & Hunter Army Airfield](https://7realty.com/military-bases/fort-stewart) | Hinesville & Savannah, GA | 189 | $229,000 | $364,900 | $2,310/mo |
| [Robins Air Force Base](https://7realty.com/military-bases/robins-afb) | Warner Robins & Macon, GA | 130 | $199,888 | $289,588 | $1,800/mo |
| [Naval Submarine Base Kings Bay](https://7realty.com/military-bases/kings-bay) | St. Marys & Brunswick, GA | 427 | $179,990 | $339,930 | $2,133/mo |
| [Fort Eisenhower](https://7realty.com/military-bases/fort-eisenhower) | Augusta, GA | 119 | $209,900 | $285,930 | $1,890/mo |

---

## 6. HUD FY 2026 3-Bedroom Fair Market Rent vs. New Construction Asking Prices (`data/latest/rent-vs-buy.csv`)

Full report: **[Rent vs. Buying New Construction in Florida & Georgia](https://7realty.com/rent-vs-buy-new-construction)**

| Metro market | HUD FY26 3BR FMR | 12-month rent outlay | New homes for sale | Lowest asking price | Homes under $300K |
|---|---:|---:|---:|---:|---:|
| [Tampa Bay, FL](https://7realty.com/tampa) | $2,527/mo | $30,324/yr | 1,419 | $202,990 | 156 |
| [Sarasota & Bradenton, FL](https://7realty.com/sarasota) | $2,537/mo | $30,444/yr | 1,324 | $245,000 | 111 |
| [Fort Myers & Southwest Florida, FL](https://7realty.com/fort-myers) | $2,560/mo | $30,720/yr | 1,240 | $156,989 | 252 |
| [Jacksonville & St. Augustine, FL](https://7realty.com/jacksonville) | $2,043/mo | $24,516/yr | 1,079 | $179,990 | 187 |
| [Ocala & The Villages, FL](https://7realty.com/ocala) | $1,772/mo | $21,264/yr | 983 | $199,990 | 230 |
| [Orlando, FL](https://7realty.com/orlando) | $2,476/mo | $29,712/yr | 840 | $264,888 | 12 |
| [Atlanta East, GA](https://7realty.com/atlanta-east) | $2,182/mo | $26,184/yr | 747 | $259,990 | 38 |
| [Port St. Lucie, Jupiter & Fort Pierce, FL](https://7realty.com/port-st-lucie) | $2,421/mo | $29,052/yr | 733 | $219,990 | 32 |
| [Lakeland & Polk County, FL](https://7realty.com/lakeland) | $2,023/mo | $24,276/yr | 688 | $209,990 | 179 |
| [Atlanta North, GA](https://7realty.com/atlanta-north) | $2,182/mo | $26,184/yr | 640 | $219,900 | 50 |
| [Daytona & Volusia, FL](https://7realty.com/daytona) | $2,241/mo | $26,892/yr | 606 | $230,888 | 68 |
| [Pensacola & The Emerald Coast, FL](https://7realty.com/pensacola) | $1,952/mo | $23,424/yr | 602 | $180,888 | 127 |
| [Athens & Northeast Georgia, GA](https://7realty.com/athens) | $1,734/mo | $20,808/yr | 371 | $239,888 | 26 |
| [Atlanta South, GA](https://7realty.com/atlanta-south) | $2,182/mo | $26,184/yr | 365 | $199,999 | 63 |
| [Atlanta West, GA](https://7realty.com/atlanta-west) | $2,182/mo | $26,184/yr | 277 | $219,900 | 70 |
| [Savannah & The Coast, GA](https://7realty.com/savannah) | $2,235/mo | $26,820/yr | 275 | $207,388 | 97 |
| [Panama City & 30A, FL](https://7realty.com/panama-city) | $2,169/mo | $26,028/yr | 269 | $197,990 | 100 |
| [West Palm Beach, FL](https://7realty.com/west-palm-beach) | $2,920/mo | $35,040/yr | 193 | $464,000 | 0 |
| [Macon & Warner Robins, GA](https://7realty.com/macon) | $1,567/mo | $18,804/yr | 139 | $199,888 | 95 |
| [Miami Area, FL](https://7realty.com/miami) | $3,127/mo | $37,524/yr | 122 | $332,790 | 0 |
| [Gainesville, FL](https://7realty.com/gainesville) | $1,868/mo | $22,416/yr | 121 | $188,990 | 34 |
| [Augusta, GA](https://7realty.com/augusta) | $1,627/mo | $19,524/yr | 119 | $209,900 | 64 |
| [Brunswick & The Golden Isles, GA](https://7realty.com/brunswick) | $1,550/mo | $18,600/yr | 117 | $235,990 | 25 |
| [Tallahassee, FL](https://7realty.com/tallahassee) | $1,674/mo | $20,088/yr | 80 | $229,900 | 30 |
| [Fort Lauderdale & Boca Raton, FL](https://7realty.com/fort-lauderdale) | $3,216/mo | $38,592/yr | 51 | $522,470 | 0 |
| [Dalton & Northwest Georgia, GA](https://7realty.com/dalton) | $1,461/mo | $17,532/yr | 34 | $229,888 | 26 |
| [Valdosta, GA](https://7realty.com/valdosta) | $1,583/mo | $18,996/yr | 26 | $239,900 | 13 |

---

## Methodology, Citation & Disclosures

- **Source data:** Compiled from published builder inventory feeds across Florida and Georgia by [7Realty](https://7realty.com/), paired with published U.S. Department of Defense 2026 Basic Allowance for Housing (BAH) tables (E-5 with dependents) and U.S. Department of Housing and Urban Development (HUD) FY 2026 3-Bedroom Fair Market Rents.
- **Price statistics:** Asking prices reflect active move-in-ready and under-construction homes with a published dollar price. "Middle asking price" is the 50th-percentile (median) published asking price across active homes for sale in that geography. No mortgage rates, APRs, or monthly loan payment estimates are included in this dataset.
- **About the publisher:** **7Realty LLC** ([7realty.com](https://7realty.com/) · verified client reviews at [7realtyreviews.com](https://7realtyreviews.com/)) is a licensed real estate brokerage in Florida (`CQ1075172`) and Georgia (firm license `83007`) representing buyers of new-construction homes (on new builds, the builder pays the buyer's agent fee, and the builder's published home price is the same with or without an agent). 7Realty LLC is a real estate brokerage, not a mortgage lender or mortgage broker.
- **Government non-endorsement:** 7Realty LLC is not affiliated with, sponsored by, or endorsed by the U.S. Department of Defense, the U.S. Department of Veterans Affairs, HUD, or any military service branch.
- **How to cite:** *7Realty (2026). Florida & Georgia New Construction Housing Dataset (2026-12-15). Retrieved from https://7realty.com/new-construction-prices and https://github.com/7realty/florida-georgia-new-construction-data.*

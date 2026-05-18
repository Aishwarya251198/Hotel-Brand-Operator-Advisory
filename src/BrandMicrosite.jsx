import { useState, Fragment } from "react";

// ══════════════════════════════════════════════════════════════════════
// MICROSITE 2 — HOTEL BRAND & OPERATOR ADVISORY
// Part of Innsight by Harsh
// ══════════════════════════════════════════════════════════════════════

const C = {
  bg:"#FDFBF6", bgS:"#F8F4EC", bgC:"#FFFFFF", bgSg:"#F0F4EE", bgSt:"#EDE5D5",
  forest:"#1A3D26", forestM:"#245934", forestL:"#3A7350", forestP:"#EAF2EB",
  gold:"#8B6914", goldB:"#B8890F", goldL:"#CCA040", goldP:"#FBF0D0",
  ch:"#1A1A18", chM:"#3A3A36", st:"#6A6055", ss:"#B8A080",
  bd:"#E2D8C8", bdL:"#EBE4D8",
  red:"#721A1A", redP:"#F5EAEA",
  amber:"#724A10", amberP:"#F5ECD8",
  green:"#1A5428", greenP:"#E8F5EC",
};

const CONF_BADGE = {
  "Official source":      { bg:"#E8F2EC", c:"#1A5428" },
  "Industry benchmark":   { bg:C.forestP, c:C.forest },
  "Market observation":   { bg:C.goldP,   c:C.gold },
  "Requires direct confirmation": { bg:C.amberP, c:C.amber },
};

const QUICK_MODELS = [
  { name:"Independent Self-Operation", what:"The owner operates the hotel directly, builds their own brand, runs sales, distribution, OTAs and operations in-house.", bestFor:"Strong local market, owner with operating experience, properties where brand value is limited.", ownerControl:"High", cost:"Low", advantages:["Full operational and pricing flexibility","No brand fees, no standards capex","Lower cost structure","Faster decision-making"], watch:["Distribution dependency on OTAs","Need to build own sales pipeline","Slower corporate account access","No loyalty program leverage"], expert:"No" },
  { name:"Independent with Consultant Support", what:"Owner operates the property but engages a hospitality consultant for pre-opening, SOPs, sales, revenue management or recurring advisory.", bestFor:"Owner wants control but lacks specific expertise.", ownerControl:"High", cost:"Low", advantages:["Targeted professional support","No long-term commitments","Faster learning curve","No brand restrictions"], watch:["Quality of consultant matters","No distribution boost from a name","Owner still carries full risk"], expert:"Yes" },
  { name:"Franchise / Brand Standards", what:"Owner licenses a brand name and operating standards but typically employs the staff and runs the hotel themselves. Brand provides systems, reservations and standards.", bestFor:"Brand-conscious markets, mid-market and select-service segments.", ownerControl:"Medium", cost:"Requires confirmation", advantages:["Brand recognition and trust","Central reservations","Loyalty program access","Brand SOPs and training"], watch:["Brand standards may force capex","Mandatory vendor commitments","Fee structure varies — confirm directly","Limited operational flexibility"], expert:"Yes" },
  { name:"Management Contract", what:"Brand or operator runs day-to-day operations, appoints GM and key staff, and operates the hotel against an agreed budget. Owner retains ownership and P&L.", bestFor:"Upscale and luxury properties, owners without operational capability.", ownerControl:"Low–Medium", cost:"Requires confirmation", advantages:["Professional operations","Brand standards delivered by operator","Pre-opening structure","Centralised sales and revenue management"], watch:["Owner loses operational control","Operator decides GM and key staff","Fee structure complex — base + incentive","Exit terms must be carefully negotiated"], expert:"Yes" },
  { name:"Lease Model", what:"Operator takes the hotel on a lease, pays fixed rent (or fixed + variable), and runs the property entirely on their own account.", bestFor:"Owner wants predictable income without operating risk.", ownerControl:"Low", cost:"Requires confirmation", advantages:["Predictable rental income","No operating risk","No staffing complexity"], watch:["Operator quality affects asset value","Long lock-ins reduce flexibility","Property maintenance terms must be defined","Exit and renewal terms critical"], expert:"Yes" },
  { name:"Revenue Share Model", what:"Operator runs the hotel and shares revenue or profit with the owner per a defined formula. Variants include top-line share, GOP share and minimum guarantee + share.", bestFor:"Owner seeks alignment with operator performance.", ownerControl:"Low–Medium", cost:"Requires confirmation", advantages:["Aligned incentives","Operator carries more performance responsibility","Often comes with operator brand"], watch:["Definition of revenue/profit matters","Reimbursable expenses can erode returns","Audit rights must be clear","Hard to compare across operators"], expert:"Yes" },
  { name:"White-label / Third-party Operator", what:"A professional operator runs the hotel under the owner's own brand name. Owner gets operating capability without paying a global brand fee.", bestFor:"Owner wants operations expertise without losing brand identity.", ownerControl:"Medium", cost:"Requires confirmation", advantages:["Professional operations","No global brand standards capex","Flexible positioning","Faster decision-making"], watch:["No brand distribution boost","Operator quality varies widely","Reference checks essential","Performance metrics must be defined"], expert:"Yes" },
  { name:"Soft Brand / Collection Brand", what:"Brand allows the property to retain its own name and individual character while accessing the brand's distribution, loyalty and sales systems. Examples: Marriott Autograph, Hilton Curio, Hyatt Unbound, IHCL SeleQtions.", bestFor:"Boutique, heritage, resort and unique properties.", ownerControl:"Medium–High", cost:"Requires confirmation", advantages:["Retains property identity","Brand distribution and loyalty","Lower standards rigidity than full brand","Strong fit for experiential properties"], watch:["Brand still has standards","Acceptance is selective","Fees and terms vary by brand","Direct brand confirmation required"], expert:"Yes" },
  { name:"Marketing Alliance", what:"Property joins a marketing or sales consortium without giving up operational control. Provides distribution and corporate access.", bestFor:"Independent hotels seeking distribution without brand restrictions.", ownerControl:"High", cost:"Low–Medium", advantages:["Distribution support","No operational interference","No standards capex","Flexible exit"], watch:["No real brand pull","Quality of consortium varies","Effectiveness depends on segment"], expert:"No" },
  { name:"OTA-led Independent Distribution", what:"Owner runs independently and relies on OTAs plus direct website for distribution.", bestFor:"Smaller properties, leisure markets, first-time owners.", ownerControl:"High", cost:"Low (capex); commission-led opex", advantages:["No commitments","Direct learning of demand patterns","Lowest entry barrier"], watch:["OTA commissions reduce margin","No corporate accounts","No loyalty program","Distribution dependence on OTA algorithms"], expert:"No" },
];

const CONTROL_MATRIX = [
  ["Ownership","Owner","Owner","Owner","Owner","Owner","Owner"],
  ["Daily operations","Owner","Owner","Operator","Operator","Operator","Operator"],
  ["Staff hiring","Owner","Owner (brand SOPs)","Operator","Operator","Operator","Operator (within standards)"],
  ["GM appointment","Owner","Owner","Operator (owner consent)","Operator","Operator","Operator (owner consent)"],
  ["Room pricing","Owner","Owner (brand parity)","Operator","Operator","Operator","Operator (within standards)"],
  ["Sales and distribution","Owner","Brand systems","Operator + brand","Operator","Operator","Brand + operator"],
  ["OTA management","Owner","Brand standards","Operator","Operator","Operator","Operator"],
  ["Brand website / loyalty","N/A","Brand","Brand","Operator brand","N/A","Brand"],
  ["F&B operations","Owner","Owner (brand specs)","Operator","Operator","Operator","Operator (flex specs)"],
  ["Banquet and events","Owner","Owner","Operator","Operator","Operator","Operator"],
  ["Procurement","Owner","Mandatory vendors","Operator + brand","Operator","Operator","Operator (flex)"],
  ["SOPs and training","Owner","Brand SOPs","Brand SOPs","Operator SOPs","Operator SOPs","Brand SOPs (flex)"],
  ["Guest experience standards","Owner","Brand standards","Brand standards","Operator","Operator","Brand standards (flex)"],
  ["Budget approval","Owner","Owner","Owner approves operator budget","Operator","Owner approves","Owner approves"],
  ["Profit and loss","Owner","Owner","Owner","Operator","Owner","Owner"],
  ["Maintenance","Owner","Owner","Owner (operator runs)","Defined in lease","Owner","Owner"],
  ["Renovation / capex","Owner","Brand PIP cycle","Owner (brand-led)","Defined","Owner","Brand PIP (flex)"],
  ["Exit flexibility","High","Medium","Low–Medium","Low","Medium","Medium"],
];

const INDIAN_BRANDS = [
  { group:"IHCL", family:"Taj, SeleQtions, Vivanta, Gateway, Ginger, amã Stays & Trails", pos:"Full-spectrum: luxury to economy + experiential collections",
    city:"High", resort:"High", wildlife:"Medium", banquet:"High", garden:"Low",
    distrib:"High", loyalty:"High", stdInt:"High", flex:"Medium", capex:"High",
    bestFit:"Owners with strong site, capex flexibility and demand for credible Indian premium brand presence",
    notIdeal:"Smaller projects below brand minimum threshold; price-led segments without scale",
    ask:["Which brand within IHCL is being proposed and why?","What are the standards capex obligations?","What is the realistic timeline for development approval?","What is the territorial protection clause?"],
    conf:"Official source" },
  { group:"ITC Hotels", family:"ITC Hotels, Mementos, Epiq Collection, Welcomhotel, Storii, Fortune, WelcomHeritage", pos:"Luxury to upper-upscale + premium heritage and boutique collections",
    city:"High", resort:"High", wildlife:"Medium", banquet:"High", garden:"Low",
    distrib:"High", loyalty:"Medium", stdInt:"High", flex:"Medium", capex:"High",
    bestFit:"Premium business hotels, heritage and experiential projects with strong site fundamentals",
    notIdeal:"Budget/economy projects; markets with no upscale demand",
    ask:["Which sub-brand is being proposed?","Standards expectations for Welcomhotel vs Mementos vs Storii?","What is the brand approval process and timeline?","How is local F&B sourcing handled?"],
    conf:"Official source" },
  { group:"The Oberoi Group", family:"Oberoi, Trident", pos:"Luxury and upper-upscale",
    city:"High", resort:"High", wildlife:"Medium", banquet:"High", garden:"Low",
    distrib:"High", loyalty:"High", stdInt:"High", flex:"Low", capex:"High",
    bestFit:"Top-tier locations with luxury demand; properties where brand standards drive significant ADR premium",
    notIdeal:"Midscale, economy, mass-market projects",
    ask:["Is the location a strategic fit for the brand?","What is the standards capex expectation?","How is service excellence operationalised?"],
    conf:"Industry benchmark" },
  { group:"The Leela", family:"The Leela Palaces, Hotels and Resorts", pos:"Luxury",
    city:"High", resort:"High", wildlife:"Low", banquet:"High", garden:"Low",
    distrib:"High", loyalty:"Medium", stdInt:"High", flex:"Low", capex:"High",
    bestFit:"Trophy assets in metro cities and high-end leisure destinations",
    notIdeal:"Most Tier 2/3 markets, midscale and budget",
    ask:["Does the project meet luxury brand thresholds?","What is the brand fee structure?","Capex uplift expectations?"],
    conf:"Industry benchmark" },
  { group:"Lemon Tree Hotels", family:"Aurika, Lemon Tree Premier, Lemon Tree Hotels, Red Fox, Keys", pos:"Upper-upscale to economy",
    city:"High", resort:"Medium", wildlife:"Low", banquet:"Medium", garden:"Low",
    distrib:"High", loyalty:"Medium", stdInt:"Medium", flex:"Medium", capex:"Medium",
    bestFit:"Tier 1 and Tier 2 city hotels, transit and business-led markets",
    notIdeal:"Luxury, true heritage, wildlife resorts",
    ask:["Which sub-brand fits the project segment?","What are management fees vs franchise fees?","What is the technology fee structure?"],
    conf:"Official source" },
  { group:"Sarovar Hotels", family:"Sarovar Premiere, Sarovar Portico, Hometel, Royal Tulip, Golden Tulip, Tulip Inn", pos:"Upscale to midscale (Louvre/Accor partnership)",
    city:"High", resort:"Medium", wildlife:"Low", banquet:"High", garden:"Medium",
    distrib:"Medium", loyalty:"Medium", stdInt:"Medium", flex:"Medium", capex:"Medium",
    bestFit:"Tier 2 city hotels, banquet-led hotels, wedding markets, mid-market resorts",
    notIdeal:"Luxury positioning; wildlife or pure experiential",
    ask:["Which Sarovar brand fits the project?","What is the brand approval process?","How is local wedding market integration handled?"],
    conf:"Official source" },
  { group:"Royal Orchid & Regenta", family:"Royal Orchid, Regenta and sub-brands", pos:"Upscale to midscale",
    city:"Medium", resort:"Medium", wildlife:"Low", banquet:"Medium", garden:"Low",
    distrib:"Medium", loyalty:"Medium", stdInt:"Medium", flex:"Medium", capex:"Medium",
    bestFit:"Tier 2/3 city and resort properties seeking domestic brand support",
    notIdeal:"Luxury, ultra-premium segments",
    ask:["Which sub-brand is being proposed?","Distribution strength in the project's region?","Marketing and reservation fee structure?"],
    conf:"Industry benchmark" },
  { group:"The Park / Zone by The Park", family:"The Park, Zone by The Park", pos:"Lifestyle upscale + midscale lifestyle",
    city:"High", resort:"Medium", wildlife:"Low", banquet:"Medium", garden:"Low",
    distrib:"Medium", loyalty:"Low", stdInt:"Medium", flex:"Medium", capex:"Medium",
    bestFit:"Urban lifestyle properties, design-conscious midscale hotels",
    notIdeal:"Traditional luxury, wildlife, heritage",
    ask:["What is the design and lifestyle positioning expectation?","Brand fees vs revenue contribution?","Pre-opening support?"],
    conf:"Industry benchmark" },
  { group:"CGH Earth & experiential operators", family:"CGH Earth and other experiential / responsible-tourism collections", pos:"Experiential, responsible tourism, eco-luxury",
    city:"Low", resort:"High", wildlife:"High", banquet:"Low", garden:"Low",
    distrib:"Medium", loyalty:"Low", stdInt:"Medium", flex:"High", capex:"Medium",
    bestFit:"Authentic experiential properties, eco-resorts, wildlife and heritage stays",
    notIdeal:"Standard city hotels, banquet-led properties",
    ask:["Does the property fit experiential and responsible-tourism standards?","How is local community integration handled?","Distribution and OTA strength?"],
    conf:"Market observation" },
];

const INTL_BRANDS = [
  { group:"Marriott International", family:"Ritz-Carlton, St. Regis, JW Marriott, W, The Luxury Collection, Marriott, Westin, Sheraton, Le Méridien, Autograph Collection, Tribute Portfolio, Renaissance, Courtyard, Four Points, AC Hotels, Aloft, Moxy, Fairfield", pos:"Luxury to select-service across 30+ brands",
    city:"High", resort:"High", wildlife:"Medium", banquet:"High", boutique:"High",
    distrib:"High", loyalty:"High", stdInt:"High", flex:"Low", capex:"High",
    bestFit:"Owners seeking strongest distribution + Bonvoy loyalty; metro and gateway markets",
    notIdeal:"Smaller projects below brand keys threshold; price-led local segments",
    ask:["Which Marriott brand is being proposed and why?","What are PIP/standards capex expectations?","Territory protection clause?","Bonvoy contribution and cost?"],
    conf:"Official source" },
  { group:"Hilton", family:"Waldorf Astoria, LXR, Conrad, Hilton, Curio Collection, Tapestry Collection, DoubleTree, Hilton Garden Inn, Hampton, Embassy Suites, Tru, Spark, Motto", pos:"Luxury to economy + collection brands",
    city:"High", resort:"High", wildlife:"Medium", banquet:"High", boutique:"High",
    distrib:"High", loyalty:"High", stdInt:"High", flex:"Low", capex:"High",
    bestFit:"Business-oriented cities, gateway markets, Honors loyalty-active corridors",
    notIdeal:"Below-threshold projects, weak corporate demand",
    ask:["Which brand fits the project segment?","Standards capex obligations?","Hilton Honors contribution?","Territorial radius?"],
    conf:"Official source" },
  { group:"Hyatt", family:"Park Hyatt, Grand Hyatt, Hyatt Regency, Hyatt Centric, Alila, Andaz, Thompson, JdV by Hyatt, Unbound Collection, Destination by Hyatt, Miraval, Hyatt Place, Hyatt House", pos:"Luxury, lifestyle, upscale + strong collection brands",
    city:"High", resort:"High", wildlife:"Medium", banquet:"High", boutique:"High",
    distrib:"High", loyalty:"High", stdInt:"High", flex:"Medium", capex:"High",
    bestFit:"Lifestyle and boutique resorts, wellness positioning, upscale city hotels",
    notIdeal:"Pure budget/economy; markets without lifestyle audience",
    ask:["Which Hyatt brand is being proposed?","What are Alila/Andaz/Centric capex expectations?","World of Hyatt contribution?","Brand approval process?"],
    conf:"Official source" },
  { group:"Accor", family:"Raffles, Fairmont, Sofitel, MGallery, Pullman, Swissôtel, Mövenpick, Novotel, Mercure, ibis, ibis Styles, TRIBE, Ennismore brands", pos:"Luxury to economy + strong lifestyle (Ennismore)",
    city:"High", resort:"High", wildlife:"Medium", banquet:"High", boutique:"High",
    distrib:"High", loyalty:"High", stdInt:"High", flex:"Medium", capex:"High",
    bestFit:"International leisure markets, lifestyle cities, European/Asian tourist corridors",
    notIdeal:"Below threshold; markets where Accor distribution is thin",
    ask:["Which Accor brand fits the segment?","ALL loyalty contribution and cost?","Standards capex expectations?","Approval timeline?"],
    conf:"Official source" },
  { group:"IHG Hotels & Resorts", family:"Six Senses, Regent, InterContinental, Vignette Collection, Kimpton, Hotel Indigo, voco, Crowne Plaza, Holiday Inn, Holiday Inn Express, Garner, Staybridge Suites", pos:"Luxury wellness to economy + collection brands",
    city:"High", resort:"High", wildlife:"Medium", banquet:"High", boutique:"High",
    distrib:"High", loyalty:"High", stdInt:"High", flex:"Medium", capex:"High",
    bestFit:"Wellness-led resorts, business cities, boutique (Hotel Indigo/Vignette)",
    notIdeal:"Below-threshold projects; brand-incompatible markets",
    ask:["Which IHG brand is being proposed?","Six Senses sustainability standards?","IHG One Rewards contribution?","PIP cycle expectations?"],
    conf:"Official source" },
  { group:"Radisson Hotel Group", family:"Radisson Collection, Radisson Blu, Radisson, Radisson RED, Radisson Individuals, Park Plaza, Park Inn by Radisson, Country Inn & Suites", pos:"Upper-upscale to midscale + lifestyle and individuals collection",
    city:"High", resort:"Medium", wildlife:"Low", banquet:"Medium", boutique:"Medium",
    distrib:"Medium", loyalty:"Medium", stdInt:"Medium", flex:"Medium", capex:"Medium",
    bestFit:"Tier 1 and Tier 2 Indian cities, business and leisure transit markets",
    notIdeal:"Trophy luxury; pure experiential wildlife",
    ask:["Which Radisson brand is being proposed?","Radisson Rewards contribution?","Standards capex expectations?","India-specific operating support?"],
    conf:"Official source" },
  { group:"Wyndham Hotels & Resorts", family:"Wyndham Grand, Wyndham, Ramada, Howard Johnson, Days Inn, Super 8, La Quinta, Registry Collection, Trademark Collection, TRYP, Microtel", pos:"Upscale to economy + collection brands",
    city:"Medium", resort:"Medium", wildlife:"Low", banquet:"Medium", boutique:"Medium",
    distrib:"Medium", loyalty:"Medium", stdInt:"Low", flex:"Medium", capex:"Low",
    bestFit:"Tier 2/3 markets, highway transit, budget-to-midscale franchise model",
    notIdeal:"Luxury, wildlife, true experiential",
    ask:["Which Wyndham brand fits the project?","Franchise terms and fees?","Wyndham Rewards contribution?","Brand approval criteria?"],
    conf:"Official source" },
  { group:"Minor Hotels / Anantara / NH", family:"Anantara, Avani, NH Collection, NH Hotels, Tivoli, Oaks, Elewana", pos:"Luxury to midscale + experiential resorts",
    city:"Medium", resort:"High", wildlife:"Medium", banquet:"Medium", boutique:"High",
    distrib:"Medium", loyalty:"Low", stdInt:"Medium", flex:"Medium", capex:"Medium",
    bestFit:"Luxury and upscale leisure resorts, experiential destinations",
    notIdeal:"Tier 3 city hotels; pure budget segments",
    ask:["Which Minor brand fits the segment?","India-specific operating model?","Standards capex expectations?","Loyalty program reach in India?"],
    conf:"Industry benchmark" },
  { group:"Best Western Hotels & Resorts", family:"Best Western, Best Western Plus, Best Western Premier, BW Signature Collection, BW Premier Collection, SureStay, WorldHotels Collection", pos:"Midscale to upper-upscale + collection brands",
    city:"Medium", resort:"Medium", wildlife:"Low", banquet:"Medium", boutique:"Medium",
    distrib:"Medium", loyalty:"Medium", stdInt:"Low", flex:"High", capex:"Low",
    bestFit:"Owners wanting brand distribution with operational flexibility; mid-market cities",
    notIdeal:"Trophy luxury; lifestyle-led positioning",
    ask:["Which BWH brand fits the segment?","Membership-style franchise terms?","Best Western Rewards contribution?","Standards capex expectations?"],
    conf:"Official source" },
];

const SOFT_BRANDS = {
  indian: [
    { name:"IHCL SeleQtions", best:"Distinctive hotels with their own identity wanting Taj distribution and trust", consider:"Strong domestic demand; named recognition without full Taj standards rigidity", check:["Acceptance criteria for the collection","Standards expected vs full Taj","Capex uplift expectations","Distribution contribution"], red:["Assuming SeleQtions = lower standards (it isn't)","Skipping site visit by brand team"] },
    { name:"amã Stays & Trails", best:"Bungalows, plantation stays, heritage homes, experiential micro-properties", consider:"Allows boutique scale; uses Taj distribution and curation", check:["Minimum property scale and rooms","Curation criteria","Distribution mechanics","Operating standards"], red:["Forcing a regular hotel into amã positioning","Cost expectations unclear"] },
    { name:"ITC Mementos", best:"Premium experiential and luxury collection hotels with strong sense of place", consider:"Brand allows differentiated identity within ITC quality framework", check:["Acceptance criteria","Capex obligations","Brand operating standards","Distribution share"], red:["Underestimating ITC quality requirements"] },
    { name:"ITC Storii", best:"Boutique hotels in heritage and experiential locations", consider:"Designed for boutique, story-led properties seeking distribution", check:["Property fit with Storii positioning","Brand approval process","Marketing and distribution contribution"], red:["Generic projects won't fit"] },
    { name:"WelcomHeritage", best:"Genuine heritage properties — palaces, forts, havelis, plantations", consider:"Specialised heritage collection with restoration sensibility", check:["Heritage authentication","Restoration standards","Marketing reach"], red:["Modern construction won't qualify as heritage"] },
    { name:"CGH Earth-style experiential", best:"Authentic experiential, responsible tourism, eco, wildlife and heritage", consider:"Strong fit for purpose-driven owners", check:["Sustainability requirements","Operating philosophy alignment","Distribution reach"], red:["Standard hotel operators may not fit this ethos"] },
  ],
  international: [
    { name:"Marriott Autograph Collection", best:"Upscale to luxury independent hotels with strong sense of place", consider:"One of the most established soft brands globally", check:["Acceptance criteria","PIP requirements","Bonvoy contribution","Territory protection"], red:["Generic hotels rarely accepted"] },
    { name:"Marriott Tribute Portfolio", best:"Upscale independent hotels with distinct vibe", consider:"Slightly more accessible than Autograph", check:["Acceptance criteria","Brand standards","Bonvoy access"], red:["Don't assume easier acceptance means easier standards"] },
    { name:"The Luxury Collection", best:"Hotels of true luxury heritage and character", consider:"Marriott's most exclusive soft positioning", check:["Luxury benchmarking","Heritage and character documentation","Service standards"], red:["Pretender luxury won't be accepted"] },
    { name:"Hilton Curio Collection", best:"Upscale to luxury independent hotels seeking Hilton distribution", consider:"Allows distinct identity with Hilton Honors", check:["Acceptance criteria","PIP","Honors contribution","Territorial radius"], red:["Standard upscale generic hotels often don't fit"] },
    { name:"Hilton Tapestry Collection", best:"Upscale independent hotels — more accessible than Curio", consider:"Mid-tier soft brand entry point", check:["Brand standards","Fee structure","Distribution contribution"], red:["Still selective acceptance"] },
    { name:"Hilton LXR", best:"Luxury hotels with significant heritage or unique positioning", consider:"Top of Hilton's soft luxury tier", check:["Luxury benchmarks","Standards expectations","Brand approval timeline"], red:["Acceptance is highly selective"] },
    { name:"Hyatt Unbound Collection", best:"Upper-upscale to luxury independent hotels with character", consider:"Established Hyatt soft brand", check:["Acceptance criteria","World of Hyatt contribution","Standards expectations"], red:["Generic upscale rarely fits"] },
    { name:"JdV by Hyatt", best:"Boutique lifestyle hotels with a strong vibe", consider:"More accessible lifestyle soft brand", check:["Lifestyle positioning fit","Brand standards","Distribution"], red:["Standards still apply even if 'lifestyle'"] },
    { name:"Destination by Hyatt", best:"Resort and experiential properties with strong sense of place", consider:"Hyatt's resort-focused collection", check:["Property authentication","Resort standards","Brand contribution"], red:["Urban hotels typically don't fit"] },
    { name:"Accor MGallery", best:"Boutique hotels with strong storytelling and character", consider:"Well-established European boutique collection", check:["Story authentication","ALL loyalty contribution","Standards"], red:["Story must be genuine"] },
    { name:"IHG Vignette Collection", best:"Upscale to luxury independent hotels", consider:"IHG's growing soft brand", check:["Acceptance criteria","IHG One Rewards","Standards"], red:["Acceptance criteria evolving"] },
    { name:"Radisson Individuals", best:"4-star and above independent hotels seeking Radisson distribution", consider:"More accessible international collection", check:["Standards","Radisson Rewards contribution","Fees"], red:["Don't assume low standards"] },
    { name:"Wyndham Trademark Collection", best:"Midscale to upscale independent hotels", consider:"Accessible Wyndham collection brand", check:["Brand standards","Fee structure","Distribution"], red:["Verify actual distribution boost in your market"] },
    { name:"BW Signature Collection", best:"Upscale independent hotels seeking BW distribution with identity", consider:"Membership-style collection", check:["Brand expectations","Membership terms","Distribution"], red:["Confirm distribution in your specific market"] },
    { name:"WorldHotels Collection", best:"Upscale to luxury independent hotels seeking soft positioning", consider:"Smaller but established collection", check:["Acceptance criteria","Distribution reach","Loyalty integration"], red:["Reach varies — verify in your segment"] },
  ],
};

const COMMERCIAL_CLAUSES = [
  ["Agreement type", "Franchise vs management vs lease vs revenue-share — terms differ fundamentally"],
  ["Term length", "Total years of commitment"],
  ["Lock-in", "Minimum period before exit is permitted"],
  ["Termination rights", "Both parties' rights to exit, with cause and without cause"],
  ["Performance test", "Defined metrics; what happens if operator underperforms"],
  ["Area protection", "Radius within which brand cannot accept another hotel"],
  ["Brand fees", "Royalty / brand licence fee structure"],
  ["Marketing fees", "Brand marketing fund contribution"],
  ["Reservation fees", "Central reservation system charges"],
  ["Loyalty program costs", "Cost of loyalty redemptions and contributions"],
  ["Technology fees", "PMS, distribution, IT, system fees"],
  ["Technical services fee", "Pre-opening technical services charges"],
  ["Pre-opening support cost", "Brand pre-opening team and timeline"],
  ["Base management fee", "Fixed fee paid to operator (management contracts)"],
  ["Incentive management fee", "Variable fee linked to performance"],
  ["Operator reimbursable expenses", "Pass-through expenses billed by operator"],
  ["Mandatory vendor requirements", "Suppliers the brand mandates"],
  ["Brand standard obligations", "Capex, design, F&B, service standards"],
  ["Renovation / PIP obligations", "Periodic property improvement plans"],
  ["Budget approval rights", "Owner's ability to approve operator budgets"],
  ["GM appointment control", "Who selects and removes the GM"],
  ["Bank account and cash control", "Who operates bank accounts and cash flows"],
  ["Reporting rights", "Owner's audit, financial and operational reporting rights"],
  ["Dispute resolution", "Jurisdiction, arbitration mechanism"],
  ["Exit cost", "Termination payments and penalties"],
  ["Transfer / sale restrictions", "Restrictions on selling the asset during the term"],
];

const RED_FLAGS = [
  "Brand selected only because of name recognition — without fit assessment",
  "Owner signs LOI before commercial terms are independently reviewed",
  "No clarity on who actually operates the hotel (brand vs owner vs operator)",
  "Headline fees checked but lifecycle and reimbursable costs ignored",
  "Brand standards increase capex beyond project feasibility",
  "No performance test or operator accountability mechanism",
  "Long lock-in with no realistic exit flexibility",
  "Mandatory vendor requirements that increase ongoing cost without value",
  "Brand does not understand or commit to local market dynamics",
  "Owner assumes brand guarantees occupancy or ADR",
];

const DOCS_BEFORE = [
  "Project concept note (one-pager)",
  "Location note with maps and demand drivers",
  "Land/title summary",
  "Site plan",
  "Proposed room count and key types",
  "Built-up area calculation",
  "Facilities list (F&B, banquet, spa, pool, etc.)",
  "Banquet/lawn capacity details",
  "Restaurant/F&B concept plan",
  "Market demand summary",
  "Competition summary",
  "Viability snapshot (revenue, expenses, EBITDA)",
  "Capex estimate (excluding land)",
  "Project timeline (construction + pre-opening)",
  "Approval status (T&CP, environment, fire)",
  "Subsidy / policy benefit status (if relevant)",
  "Owner background and experience",
  "Funding plan (equity and debt)",
  "Expected operating model preference",
];

// ── COMPONENTS ────────────────────────────────────────────────────────
function CB({ level }) {
  const m = CONF_BADGE[level] || CONF_BADGE["Requires direct confirmation"];
  return <span style={{background:m.bg,color:m.c,fontSize:9.5,fontWeight:700,padding:"2px 8px",borderRadius:2,letterSpacing:.4,textTransform:"uppercase",whiteSpace:"nowrap"}}>{level}</span>;
}

function Pill({ v }) {
  const colors = {
    "High": {bg:C.forestP, c:C.forest},
    "Medium": {bg:C.goldP, c:C.gold},
    "Low": {bg:C.bgSt, c:C.st},
    "Requires confirmation": {bg:C.amberP, c:C.amber},
    "Yes": {bg:C.forestP, c:C.forest},
    "No": {bg:C.bgSt, c:C.st},
    "Strong Fit": {bg:C.forestP, c:C.forest},
    "Possible Fit": {bg:C.goldP, c:C.gold},
    "Needs Expert Review": {bg:C.amberP, c:C.amber},
    "Limited": {bg:C.bgSt, c:C.st},
  };
  const m = colors[v] || {bg:C.bgSt, c:C.st};
  return <span style={{background:m.bg,color:m.c,fontSize:10.5,fontWeight:700,padding:"2px 8px",borderRadius:2,letterSpacing:.3,whiteSpace:"nowrap"}}>{v}</span>;
}

const IS = {width:"100%",padding:"9px 11px",border:`1px solid ${C.ss}`,borderRadius:4,fontSize:13.5,color:C.ch,background:C.bgS,boxSizing:"border-box",appearance:"none",fontFamily:"inherit"};

function Fld({label, children}) {
  return (
    <div style={{marginBottom:11}}>
      <label style={{display:"block",fontSize:10.5,letterSpacing:1.5,textTransform:"uppercase",color:C.st,fontWeight:700,marginBottom:4}}>{label}</label>
      {children}
    </div>
  );
}

function Sl({v, onChange, opts}) {
  return (
    <div style={{position:"relative"}}>
      <select value={v} onChange={e=>onChange(e.target.value)} style={IS}>{opts.map(([val,lbl])=><option key={val} value={val}>{lbl}</option>)}</select>
      <span style={{position:"absolute",right:9,top:"50%",transform:"translateY(-50%)",fontSize:10,color:C.st,pointerEvents:"none"}}>▾</span>
    </div>
  );
}

function Hdg({label, title, sub, center}) {
  return (
    <div style={{marginBottom:32,textAlign:center?"center":"left"}}>
      <div style={{fontSize:10,letterSpacing:3.5,textTransform:"uppercase",color:C.gold,fontWeight:700,marginBottom:10}}>{label}</div>
      <h2 style={{fontSize:"clamp(22px,3.2vw,38px)",fontWeight:600,color:C.forest,fontFamily:"'Cormorant Garamond',serif",lineHeight:1.2,marginBottom:sub?12:0}}>{title}</h2>
      {sub && <p style={{fontSize:15,color:C.st,lineHeight:1.78,maxWidth:center?620:780,margin:center?"0 auto":0}}>{sub}</p>}
    </div>
  );
}

function SecLbl({children}) {
  return <div style={{fontSize:10,letterSpacing:2,textTransform:"uppercase",color:C.gold,fontWeight:700,marginBottom:11}}>{children}</div>;
}

// ══════════════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════════════
export default function BrandMicrosite() {
  const [section, setSection] = useState("overview");
  const [expandedRow, setExpandedRow] = useState(null);

  const [fit, setFit] = useState({
    project:"city", location:"tier2", rooms:"50", quality:"upscale",
    experience:"some", control:"medium", budget:"medium",
    distribution:"high", loyalty:"medium", corporate:"high",
    banquet:"medium", leisure:"low", intl:"low", preopening:"yes",
    operator:"yes", bank:"yes"
  });
  const [fitResult, setFitResult] = useState(null);
  const updFit = (k,v) => setFit(p => ({...p, [k]:v}));

  const computeFit = () => {
    let scores = {
      independent:0, indConsult:0, indianBrand:0, intlBrand:0,
      softBrand:0, whitelabel:0, franchise:0, mgmt:0, lease:0, notReady:0
    };
    const rooms = parseInt(fit.rooms) || 0;
    if (fit.project === "city") { scores.indianBrand += 2; scores.intlBrand += 2; scores.franchise += 2; }
    if (fit.project === "wildlife") { scores.softBrand += 3; scores.whitelabel += 2; scores.independent += 1; }
    if (fit.project === "garden") { scores.independent += 3; scores.indConsult += 2; }
    if (fit.project === "boutique") { scores.softBrand += 4; scores.independent += 1; }
    if (fit.project === "resort") { scores.indianBrand += 2; scores.intlBrand += 2; scores.softBrand += 2; scores.mgmt += 2; }
    if (fit.location === "metro" || fit.location === "tier1") { scores.intlBrand += 2; scores.indianBrand += 2; }
    if (fit.location === "tier2") { scores.indianBrand += 2; scores.franchise += 1; }
    if (fit.location === "tier3") { scores.independent += 2; scores.indConsult += 2; }
    if (fit.location === "wildlife") { scores.softBrand += 3; scores.whitelabel += 1; }
    if (rooms < 30) { scores.independent += 2; scores.indConsult += 2; scores.softBrand += 1; scores.intlBrand -= 2; }
    if (rooms >= 30 && rooms < 80) { scores.indianBrand += 2; scores.franchise += 2; scores.softBrand += 2; }
    if (rooms >= 80) { scores.intlBrand += 3; scores.mgmt += 2; }
    if (rooms < 15) { scores.notReady += 1; scores.intlBrand -= 3; }
    if (fit.quality === "luxury" || fit.quality === "upscale") { scores.intlBrand += 2; scores.indianBrand += 2; scores.mgmt += 2; }
    if (fit.quality === "midscale") { scores.franchise += 2; scores.indianBrand += 1; }
    if (fit.quality === "budget") { scores.independent += 2; scores.franchise += 1; }
    if (fit.experience === "none") { scores.mgmt += 2; scores.indConsult += 2; scores.independent -= 2; }
    if (fit.experience === "some") { scores.indConsult += 2; scores.franchise += 1; }
    if (fit.experience === "extensive") { scores.independent += 3; scores.whitelabel += 1; }
    if (fit.control === "high") { scores.independent += 3; scores.indConsult += 2; scores.mgmt -= 2; scores.lease -= 3; }
    if (fit.control === "medium") { scores.franchise += 2; scores.softBrand += 2; }
    if (fit.control === "low") { scores.mgmt += 3; scores.lease += 2; }
    if (fit.distribution === "high") { scores.intlBrand += 2; scores.indianBrand += 2; scores.softBrand += 1; }
    if (fit.distribution === "low") { scores.independent += 2; }
    if (fit.loyalty === "high") { scores.intlBrand += 2; scores.indianBrand += 1; }
    if (fit.corporate === "high") { scores.intlBrand += 2; scores.indianBrand += 1; scores.franchise += 1; }
    if (fit.banquet === "high") { scores.indianBrand += 2; scores.independent += 1; }
    if (fit.intl === "high") { scores.intlBrand += 3; scores.softBrand += 1; }
    if (fit.operator === "yes") { scores.mgmt += 2; scores.whitelabel += 2; }
    if (fit.bank === "yes") { scores.indianBrand += 1; scores.intlBrand += 1; scores.softBrand += 1; }

    const labels = {
      independent: "Independent operation may be suitable",
      indConsult:  "Independent with consultant support may be suitable",
      indianBrand: "Indian brand tie-up may be suitable",
      intlBrand:   "International brand tie-up may be suitable",
      softBrand:   "Soft brand / collection brand may be suitable",
      whitelabel:  "White-label / third-party operator may be suitable",
      franchise:   "Franchise model may be reviewed",
      mgmt:        "Management contract may be reviewed",
      lease:       "Lease / revenue-share may be reviewed",
      notReady:    "Brand tie-up not recommended yet — improve fundamentals first",
    };
    const ranked = Object.entries(scores).sort((a,b) => b[1] - a[1]).filter(([,v]) => v > 0);
    const top = ranked.slice(0, 4).map(([k,v]) => {
      const fitLevel = v >= 7 ? "Strong Fit" : v >= 4 ? "Possible Fit" : v >= 2 ? "Needs Expert Review" : "Limited";
      return { key:k, label:labels[k], score:v, fitLevel };
    });

    let reasoning = "";
    const t = top[0];
    if (t) {
      if (t.key === "independent" || t.key === "indConsult") {
        reasoning = "Project profile suggests independent operation may suit — owner control is important, market is local-demand-led, and brand fees may not add proportionate value. Consultant support is recommended for pre-opening, SOPs and sales setup.";
      } else if (t.key === "indianBrand") {
        reasoning = "Project may benefit from an Indian brand tie-up given the segment, location and demand pattern. Indian brands typically understand local F&B, wedding/banquet markets and domestic guest preferences. Compare 2–3 Indian brand groups before signing.";
      } else if (t.key === "intlBrand") {
        reasoning = "Project profile suggests an international brand may add value through global distribution, loyalty and corporate accounts. However, brand standards may drive capex up. Validate that incremental revenue justifies brand fees and capex uplift through detailed feasibility.";
      } else if (t.key === "softBrand") {
        reasoning = "Property's distinctive character or experiential positioning suggests a soft brand / collection brand may be ideal. This allows the property to retain identity while accessing brand distribution and loyalty. Acceptance is selective — direct brand discussion required.";
      } else if (t.key === "whitelabel") {
        reasoning = "Owner may benefit from professional operations without paying full brand fees. White-label operators provide systems, sales, revenue management and SOPs while keeping the property's own brand identity.";
      } else if (t.key === "mgmt") {
        reasoning = "Project size, quality positioning or owner's operating profile suggests a management contract may suit. Operator runs the property while owner retains ownership and P&L. Performance test and exit clauses must be carefully negotiated.";
      } else if (t.key === "notReady") {
        reasoning = "Project fundamentals (room count, scale, market demand) suggest brand tie-up should be deferred until viability is strengthened. Expert review recommended.";
      } else {
        reasoning = "Multiple models may suit — expert review recommended to compare commercial terms, operational control and lifecycle cost before commitment.";
      }
    }
    reasoning += " Compare fees, brand standards, revenue contribution, operating control and exit clauses before signing any agreement.";

    setFitResult({ top, reasoning });
    setTimeout(() => document.getElementById("fit-result")?.scrollIntoView({behavior:"smooth", block:"start"}), 80);
  };

  const NAV = [
    {id:"overview", l:"Overview"},
    {id:"models", l:"Operating Models"},
    {id:"control", l:"Who Controls What"},
    {id:"indian", l:"Indian Brands"},
    {id:"intl", l:"International Brands"},
    {id:"soft", l:"Soft Brands"},
    {id:"fit", l:"Brand Fit Score"},
    {id:"clauses", l:"Clauses & Red Flags"},
    {id:"expert", l:"Expert Review"},
  ];

  return (
    <div style={{background:C.bg,minHeight:"100vh",fontFamily:"'Crimson Pro','Crimson Text',Georgia,serif",color:C.ch}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=Crimson+Pro:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:${C.ss};border-radius:3px}
        select{-webkit-appearance:none} .hv:hover{opacity:.84;transition:opacity .15s}
        .fade{animation:fi .38s ease} @keyframes fi{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
        input:focus,select:focus{outline:1.5px solid ${C.forestL};outline-offset:0}
        @media (max-width: 880px) {
          .grid2 { grid-template-columns: 1fr !important; }
          .grid3 { grid-template-columns: 1fr !important; }
          .gridFit { grid-template-columns: 1fr !important; }
          .gridQuick { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* HEADER */}
      <nav style={{background:C.bgC,borderBottom:`1px solid ${C.bd}`,position:"sticky",top:0,zIndex:400,boxShadow:"0 1px 8px rgba(26,61,38,.06)"}}>
        <div style={{maxWidth:1360,margin:"0 auto",padding:"0 24px",display:"flex",alignItems:"center",justifyContent:"space-between",minHeight:60,gap:14,flexWrap:"wrap"}}>
          <div>
            <div style={{fontSize:15,fontWeight:600,color:C.forest,fontFamily:"'Cormorant Garamond',serif",letterSpacing:.5}}>Hotel Brand & Operator Advisory</div>
            <div style={{fontSize:9.5,letterSpacing:2.5,color:C.st,textTransform:"uppercase",marginTop:1}}>Innsight by Harsh · Brand & Tie-up Decision</div>
          </div>
          <div style={{display:"flex",gap:1,flexWrap:"wrap"}}>
            {NAV.map(n=>(
              <button key={n.id} onClick={()=>setSection(n.id)} style={{padding:"6px 11px",background:section===n.id?C.forest:"transparent",color:section===n.id?C.bgC:C.st,border:"none",borderRadius:3,fontSize:12,fontWeight:section===n.id?600:400,cursor:"pointer",fontFamily:"inherit",transition:"all .15s"}}>{n.l}</button>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      {section === "overview" && (
        <div style={{background:`linear-gradient(160deg,${C.bgC} 0%,${C.bgS} 55%,${C.bgSg} 100%)`,borderBottom:`1px solid ${C.bd}`,padding:"56px 28px 48px"}}>
          <div style={{maxWidth:980,margin:"0 auto"}}>
            <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:18}}>
              {["Brand Decision","Operator Tie-up","Soft Brands","Independent Operation"].map(b=>(
                <span key={b} style={{background:C.forestP,color:C.forest,border:`1px solid #A8C8B4`,borderRadius:99,padding:"3px 12px",fontSize:11,fontWeight:500}}>{b}</span>
              ))}
            </div>
            <h1 style={{fontSize:"clamp(24px,4vw,46px)",fontWeight:600,color:C.forest,fontFamily:"'Cormorant Garamond',serif",lineHeight:1.18,marginBottom:14}}>
              Should You Take a Hotel Brand or<br/><span style={{color:C.goldB}}>Operate Independently?</span>
            </h1>
            <p style={{fontSize:16,color:C.chM,lineHeight:1.78,marginBottom:24,maxWidth:720}}>Compare independent operation, Indian brands, international brands, soft brands, franchise, management contract, lease, revenue-share and white-label operator models before signing any hotel tie-up.</p>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              <button className="hv" onClick={()=>setSection("models")} style={{padding:"12px 24px",background:C.forest,color:C.bgC,border:"none",borderRadius:4,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Compare Operating Models →</button>
              <button className="hv" onClick={()=>setSection("fit")} style={{padding:"12px 24px",background:C.bgC,color:C.forest,border:`1.5px solid ${C.forest}`,borderRadius:4,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Run Brand Fit Score →</button>
            </div>
          </div>
        </div>
      )}

      {/* OVERVIEW */}
      {section === "overview" && (
        <div className="fade" style={{maxWidth:1040,margin:"0 auto",padding:"40px 28px"}}>
          <div className="grid2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:24}}>
            {[
              {h:"What this website helps decide", points:["Should I operate independently or take a brand?","Indian brand vs international brand vs soft brand?","Franchise, management contract, lease, revenue-share or white-label?","Which brand type fits my project?","What will the brand control vs the owner?","What commercial clauses must be checked?","What documents to prepare before approaching brands?"]},
              {h:"Why brand / operator decision matters", points:["One of the most important ownership decisions in hospitality","A strong brand can support distribution, trust, loyalty and sales","The wrong tie-up locks the owner into difficult terms for years","Brand fees and standards capex can materially affect EBITDA","Exit and termination clauses determine long-term flexibility","Operating control given up may be hard to reclaim later"]},
              {h:"When a brand may help", points:["Strong corporate or international guest demand","Need for global distribution and loyalty","Owner without prior hospitality operating experience","Upscale or luxury segment where service standards drive ADR","Markets where brand trust improves OTA conversion","Bank or funding partner requires branded asset"]},
              {h:"When a brand may not help", points:["Local-demand-led wedding or event property","Small property below brand minimum key threshold","Markets where unbranded competitors outperform branded ones","Banquet-heavy hotels where local network matters more than brand","Wildlife / experiential resorts where character matters more","Owner has strong local sales and relationships"]},
            ].map((b,i)=>(
              <div key={i} style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,padding:20,borderLeft:`3px solid ${C.forestL}`}}>
                <div style={{fontSize:15,fontWeight:700,color:C.forest,fontFamily:"'Cormorant Garamond',serif",marginBottom:11}}>{b.h}</div>
                {b.points.map((p,j)=>(<div key={j} style={{display:"flex",gap:8,fontSize:13,color:C.chM,marginBottom:6,lineHeight:1.6}}><span style={{color:C.forestL,flexShrink:0,fontWeight:700}}>◇</span>{p}</div>))}
              </div>
            ))}
          </div>

          <div style={{padding:"14px 18px",background:C.goldP,border:`1px solid ${C.goldL}`,borderRadius:5,fontSize:13,color:C.amber,lineHeight:1.7}}>
            <strong>Research and data confidence:</strong> Brand families and positioning are referenced from official brand websites and reports. Commercial terms — fees, capex uplift, minimum keys, lock-ins, performance tests — are not public and vary by project, location and segment. Marked throughout as <em>Requires direct brand confirmation</em>. This advisory does not replace direct brand discussions or legal advisory.
          </div>
        </div>
      )}

      {/* OPERATING MODELS */}
      {section === "models" && (
        <div className="fade" style={{maxWidth:1280,margin:"0 auto",padding:"36px 28px"}}>
          <Hdg label="Operating Model Comparison" title="10 Ways to Operate a Hotel" sub="Each model has its own owner control, cost structure, brand support and risk profile. Start here before comparing brands."/>
          <div className="gridQuick" style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:14}}>
            {QUICK_MODELS.map((m,i) => (
              <div key={i} style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,padding:"18px 20px",borderLeft:`3px solid ${C.forestL}`}}>
                <div style={{fontSize:15.5,fontWeight:700,color:C.forest,fontFamily:"'Cormorant Garamond',serif",marginBottom:5}}>{m.name}</div>
                <div style={{fontSize:13,color:C.chM,lineHeight:1.68,marginBottom:11}}>{m.what}</div>
                <div style={{fontSize:11.5,marginBottom:11}}>
                  <span style={{color:C.st,fontWeight:600}}>Best for: </span><span style={{color:C.chM}}>{m.bestFor}</span>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:11,alignItems:"center"}}>
                  <span style={{fontSize:10.5,color:C.st,fontWeight:600}}>Control:</span><Pill v={m.ownerControl}/>
                  <span style={{fontSize:10.5,color:C.st,fontWeight:600}}>Cost:</span><Pill v={m.cost === "Requires confirmation" ? "Requires confirmation" : m.cost}/>
                  <span style={{fontSize:10.5,color:C.st,fontWeight:600}}>Expert:</span><Pill v={m.expert}/>
                </div>
                <div className="grid2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:10,paddingTop:10,borderTop:`1px solid ${C.bdL}`}}>
                  <div>
                    <div style={{fontSize:10,letterSpacing:1.2,textTransform:"uppercase",color:C.forest,fontWeight:700,marginBottom:4}}>Advantages</div>
                    {m.advantages.map((a,j)=>(<div key={j} style={{fontSize:11.5,color:C.chM,marginBottom:3,display:"flex",gap:5}}><span style={{color:C.forestL,flexShrink:0}}>+</span>{a}</div>))}
                  </div>
                  <div>
                    <div style={{fontSize:10,letterSpacing:1.2,textTransform:"uppercase",color:C.amber,fontWeight:700,marginBottom:4}}>Watch out for</div>
                    {m.watch.map((w,j)=>(<div key={j} style={{fontSize:11.5,color:C.chM,marginBottom:3,display:"flex",gap:5}}><span style={{color:C.amber,flexShrink:0}}>!</span>{w}</div>))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CONTROL MATRIX */}
      {section === "control" && (
        <div className="fade" style={{maxWidth:1340,margin:"0 auto",padding:"36px 24px"}}>
          <Hdg label="Owner vs Operator" title="Who Controls What?" sub="Understand exactly what control the owner gives up and what support is gained under each operating model. Critical reference before signing."/>
          <div style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,overflow:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:12.5,minWidth:1100}}>
              <thead>
                <tr style={{background:C.forest}}>
                  {["Decision Area","Independent","Franchise","Management","Lease","White-label","Soft Brand"].map(h => (
                    <th key={h} style={{padding:"11px 12px",color:C.bgC,textAlign:"left",fontWeight:600,fontSize:11,letterSpacing:.3}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CONTROL_MATRIX.map((row, i) => (
                  <tr key={i} style={{background:i%2===0?C.bgC:C.bgS,borderBottom:`1px solid ${C.bdL}`}}>
                    {row.map((cell, j) => (
                      <td key={j} style={{padding:"9px 12px",color:j===0?C.forest:C.chM,fontWeight:j===0?600:400,fontSize:j===0?12.5:11.5,lineHeight:1.5}}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{marginTop:14,padding:"11px 16px",background:C.bgSt,borderRadius:4,border:`1px solid ${C.bd}`,fontSize:12,color:C.st,lineHeight:1.65,fontStyle:"italic"}}>
            <strong>Note:</strong> Actual control allocation in any specific agreement depends on negotiation, brand standards, segment and owner profile. This matrix is a general framework. Requires direct brand confirmation and expert review.
          </div>
        </div>
      )}

      {/* INDIAN BRANDS */}
      {section === "indian" && (
        <div className="fade" style={{maxWidth:1340,margin:"0 auto",padding:"36px 24px"}}>
          <Hdg label="Indian Brand Comparison" title="Indian Brand Groups — Owner Fit Comparison" sub="Fit-based comparison, not a ranking. Each group has segments where it adds strong value and others where fit is limited. Acceptance criteria and commercial terms require direct brand confirmation."/>
          <div style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,overflow:"auto",marginBottom:14}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:12,minWidth:1400}}>
              <thead>
                <tr style={{background:C.forest}}>
                  {["Group / Brands","Positioning","City","Resort","Wildlife","Banquet","Garden","Distribution","Loyalty","Standards","Flex","Capex","Confidence",""].map((h,i)=>(<th key={i} style={{padding:"10px 11px",color:C.bgC,textAlign:"left",fontWeight:600,fontSize:10.5,letterSpacing:.3}}>{h}</th>))}
                </tr>
              </thead>
              <tbody>
                {INDIAN_BRANDS.map((b,i) => (
                  <Fragment key={b.group}>
                    <tr style={{background:i%2===0?C.bgC:C.bgS,borderBottom:`1px solid ${C.bdL}`}}>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}>
                        <div style={{fontSize:13,fontWeight:700,color:C.forest,fontFamily:"'Cormorant Garamond',serif",marginBottom:3}}>{b.group}</div>
                        <div style={{fontSize:10.5,color:C.st,lineHeight:1.5}}>{b.family}</div>
                      </td>
                      <td style={{padding:"11px 11px",fontSize:11,color:C.chM,verticalAlign:"top"}}>{b.pos}</td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.city}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.resort}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.wildlife}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.banquet}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.garden}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.distrib}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.loyalty}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.stdInt}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.flex}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.capex}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><CB level={b.conf}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}>
                        <button onClick={()=>setExpandedRow(expandedRow==="ind-"+i?null:"ind-"+i)} style={{background:"none",border:`1px solid ${C.bd}`,borderRadius:3,padding:"3px 9px",fontSize:10.5,color:C.forest,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>{expandedRow==="ind-"+i?"−":"+"}</button>
                      </td>
                    </tr>
                    {expandedRow === "ind-"+i && (
                      <tr style={{background:C.bgSt}}>
                        <td colSpan={14} style={{padding:"16px 20px"}}>
                          <div className="grid3" style={{display:"grid",gridTemplateColumns:"1fr 1fr 1.5fr",gap:18}}>
                            <div>
                              <div style={{fontSize:10,letterSpacing:1.5,textTransform:"uppercase",color:C.forest,fontWeight:700,marginBottom:5}}>Best Fit</div>
                              <div style={{fontSize:12.5,color:C.chM,lineHeight:1.65}}>{b.bestFit}</div>
                            </div>
                            <div>
                              <div style={{fontSize:10,letterSpacing:1.5,textTransform:"uppercase",color:C.red,fontWeight:700,marginBottom:5}}>Not Ideal When</div>
                              <div style={{fontSize:12.5,color:C.chM,lineHeight:1.65}}>{b.notIdeal}</div>
                            </div>
                            <div>
                              <div style={{fontSize:10,letterSpacing:1.5,textTransform:"uppercase",color:C.gold,fontWeight:700,marginBottom:5}}>Questions Owner Should Ask</div>
                              {b.ask.map((q,k)=>(<div key={k} style={{fontSize:12,color:C.chM,marginBottom:3,display:"flex",gap:6,lineHeight:1.55}}><span style={{color:C.gold,flexShrink:0}}>◇</span>{q}</div>))}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{padding:"11px 16px",background:C.bgSt,borderRadius:4,border:`1px solid ${C.bd}`,fontSize:12,color:C.st,lineHeight:1.65,fontStyle:"italic"}}>
            <strong>Note:</strong> Distribution and loyalty strength are observational benchmarks. Brand standards intensity, owner flexibility and capex intensity are general market observations — vary by sub-brand, market and project. Direct brand confirmation and expert review required.
          </div>
        </div>
      )}

      {/* INTL BRANDS */}
      {section === "intl" && (
        <div className="fade" style={{maxWidth:1340,margin:"0 auto",padding:"36px 24px"}}>
          <Hdg label="International Brand Comparison" title="International Brand Groups — Owner Fit Comparison" sub="Each group brings extensive distribution, loyalty and brand standards — but also significant standards capex, fee structures and operating obligations. Direct brand confirmation required for all commercial terms."/>
          <div style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,overflow:"auto",marginBottom:14}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:12,minWidth:1400}}>
              <thead>
                <tr style={{background:C.forest}}>
                  {["Group / Brands","Positioning","City","Resort","Wildlife","Banquet","Boutique","Distribution","Loyalty","Standards","Flex","Capex","Confidence",""].map((h,i)=>(<th key={i} style={{padding:"10px 11px",color:C.bgC,textAlign:"left",fontWeight:600,fontSize:10.5,letterSpacing:.3}}>{h}</th>))}
                </tr>
              </thead>
              <tbody>
                {INTL_BRANDS.map((b,i) => (
                  <Fragment key={b.group}>
                    <tr style={{background:i%2===0?C.bgC:C.bgS,borderBottom:`1px solid ${C.bdL}`}}>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}>
                        <div style={{fontSize:13,fontWeight:700,color:C.forest,fontFamily:"'Cormorant Garamond',serif",marginBottom:3}}>{b.group}</div>
                        <div style={{fontSize:10,color:C.st,lineHeight:1.45}}>{b.family}</div>
                      </td>
                      <td style={{padding:"11px 11px",fontSize:11,color:C.chM,verticalAlign:"top"}}>{b.pos}</td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.city}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.resort}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.wildlife}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.banquet}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.boutique}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.distrib}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.loyalty}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.stdInt}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.flex}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><Pill v={b.capex}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}><CB level={b.conf}/></td>
                      <td style={{padding:"11px 11px",verticalAlign:"top"}}>
                        <button onClick={()=>setExpandedRow(expandedRow==="intl-"+i?null:"intl-"+i)} style={{background:"none",border:`1px solid ${C.bd}`,borderRadius:3,padding:"3px 9px",fontSize:10.5,color:C.forest,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>{expandedRow==="intl-"+i?"−":"+"}</button>
                      </td>
                    </tr>
                    {expandedRow === "intl-"+i && (
                      <tr style={{background:C.bgSt}}>
                        <td colSpan={14} style={{padding:"16px 20px"}}>
                          <div className="grid3" style={{display:"grid",gridTemplateColumns:"1fr 1fr 1.5fr",gap:18}}>
                            <div>
                              <div style={{fontSize:10,letterSpacing:1.5,textTransform:"uppercase",color:C.forest,fontWeight:700,marginBottom:5}}>Best Fit</div>
                              <div style={{fontSize:12.5,color:C.chM,lineHeight:1.65}}>{b.bestFit}</div>
                            </div>
                            <div>
                              <div style={{fontSize:10,letterSpacing:1.5,textTransform:"uppercase",color:C.red,fontWeight:700,marginBottom:5}}>Not Ideal When</div>
                              <div style={{fontSize:12.5,color:C.chM,lineHeight:1.65}}>{b.notIdeal}</div>
                            </div>
                            <div>
                              <div style={{fontSize:10,letterSpacing:1.5,textTransform:"uppercase",color:C.gold,fontWeight:700,marginBottom:5}}>Questions Owner Should Ask</div>
                              {b.ask.map((q,k)=>(<div key={k} style={{fontSize:12,color:C.chM,marginBottom:3,display:"flex",gap:6,lineHeight:1.55}}><span style={{color:C.gold,flexShrink:0}}>◇</span>{q}</div>))}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{padding:"11px 16px",background:C.bgSt,borderRadius:4,border:`1px solid ${C.bd}`,fontSize:12,color:C.st,lineHeight:1.65,fontStyle:"italic"}}>
            <strong>Note:</strong> Brand families are sourced from official brand websites. Distribution, loyalty, standards intensity and capex intensity are market observations — actual experience varies by sub-brand, location and project profile. Direct brand confirmation and expert review required.
          </div>
        </div>
      )}

      {/* SOFT BRANDS */}
      {section === "soft" && (
        <div className="fade" style={{maxWidth:1200,margin:"0 auto",padding:"36px 28px"}}>
          <Hdg label="Soft Brand Explainer" title="Soft Brands & Collection Brands — When They Make Sense" sub="Soft brands and collection brands usually allow a hotel to keep more of its individual identity while accessing brand distribution, loyalty, standards and sales systems. They can be useful for boutique, heritage, experiential, resort and unique city properties — but commercial terms and standards vary by brand."/>

          <div className="grid2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:26}}>
            {[
              {h:"What soft brands are", d:"Brand collections that allow each hotel to retain its own name and individual identity while accessing the parent brand's distribution, loyalty, sales and standards systems. Examples include Marriott Autograph Collection, Hilton Curio, Hyatt Unbound and IHCL SeleQtions."},
              {h:"When they make sense", d:"For hotels with distinctive character, heritage, boutique scale or experiential positioning that would lose identity under a rigid full-brand template — but still benefit from the parent brand's distribution and loyalty program."},
              {h:"Why they suit unique properties", d:"Boutique, heritage, wildlife, wellness and experiential properties have brand value that is property-specific. A soft brand preserves this while solving distribution and loyalty gaps."},
              {h:"What owners must check", d:"Acceptance criteria are selective — not assumed. Standards still apply — not as rigid as full brand. Capex uplift expectations. Loyalty contribution and cost. Territory protection."},
            ].map((x,i)=>(
              <div key={i} style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:6,padding:"15px 18px",borderLeft:`3px solid ${C.forestL}`}}>
                <div style={{fontSize:14.5,fontWeight:700,color:C.forest,fontFamily:"'Cormorant Garamond',serif",marginBottom:6}}>{x.h}</div>
                <div style={{fontSize:13,color:C.chM,lineHeight:1.72}}>{x.d}</div>
              </div>
            ))}
          </div>

          <div style={{fontSize:11,letterSpacing:2,textTransform:"uppercase",color:C.gold,fontWeight:700,marginBottom:11}}>Indian / India-focused Soft & Collection Brands</div>
          <div className="grid2" style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12,marginBottom:26}}>
            {SOFT_BRANDS.indian.map((s,i) => (
              <div key={i} style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,padding:"15px 18px",borderLeft:`3px solid ${C.forestL}`}}>
                <div style={{fontSize:14.5,fontWeight:700,color:C.forest,fontFamily:"'Cormorant Garamond',serif",marginBottom:6}}>{s.name}</div>
                <div style={{fontSize:12,color:C.st,marginBottom:5}}><strong>Best for: </strong><span style={{color:C.chM}}>{s.best}</span></div>
                <div style={{fontSize:12,color:C.st,marginBottom:8}}><strong>Why consider: </strong><span style={{color:C.chM}}>{s.consider}</span></div>
                <div style={{paddingTop:8,borderTop:`1px solid ${C.bdL}`}}>
                  <div style={{fontSize:10,letterSpacing:1.2,textTransform:"uppercase",color:C.forest,fontWeight:700,marginBottom:3}}>What to check</div>
                  {s.check.map((c,j)=>(<div key={j} style={{fontSize:11.5,color:C.chM,marginBottom:2,display:"flex",gap:5}}><span style={{color:C.forestL,flexShrink:0}}>◇</span>{c}</div>))}
                  <div style={{fontSize:10,letterSpacing:1.2,textTransform:"uppercase",color:C.red,fontWeight:700,marginBottom:3,marginTop:6}}>Red flags</div>
                  {s.red.map((r,j)=>(<div key={j} style={{fontSize:11.5,color:C.chM,marginBottom:2,display:"flex",gap:5}}><span style={{color:C.red,flexShrink:0}}>!</span>{r}</div>))}
                </div>
              </div>
            ))}
          </div>

          <div style={{fontSize:11,letterSpacing:2,textTransform:"uppercase",color:C.gold,fontWeight:700,marginBottom:11}}>International Soft & Collection Brands</div>
          <div className="grid2" style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12,marginBottom:20}}>
            {SOFT_BRANDS.international.map((s,i) => (
              <div key={i} style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,padding:"15px 18px",borderLeft:`3px solid ${C.goldL}`}}>
                <div style={{fontSize:14.5,fontWeight:700,color:C.forest,fontFamily:"'Cormorant Garamond',serif",marginBottom:6}}>{s.name}</div>
                <div style={{fontSize:12,color:C.st,marginBottom:5}}><strong>Best for: </strong><span style={{color:C.chM}}>{s.best}</span></div>
                <div style={{fontSize:12,color:C.st,marginBottom:8}}><strong>Why consider: </strong><span style={{color:C.chM}}>{s.consider}</span></div>
                <div style={{paddingTop:8,borderTop:`1px solid ${C.bdL}`}}>
                  <div style={{fontSize:10,letterSpacing:1.2,textTransform:"uppercase",color:C.forest,fontWeight:700,marginBottom:3}}>What to check</div>
                  {s.check.map((c,j)=>(<div key={j} style={{fontSize:11.5,color:C.chM,marginBottom:2,display:"flex",gap:5}}><span style={{color:C.forestL,flexShrink:0}}>◇</span>{c}</div>))}
                  <div style={{fontSize:10,letterSpacing:1.2,textTransform:"uppercase",color:C.red,fontWeight:700,marginBottom:3,marginTop:6}}>Red flags</div>
                  {s.red.map((r,j)=>(<div key={j} style={{fontSize:11.5,color:C.chM,marginBottom:2,display:"flex",gap:5}}><span style={{color:C.red,flexShrink:0}}>!</span>{r}</div>))}
                </div>
              </div>
            ))}
          </div>

          <div style={{padding:"12px 16px",background:C.amberP,border:`1px solid ${C.goldL}`,borderRadius:5,fontSize:13,color:C.amber,lineHeight:1.7}}>
            <strong>Acceptance is not assumed.</strong> Each soft brand and collection brand has its own acceptance criteria, capex expectations and commercial terms. Direct brand confirmation required.
          </div>
        </div>
      )}

      {/* BRAND FIT SCORE */}
      {section === "fit" && (
        <div className="fade" style={{maxWidth:1240,margin:"0 auto",padding:"36px 28px"}}>
          <Hdg label="Personalised Recommendation" title="Brand Fit Score" sub="Answer a few questions about your project, owner profile and priorities. Get a recommendation on which operating models may suit — and which need expert review before signing."/>

          <div className="gridFit" style={{display:"grid",gridTemplateColumns:"460px 1fr",gap:26,alignItems:"start"}}>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,padding:18}}>
                <SecLbl>Project & Location</SecLbl>
                <Fld label="Project Type">
                  <Sl v={fit.project} onChange={v=>updFit("project",v)} opts={[
                    ["city","City / Business Hotel"],["resort","Resort / Destination"],["wildlife","Wildlife / Nature Resort"],
                    ["boutique","Boutique / Heritage / Experiential"],["garden","Marriage Garden / Banquet-led"]
                  ]}/>
                </Fld>
                <Fld label="Location">
                  <Sl v={fit.location} onChange={v=>updFit("location",v)} opts={[
                    ["metro","Metro / Tier 1"],["tier1","Tier 1 City"],["tier2","Tier 2 City"],
                    ["tier3","Tier 3 / Town"],["wildlife","Wildlife / Remote"],["pilgrimage","Pilgrimage"],["airport","Airport corridor"]
                  ]}/>
                </Fld>
                <div className="grid2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
                  <Fld label="Rooms"><input type="number" placeholder="e.g. 50" value={fit.rooms} onChange={e=>updFit("rooms",e.target.value)} style={IS}/></Fld>
                  <Fld label="Quality Level">
                    <Sl v={fit.quality} onChange={v=>updFit("quality",v)} opts={[
                      ["budget","Budget"],["midscale","Midscale"],["upscale","Upscale"],["luxury","Luxury"]
                    ]}/>
                  </Fld>
                </div>
              </div>

              <div style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,padding:18}}>
                <SecLbl>Owner Profile</SecLbl>
                <Fld label="Owner Hospitality Experience">
                  <Sl v={fit.experience} onChange={v=>updFit("experience",v)} opts={[
                    ["none","No prior experience"],["some","Some / family business"],["extensive","Extensive / operator"]
                  ]}/>
                </Fld>
                <Fld label="Owner Wants Operational Control">
                  <Sl v={fit.control} onChange={v=>updFit("control",v)} opts={[
                    ["high","High — wants full control"],["medium","Medium — willing to share"],["low","Low — prefers operator runs it"]
                  ]}/>
                </Fld>
                <Fld label="Budget Flexibility for Brand Standards">
                  <Sl v={fit.budget} onChange={v=>updFit("budget",v)} opts={[
                    ["high","High — can absorb brand capex"],["medium","Medium — moderate flexibility"],["low","Low — tight budget"]
                  ]}/>
                </Fld>
              </div>

              <div style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,padding:18}}>
                <SecLbl>Brand Value Needs</SecLbl>
                <div className="grid2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
                  <Fld label="Distribution Need"><Sl v={fit.distribution} onChange={v=>updFit("distribution",v)} opts={[["high","High"],["medium","Medium"],["low","Low"]]}/></Fld>
                  <Fld label="Loyalty Program Need"><Sl v={fit.loyalty} onChange={v=>updFit("loyalty",v)} opts={[["high","High"],["medium","Medium"],["low","Low"]]}/></Fld>
                  <Fld label="Corporate Demand Importance"><Sl v={fit.corporate} onChange={v=>updFit("corporate",v)} opts={[["high","High"],["medium","Medium"],["low","Low"]]}/></Fld>
                  <Fld label="Banquet / Wedding Importance"><Sl v={fit.banquet} onChange={v=>updFit("banquet",v)} opts={[["high","High"],["medium","Medium"],["low","Low"]]}/></Fld>
                  <Fld label="Leisure / Wildlife Experience"><Sl v={fit.leisure} onChange={v=>updFit("leisure",v)} opts={[["high","High"],["medium","Medium"],["low","Low"]]}/></Fld>
                  <Fld label="International Guest Importance"><Sl v={fit.intl} onChange={v=>updFit("intl",v)} opts={[["high","High"],["medium","Medium"],["low","Low"]]}/></Fld>
                </div>
              </div>

              <div style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,padding:18}}>
                <SecLbl>Support & Confidence</SecLbl>
                <Fld label="Need Pre-opening Support"><Sl v={fit.preopening} onChange={v=>updFit("preopening",v)} opts={[["yes","Yes"],["no","No / minimal"]]}/></Fld>
                <Fld label="Need Operator Support"><Sl v={fit.operator} onChange={v=>updFit("operator",v)} opts={[["yes","Yes"],["no","No"]]}/></Fld>
                <Fld label="Bank / Debt Comfort from Brand"><Sl v={fit.bank} onChange={v=>updFit("bank",v)} opts={[["yes","Yes — needed for funding"],["no","No — funding secured independently"]]}/></Fld>
              </div>

              <button onClick={computeFit} className="hv" style={{padding:"14px 0",background:C.forest,color:C.bgC,border:"none",borderRadius:5,fontSize:15,fontWeight:600,cursor:"pointer",fontFamily:"inherit",textAlign:"center",letterSpacing:.4}}>Calculate Brand Fit Score →</button>
            </div>

            <div id="fit-result">
              {!fitResult && (
                <div style={{background:C.bgS,border:`1px dashed ${C.ss}`,borderRadius:8,padding:"52px 30px",textAlign:"center"}}>
                  <div style={{fontSize:42,marginBottom:14,opacity:.18}}>◇</div>
                  <div style={{fontSize:18,fontWeight:600,color:C.st,fontFamily:"'Cormorant Garamond',serif",marginBottom:9}}>Your Brand Fit Score</div>
                  <div style={{fontSize:14,color:C.st,lineHeight:1.78,maxWidth:360,margin:"0 auto"}}>Complete the project profile and click Calculate to see which operating models may suit, with reasoning and next steps.</div>
                </div>
              )}
              {fitResult && (
                <div className="fade">
                  <div style={{background:C.bgC,border:`2px solid ${C.forestL}`,borderRadius:8,padding:22,marginBottom:14}}>
                    <div style={{fontSize:10,letterSpacing:2.5,textTransform:"uppercase",color:C.gold,fontWeight:700,marginBottom:8}}>Top Recommendation</div>
                    <div style={{fontSize:20,fontWeight:700,color:C.forest,fontFamily:"'Cormorant Garamond',serif",marginBottom:6}}>{fitResult.top[0]?.label}</div>
                    <div style={{display:"inline-block",marginBottom:11}}><Pill v={fitResult.top[0]?.fitLevel}/></div>
                    <div style={{fontSize:13.5,color:C.chM,lineHeight:1.78}}>{fitResult.reasoning}</div>
                  </div>

                  <div style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,padding:18,marginBottom:14}}>
                    <SecLbl>Other Models to Consider</SecLbl>
                    {fitResult.top.slice(1).map((t,i) => (
                      <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 0",borderBottom:i<fitResult.top.length-2?`1px solid ${C.bdL}`:"none"}}>
                        <div style={{fontSize:13.5,color:C.chM,fontWeight:500}}>{t.label}</div>
                        <Pill v={t.fitLevel}/>
                      </div>
                    ))}
                  </div>

                  <div style={{background:C.goldP,border:`1px solid ${C.goldL}`,borderRadius:6,padding:"14px 18px"}}>
                    <div style={{fontSize:11,letterSpacing:2,textTransform:"uppercase",color:C.amber,fontWeight:700,marginBottom:7}}>Next Steps</div>
                    <div style={{fontSize:13,color:C.chM,lineHeight:1.78}}>
                      Before signing any brand or operator agreement: (1) Validate project viability — go back to the main Innsight platform; (2) Prepare the documents listed in this advisory; (3) Approach 2–3 brand options across categories; (4) Compare commercial terms with expert and legal review; (5) Cross-check brand fee impact on EBITDA.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CLAUSES & RED FLAGS */}
      {section === "clauses" && (
        <div className="fade" style={{maxWidth:1100,margin:"0 auto",padding:"36px 28px"}}>
          <Hdg label="Commercial Review" title="Commercial Clauses & Red Flags" sub="A standard checklist of clauses to review in any brand or operator agreement, the red flags to avoid, and the documents to prepare before approaching brands."/>

          <div style={{fontSize:11,letterSpacing:2,textTransform:"uppercase",color:C.gold,fontWeight:700,marginBottom:11}}>Commercial Clauses to Check Before Signing</div>
          <div style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,overflow:"hidden",marginBottom:26}}>
            {COMMERCIAL_CLAUSES.map(([k,v],i)=>(
              <div key={i} style={{display:"grid",gridTemplateColumns:"260px 1fr",borderBottom:i<COMMERCIAL_CLAUSES.length-1?`1px solid ${C.bdL}`:"none",background:i%2===0?C.bgC:C.bgS}}>
                <div style={{padding:"11px 16px",fontSize:13,fontWeight:600,color:C.forest,borderRight:`1px solid ${C.bdL}`}}>{k}</div>
                <div style={{padding:"11px 16px",fontSize:12.5,color:C.chM,lineHeight:1.6}}>{v}</div>
              </div>
            ))}
          </div>

          <div style={{fontSize:11,letterSpacing:2,textTransform:"uppercase",color:C.gold,fontWeight:700,marginBottom:11}}>Red Flags — Mistakes to Avoid in Brand Selection</div>
          <div style={{display:"flex",flexDirection:"column",gap:9,marginBottom:26}}>
            {RED_FLAGS.map((f,i)=>(
              <div key={i} style={{display:"flex",gap:11,padding:"12px 16px",background:C.redP,border:`1px solid #D09090`,borderRadius:5,borderLeft:`4px solid ${C.red}`}}>
                <span style={{color:C.red,fontSize:15,flexShrink:0,marginTop:1,fontWeight:700}}>⚠</span>
                <span style={{fontSize:13.5,color:C.chM,lineHeight:1.7}}>{f}</span>
              </div>
            ))}
          </div>

          <div style={{fontSize:11,letterSpacing:2,textTransform:"uppercase",color:C.gold,fontWeight:700,marginBottom:11}}>Documents to Prepare Before Approaching Brands</div>
          <div style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,padding:"20px 24px",marginBottom:18}}>
            <div className="grid2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {DOCS_BEFORE.map((d,i)=>(
                <div key={i} style={{display:"flex",gap:10,padding:"8px 0",borderBottom:i<DOCS_BEFORE.length-2?`1px solid ${C.bdL}`:"none"}}>
                  <span style={{width:22,height:22,borderRadius:"50%",background:C.forestP,color:C.forest,fontSize:11,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{i+1}</span>
                  <div style={{fontSize:13,color:C.chM,lineHeight:1.55}}>{d}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{padding:"14px 18px",background:C.forestP,border:`1px solid #A8C8B4`,borderRadius:6}}>
            <div style={{fontSize:11,letterSpacing:2,textTransform:"uppercase",color:C.forest,fontWeight:700,marginBottom:7}}>Owner Principle</div>
            <div style={{fontSize:14,color:C.chM,lineHeight:1.78}}>A brand can support performance, but it cannot fix weak location, wrong project size, poor design, high capex, weak demand or poor operations. Validate project fundamentals first. Then choose the right brand or operator for those fundamentals.</div>
          </div>
        </div>
      )}

      {/* EXPERT REVIEW */}
      {section === "expert" && (
        <div className="fade" style={{maxWidth:780,margin:"0 auto",padding:"56px 28px",textAlign:"center"}}>
          <Hdg label="Expert Review" title="Review My Brand / Operator Tie-up" sub="Before signing any LOI, term sheet, franchise agreement, management contract, lease or revenue-share agreement, review the operating model, fees, control rights, brand standards, exit clauses and long-term owner impact." center/>

          <div className="grid3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:13,marginBottom:28,textAlign:"left"}}>
            {[
              ["Brand Fit Validation","Confirm whether brand tie-up adds value vs cost for your specific project profile."],
              ["Commercial Terms Review","Cross-check brand fees, capex, lock-in, performance test and exit terms."],
              ["Negotiation Support","Get expert support during LOI, term sheet and final agreement negotiations."],
            ].map(([t,d])=>(
              <div key={t} style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:7,padding:"18px 16px"}}>
                <div style={{fontSize:14,fontWeight:700,color:C.forest,fontFamily:"'Cormorant Garamond',serif",marginBottom:6}}>{t}</div>
                <div style={{fontSize:12.5,color:C.st,lineHeight:1.6}}>{d}</div>
              </div>
            ))}
          </div>

          <div style={{background:C.bgC,border:`1px solid ${C.bd}`,borderRadius:8,padding:30}}>
            <div style={{fontSize:11,letterSpacing:2.5,textTransform:"uppercase",color:C.gold,fontWeight:700,marginBottom:11}}>Get in Touch</div>
            <h3 style={{fontSize:24,fontWeight:600,color:C.forest,fontFamily:"'Cormorant Garamond',serif",marginBottom:6}}>CA Harsh Kabra</h3>
            <div style={{fontSize:13.5,color:C.chM,lineHeight:1.7,marginBottom:18}}>Chartered Accountant · AIR 45 · Hospitality Operator · Brand & Tie-up Advisory</div>
            <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
              {[["Instagram","https://instagram.com/innsightbyharsh"],["LinkedIn","https://www.linkedin.com/in/caharshkabra/"],["Pandav Hotels","https://pandavhotels.com"]].map(([l,u])=>(
                <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="hv" style={{padding:"10px 20px",background:C.forest,color:C.bgC,border:"none",borderRadius:4,fontSize:13,fontWeight:600,textDecoration:"none"}}>{l} ↗</a>
              ))}
            </div>
            <div style={{marginTop:18,padding:"10px 14px",background:C.bgSt,borderRadius:4,fontSize:12,color:C.st,fontStyle:"italic"}}>
              All consultations are for advisory and planning discussion. Brand acceptance, commercial terms and operating outcomes depend on direct brand discussions, project specifics and legal advisory.
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer style={{background:C.forest,padding:"32px 28px",marginTop:30}}>
        <div style={{maxWidth:1360,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:24}}>
          <div style={{maxWidth:380}}>
            <div style={{fontSize:15,fontWeight:600,color:C.bgC,fontFamily:"'Cormorant Garamond',serif",marginBottom:4}}>Hotel Brand & Operator Advisory</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,.5)",marginBottom:10}}>Innsight by Harsh · Brand & Tie-up Decision</div>
            <div style={{fontSize:11.5,color:"rgba(255,255,255,.4)",lineHeight:1.65}}>Indicative advisory platform. Brand families and positioning from official brand websites. Commercial terms vary by project — direct brand confirmation and expert review required before any agreement.</div>
          </div>
          <div>
            <div style={{fontSize:10,letterSpacing:2.5,color:"rgba(255,255,255,.4)",textTransform:"uppercase",marginBottom:10}}>Navigation</div>
            {NAV.map(n=><div key={n.id} style={{marginBottom:5}}><button onClick={()=>setSection(n.id)} style={{background:"none",border:"none",color:"rgba(255,255,255,.55)",fontSize:13,cursor:"pointer",fontFamily:"inherit",padding:0,textAlign:"left"}}>{n.l}</button></div>)}
          </div>
          <div>
            <div style={{fontSize:10,letterSpacing:2.5,color:"rgba(255,255,255,.4)",textTransform:"uppercase",marginBottom:10}}>Innsight Network</div>
            {[["← Main Innsight Platform","#"],["Subsidy & Policy Advisory","#"],["Project Viability","#"],["Project Planning","#"],["Insights","#"]].map(([l,u])=>(
              <div key={l} style={{marginBottom:5}}><a href={u} style={{color:"rgba(255,255,255,.55)",fontSize:13,textDecoration:"none"}}>{l}</a></div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

(function () {
  "use strict";

  var SOURCES = {
    home: { title: "Defense Travel Management Office", href: "https://www.travel.dod.mil/" },
    jtr: { title: "Joint Travel Regulations (JTR)", href: "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations" },
    rates: { title: "DTMO Per Diem Rate Lookup", href: "https://www.travel.dod.mil/Travel-Transportation-Rates/Per-Diem/Per-Diem-Rate-Lookup/" },
    perDiem: { title: "DTMO Per Diem", href: "https://www.travel.dod.mil/Travel-Transportation-Rates/Per-Diem/" },
    meals: { title: "DTMO Meal Rates", href: "https://www.travel.dod.mil/Travel-Transportation-Rates/Meal-Rates/" },
    dodLodging: { title: "DTMO DoD Lodging", href: "https://www.travel.dod.mil/Programs/Lodging/DoD-Lodging/" },
    commercial: { title: "DTMO Other Commercial Lodging", href: "https://www.travel.dod.mil/Programs/Lodging/Other-Commercial-Lodging/" },
    aea: { title: "DTMO Actual Expense Allowance", href: "https://www.travel.dod.mil/Support/ALL-FAQs/Article/2892592/actual-expense-allowance/" },
    conference: { title: "DTMO Conference Lodging Allowance", href: "https://www.travel.dod.mil/Support/ALL-FAQs/Article/2892589/conference-lodging-allowance/" },
    air: { title: "DTMO Commercial Air Program", href: "https://www.travel.dod.mil/Programs/Commercial-Air" },
    mileage: { title: "DTMO Mileage Rates", href: "https://www.travel.dod.mil/Travel-Transportation-Rates/Mileage-Rates" },
    rental: { title: "DTMO Rental Car Program", href: "https://www.travel.dod.mil/Programs/Rental-Car/" },
    gtc: { title: "DTMO Government Travel Charge Card", href: "https://www.travel.dod.mil/Programs/Government-Travel-Charge-Card/Cardholders/" },
    dts: { title: "DTMO Defense Travel System and Voucher Guide", href: "https://www.travel.dod.mil/programs/defense-travel-system/" },
    receipts: { title: "DTMO DTS Receipt Guidance", href: "https://www.travel.dod.mil/DesktopModules/ArticleCS/Print.aspx?PortalId=119&ModuleId=43367&Article=3642621" },
    guide3: { title: "DTS Guide 3: Vouchers (December 2026)", href: "https://media.defense.gov/2022/May/11/2002995240/-1/-1/0/DTS_Guide_3_Vouchers.PDF" },
    validReceipt: { title: "DTMO What is a Valid Receipt?", href: "https://media.defense.gov/2022/Oct/20/2003099851/-1/-1/0/WHAT-IS-A-VALID-RECEIPT.PDF" },
    rentalFaq: { title: "DTMO Rental Car FAQs", href: "https://www.travel.dod.mil/DesktopModules/ArticleCS/Print.aspx?PortalId=119&ModuleId=31462&Article=2906478" },
    ctw: { title: "DTMO Constructed Travel", href: "https://www.travel.dod.mil/Programs/Defense-Travel-System/Constructed-Travel/" }
  };

  var DISCLAIMER = "Helper only — verify with the current JTR and your authorizing official.";
  var THIRD_PARTY = "Do NOT book using third-party apps (Booking.com, Hotels.com, Expedia, Airbnb, etc.).";

  var STANDARD = "Standard TDY (planned in advance)";
  var SHORT = "Short-notice / Fluid Operational Mission";
  var FIELD = "Field Conditions / Tactical TDY";
  var OCONUS = "OCONUS / Europe (Foreign)";
  var CONUS = "CONUS (Domestic)";
  var GOV_GTC = "Government-arranged lodging (charged to my GTC)";
  var GOV_FREE = "Government quarters provided at no cost ($0)";
  var CNA = "DoD Lodging Full — Commercial Hotel (CNA required)";
  var COMMERCIAL = "Commercial Hotel (No DoD Lodging in Area)";
  var FLUID = "Cannot Book in Advance (Fluid Mission)";
  var NO_LODGE = "No Lodging Needed / Field Conditions ($0)";
  var AIR = "Commercial / Government Air";
  var RENTAL = "Rental Car";
  var POV = "POV (Personal Vehicle)";
  var GOV_VEH = "Government Vehicle / Passenger";
  var DEST_RENTAL = "Rental Car needed at destination";
  var DEST_TAXI = "Taxi / Shuttle / Public Transit";
  var DEST_PICKUP = "Unit / Host pickup (no ground cost)";
  var EXP_LISTED = "None — just what's listed above";
  var EXP_CONF = "Conference / Registration Fee";
  var EXP_OTHER = "Other Mission-Essential Expense";
  var EXP_NONE = "No Non-Mileage Expenses at All";
  var MEAL_FULL = "No government meals available";
  var MEAL_SOME = "Some meals provided";
  var MEAL_FREE = "All 3 meals provided at no cost";
  var MEAL_DFAC = "DFAC available & directed on orders";
  var ACC_SPLIT = "Unit LOA confirmed — Split Disbursement to GTC";
  var ACC_CROSS = "Cross-Org LOA (need LOA code from funding unit)";
  var ACC_EFT = "No GTC charges — EFT to personal bank";
  var REVIEW_OK = "Reviewed — ready to sign and submit in DTS";
  var REVIEW_CHANGES = "Needs changes — I will go back and edit";

  var STEPS = [
    { group: "Reservations", title: "Trip & Lodging" },
    { group: "Reservations", title: "Transportation" },
    { group: "Finances", title: "Expenses" },
    { group: "Finances", title: "Per Diem" },
    { group: "Finances", title: "Accounting" },
    { group: "Review", title: "Other Auths, Pre-Audits & Submit" }
  ];

  var EMPTY = {
    mission: "", location: "", lodging: "",
    transport: "", ground: "", expenses: "",
    meals: "", accounting: "", review: ""
  };

  var MEALS = {};
  MEALS[MEAL_FULL] = { rate: "Full M&IE (Commercial Meal Rate)", text: "On the DTS authorization, select the full locality meal rate. Do not select Proportional Meal Rate or Incidental Expenses only. Government quarters do not automatically reduce your meal rate. Even if government quarters are provided, if no meals are provided or available, still use the full locality meal rate. Meal receipts are usually not required for the M&IE portion." };
  MEALS[MEAL_SOME] = { rate: "Proportional Meal Rate (PMR)", text: "On intermediate days, select the Proportional Meal Rate (PMR) on the DTS authorization. PMR is the average of the Government Meal Rate and the locality meal rate (plus incidentals). Government quarters do not change this rule — the meal rate depends on whether meals are actually provided or available." };
  MEALS[MEAL_FREE] = { rate: "Incidental Expenses (IE) only", text: "On intermediate days, select Incidental Expenses (IE) only on the DTS authorization because all three meals are provided at no cost. Government quarters do not change this rule — the meal rate depends on whether meals are actually provided or available." };
  MEALS[MEAL_DFAC] = { rate: "Government Meal Rate (GMR)", text: "On intermediate days, select the Government Meal Rate (GMR) on the DTS authorization when all three meals are available at a government dining facility and your travel order directs you to use it (you pay for the meals). Government quarters do not change this rule — the meal rate depends on whether meals are actually provided or available." };

  var TOPICS = [
    { category: "Per Diem & Meals", title: "Per Diem & M&IE", summary: "Per diem covers lodging, meals, and incidental expenses. Look up the rate for your TDY location and travel dates. On intermediate days, select Incidental Expenses (IE) only if all three meals are provided at no cost, or the Government Meal Rate (GMR) if all three are available at a government dining facility and your travel order directs you to use it. The first and last travel days are normally 75% of locality M&IE.", source: "perDiem" },
    { category: "Lodging", title: "Commercial Lodging & Third-Party Sites", summary: "When government quarters are unavailable, book through DTS or SATO and stay within the locality lodging rate. Do not book through third-party apps such as Booking.com, Hotels.com, Expedia, or Airbnb.", source: "commercial" },
    { category: "Lodging", title: "Government Quarters", summary: "Use government quarters when they are available. If the unit or installation arranged lodging that still charges your GTC, such as IHG Army Hotels, billeting, or a unit room block booked outside DTS, keep lodging reimbursement on, do not book a second room in DTS, and attach the itemized zero-balance receipt. If quarters are provided at no cost, such as barracks or billeting billed directly to the unit, set lodging to $0. Choosing commercial lodging when government quarters are available usually limits reimbursement unless your Authorizing Official approves an exception.", source: "dodLodging" },
    { category: "Lodging", title: "Government-Arranged Lodging on GTC vs. $0 Quarters", summary: "Government-arranged lodging charged to your GTC is reimbursable lodging: keep the nightly rate on the authorization, use Split Disbursement to pay the GTC, and claim the exact folio amount on the voucher. No-cost government quarters are different: do not book a hotel in DTS, set lodging to $0, and do not treat the stay as a GTC lodging charge.", source: "dodLodging" },
    { category: "Lodging", title: "Actual Expense Allowance (AEA)", summary: "If you cannot find lodging within the locality rate, request an Actual Expense Allowance from your Authorizing Official, preferably before travel begins. Reimbursement is limited to the amount approved.", source: "aea" },
    { category: "Lodging", title: "Conference & Event Lodging", summary: "You can usually book a hotel recommended by a conference or event, even if it is not the first Integrated Lodging Program (ILP) option. Enter the actual rate and get approval if it exceeds the allowed rate.", source: "conference" },
    { category: "Transportation", title: "Commercial Air & City Pair", summary: "Book flights through DTS or SATO and use the City Pair contract fare when available. Do not book official air travel on third-party sites.", source: "air" },
    { category: "Transportation", title: "POV Mileage & CTW", summary: "Driving your own vehicle requires Authorizing Official approval. Add POV (PA) to the authorization before travel. If driving costs more than flying, complete a Constructed Travel Worksheet (CTW). Mileage is reimbursed at the current TDY rate.", source: "mileage" },
    { category: "Transportation", title: "Rental Cars & Government Rate", summary: "Get Authorizing Official approval first. Book through DTS or SATO, or ask the rental company specifically for the rate under the U.S. Government Rental Car Agreement. Compact or economy is standard unless a larger vehicle is authorized.", source: "rental" },
    { category: "Vouchers & GTC", title: "Government Travel Charge Card (GTC)", summary: "Use your Government Travel Charge Card for official travel expenses and keep its details current in your DTS profile. Cardholders remain responsible for paying their individual card bills in full.", source: "gtc" },
    { category: "Vouchers & GTC", title: "Receipts & Voucher Tips", summary: "Attach readable receipts for all lodging and rental car expenses, regardless of amount, and for each other individual expense of $75 or more. File your voucher within 5 working days after returning.", source: "receipts" },
    { category: "Lodging", title: "CNA (Certificate of Non-Availability)", summary: "If DoD lodging is full, request a Certificate of Non-Availability before booking a commercial hotel. Enter the CNA number in DTS and attach the certificate to your authorization.", source: "dodLodging" },
    { category: "Per Diem & Meals", title: "OCONUS & Foreign Currency Fees", summary: "Use the foreign per diem rate for your location and dates. Remember to claim foreign currency conversion fees on official purchases, plus tolls and road vignettes if you drive in Europe.", source: "perDiem" },
    { category: "Per Diem & Meals", title: "Field Conditions", summary: "If you are in field conditions and no lodging is needed, set lodging to $0 and check FIELD CONDITIONS under Other Authorizations. Confirm with your Authorizing Official which meal and incidental rates apply.", source: "jtr" },
    { category: "Vouchers & GTC", title: "Pre-Audit Flags & Rejection Fixes", summary: "Answer each DTS pre-audit flag with a specific justification and attach supporting documents. For approval after the trip starts, include both the Authorizing Official's name and the date of oral approval. Check your routing list before signing.", source: "dts" },
    { category: "Lodging", title: "CONUS vs. OCONUS Lodging Tax", summary: "In CONUS and non-foreign OCONUS areas, claim lodging tax as a separate expense. In foreign countries, include lodging tax in the daily lodging cost in the Per Diem module. Never claim the same tax twice.", source: "guide3" },
    { category: "Vouchers & GTC", title: "$75 Receipt & Zero-Balance Folio Rule", summary: "Attach receipts for every lodging expense and each individual expense of $75 or more (JTR 010301). Lodging needs an itemized folio showing payment. If a receipt is lost, request a duplicate first; a lost receipt statement must explain the loss and contain the same details.", source: "validReceipt" },
    { category: "Transportation", title: "Rental Car Prepaid Fuel & Insurance Trap", summary: "Prepaid rental car fuel is not reimbursable. The government rental agreement includes LDW/CDW and liability insurance, so decline extras. Overseas, extra insurance may be reimbursable only if foreign law requires it. Attach the final paid rental receipt.", source: "rentalFaq" },
    { category: "Transportation", title: "GOV Fuel on GTC (Fleet Card Not Accepted)", summary: "The JTR allows reimbursement for gas and oil used in a government automobile. If the fleet card only works at Esso or on post, claim fuel you paid for off post, at other stations, or across borders in Europe under Government Automobile — GOV Auto – Fuel/Oil/Charging. Attach the itemized receipt, explain why the fleet card could not be used, and include GTC charges in Split Disbursement.", source: "guide3" },
    { category: "Vouchers & GTC", title: "Split Disbursement & 5-Day/SPP Deadlines", summary: "File within 5 working days after return. For TDY over 45 days, Scheduled Partial Payments occur every 30 days. Send all outstanding official GTC charges to your GTC through Split Disbursement, and send remaining reimbursement to your personal bank.", source: "guide3" }
  ];

  var CATEGORIES = ["All", "Per Diem & Meals", "Lodging", "Transportation", "Vouchers & GTC"];

  var V_SAME = "Went as authorized (same dates & locations)";
  var V_CHANGE = "Changed or added stops (different states/countries than authorized)";
  var V_CONUS1 = "Single CONUS location";
  var V_CONUSN = "Multiple CONUS states / cities (Multi-Stop)";
  var V_OCONUS1 = "Single OCONUS / Foreign location";
  var V_OCONUSN = "Multiple OCONUS countries / cities (Multi-Stop)";
  var V_MIXED = "Mixed CONUS & OCONUS (Multi-Stop)";
  var V_EARLY = "Ended early (returned before projected date)";
  var V_EXT = "Extended / dates changed";
  var V_RET = "Fixing a Returned / Rejected Voucher";
  var V_STD = "Standard TDY (45 days or less)";
  var V_LONG = "Extended TDY (Over 45 days — SPP applies)";
  var V_AIR = "Commercial / Gov Air (as authorized)";
  var V_RENT = "Rental Car";
  var V_POV = "POV (was on Authorization)";
  var V_POV_CHANGE = "POV (NOT on Authorization — Mode Change!)";
  var V_GOV = "Government Vehicle / Passenger";
  var V_GOV_NONE = "No — GOV fleet card / unit covered everything";
  var V_GOV_FUEL = "Yes — bought GOV fuel (fleet card not accepted, e.g., non-Esso / off-post / cross-border)";
  var V_GOV_TOLL = "Yes — GOV tolls or parking only";
  var AUTH_GOV_TIP = "Government vehicle tip: if the unit fleet card only works at Esso or on post, estimate GOV fuel on the authorization if you expect to pay for it yourself. Claim the actual cost on your voucher under Government Automobile — GOV Auto – Fuel/Oil/Charging, with the itemized receipt and an explanation of why the fleet card could not be used.";
  var V_HOTEL = "Commercial Hotel — have itemized zero-balance folio";
  var V_DOD = "Government-arranged lodging (charged to GTC) — have itemized zero-balance receipt";
  var V_GOV_FREE = "Government quarters provided at no cost ($0)";
  var V_NONE = "No Lodging / Field Conditions ($0)";
  var V_MISSING = "Missing a receipt (hotel, rental, or $75+ expense)";
  var V_MISS_LODGING = "Lodging receipt";
  var V_MISS_RENTAL = "Rental car receipt";
  var V_MISS_OTHER = "Other expense of $75 or more";
  var V_CNA_YES = "Yes — DoD lodging was unavailable and issued a CNA";
  var V_CNA_NO = "No — a CNA was not required";
  var V_FULL = "No government meals provided (Full M&IE)";
  var V_PMR = "Some meals provided (PMR)";
  var V_IE = "All 3 meals provided at no cost (IE only)";
  var V_GMR = "DFAC available & directed on orders (GMR)";
  var V_GTC = "Used GTC for lodging/rental/air — Split Disbursement verified";
  var V_EFT = "Paid out-of-pocket / no GTC charges — EFT to personal bank";
  var V_UNSURE = "Unsure — need to check GTC statement first";
  var V_READY = "Reviewed — ready to sign and submit the voucher in DTS";
  var V_FIX = "Not ready — I still need to check or correct something";

  var V_STEPS = [
    { group: "Itinerary", title: "Trip Outcome & Locations" },
    { group: "Expenses", title: "Expenses & Receipts" },
    { group: "Per Diem", title: "Per Diem & Actuals" },
    { group: "Accounting", title: "Accounting & Split Disbursement" },
    { group: "Review", title: "Pre-Audits, Attachments & Sign/Submit" }
  ];

  var V_EMPTY = {
    outcome: "", location: "", length: "",
    transport: "", gov: "", lodging: "", cna: "", missing: "",
    meals: "", payment: "", review: ""
  };

  var V_MEALS = {};
  V_MEALS[V_FULL] = "Full M&IE (Commercial Meal Rate)";
  V_MEALS[V_PMR] = "Proportional Meal Rate (PMR)";
  V_MEALS[V_IE] = "Incidental Expenses (IE) only";
  V_MEALS[V_GMR] = "Government Meal Rate (GMR)";

  var TABS = ["Before You Start", "Authorization Wizard", "Voucher Wizard", "Reference Library"];

  var state = {
    tab: "Before You Start",
    a: clone(EMPTY),
    step: 0,
    reached: 0,
    changed: false,
    v: clone(V_EMPTY),
    vStep: 0,
    vReached: 0,
    vChanged: false,
    editing: "",
    search: "",
    category: "All",
    copiedId: ""
  };

  var main = document.getElementById("main");
  var themeToggle = document.getElementById("theme-toggle");

  function clone(obj) {
    var out = {};
    Object.keys(obj).forEach(function (k) { out[k] = obj[k]; });
    return out;
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sourceLink(key) {
    var s = SOURCES[key];
    return '<a href="' + esc(s.href) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + "</a>";
  }

  function linkCards(keys) {
    return '<div class="link-row">' + keys.map(function (k) {
      var s = SOURCES[k];
      var site = k === "guide3" || k === "validReceipt" ? "media.defense.gov" : "travel.dod.mil";
      return '<a class="link-card" href="' + esc(s.href) + '" target="_blank" rel="noopener noreferrer"><strong>' + esc(s.title) + "</strong><span>" + esc(site) + "</span></a>";
    }).join("") + "</div>";
  }

  function bullets(items) {
    return "<ul>" + items.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul>";
  }

  function numbered(items) {
    return "<ol>" + items.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ol>";
  }

  function resultCard(title, items, links) {
    var keys = (links || []).concat(["home"]);
    return '<div class="panel"><h3>' + esc(title) + "</h3>" + bullets(items) +
      '<p class="muted">' + esc(DISCLAIMER) + '</p><div class="link-row">' +
      keys.map(sourceLink).join(" · ") + "</div></div>";
  }

  function hasRental(a) {
    return a.transport === RENTAL || (a.transport === AIR && a.ground === DEST_RENTAL);
  }

  function expectedExpenses(a) {
    var out = [];
    var rental = hasRental(a);
    if (a.lodging === CNA) {
      out.push({ name: "Required Attachment: CNA Number / Certificate of Non-Availability", from: "From: CNA", why: "DoD lodging is full. Record the CNA number in DTS and attach the Certificate of Non-Availability to support booking a commercial hotel.", attachment: true });
    }
    if (rental) {
      var from = a.transport === AIR ? "From: Rental Car at destination" : "From: Rental Car";
      out.push({ name: "Rental Car - Fuel/Charging", from: from, why: "Estimate fuel or electric charging for official use of the rental car." });
      out.push({ name: "Bridge, Road, or Tunnel Tolls", from: from, why: "Estimate tolls you expect to pay on official routes." });
      out.push({ name: "Parking - TDY Area", from: from, why: "Estimate parking needed for official duties at the TDY location." });
    }
    if (a.location === OCONUS) {
      if (!isZeroLodging(a) || rental || a.transport === AIR || a.transport === POV || a.expenses === EXP_CONF || a.expenses === EXP_OTHER) {
        out.push({ name: "Foreign Currency Conversion Fees", from: "From: OCONUS", why: "Travelers in Europe often forget this. Include fees charged for converting foreign currency on official purchases." });
      } else {
        out.push({ name: "Foreign Currency Conversion Fees (if applicable)", from: "From: OCONUS", why: "Travelers in Europe often forget this. Add it only if you pay for an official expense in foreign currency." });
      }
      if (rental || a.transport === POV) {
        out.push({ name: "European Tolls and Road Vignettes", from: "From: OCONUS", why: "Many European countries charge highway tolls or require a vignette. Estimate these for each country on your official driving route." });
      }
    }
    if (a.transport === AIR) {
      out.push({ name: "Baggage Fees", from: "From: Air", why: "Estimate allowable baggage fees for official travel. Government air may not involve baggage fees." });
      out.push({
        name: "Airport Parking / Shuttle / Taxi",
        from: "From: Air",
        why: a.ground === DEST_TAXI
          ? "Estimate travel to and from your departure airport, plus taxi, shuttle, or public transit at the destination."
          : a.ground === DEST_PICKUP
            ? "Your unit or host provides pickup at the destination. Add this only if you still need parking, a shuttle, or a taxi to reach your departure airport."
            : "Estimate travel to and from your departure airport, if applicable."
      });
    }
    if (a.transport === POV) {
      out.push({ name: "POV Mileage (PA)", from: "From: POV", why: "Enter POV mileage on the authorization now. On the voucher, put outbound and return mileage on their separate travel dates." });
      out.push({ name: "Constructed Travel Worksheet (CTW) check", from: "From: POV", why: "If the trip goes beyond the local area, compare driving with other authorized transportation. Complete a CTW if driving for personal convenience costs more than the government's preferred mode, or whenever your Authorizing Official requires one.", attachment: true });
    }
    return out;
  }

  function expenseOptions(a) {
    var list = expectedExpenses(a);
    var nonMileage = list.some(function (e) {
      return !e.attachment && e.name !== "POV Mileage (PA)" && e.name !== "Foreign Currency Conversion Fees (if applicable)";
    });
    if (nonMileage) return [EXP_LISTED, EXP_CONF, EXP_OTHER];
    if (list.length > 0) return [EXP_LISTED, EXP_CONF, EXP_OTHER, EXP_NONE];
    return [EXP_NONE, EXP_CONF, EXP_OTHER];
  }

  function isZeroLodging(a) {
    return a.lodging === NO_LODGE || a.lodging === GOV_FREE;
  }

  function lodgingOptions(a) {
    var all = [GOV_GTC, GOV_FREE, CNA, COMMERCIAL, FLUID, NO_LODGE];
    if (a.mission === FIELD) return [NO_LODGE, GOV_FREE, GOV_GTC, CNA, COMMERCIAL, FLUID];
    if (a.mission === SHORT) return [GOV_GTC, GOV_FREE, CNA, COMMERCIAL, FLUID, NO_LODGE];
    return all;
  }

  function authComplete() {
    var a = state.a;
    var expOptions = expenseOptions(a);
    return [
      Boolean(a.mission && a.location && a.lodging),
      Boolean(a.transport && (a.transport !== AIR || a.ground)),
      Boolean(a.expenses && expOptions.indexOf(a.expenses) !== -1),
      Boolean(a.meals && MEALS[a.meals]),
      Boolean(a.accounting),
      a.review === REVIEW_OK
    ];
  }

  function authReady() {
    return authComplete()[state.step] && state.editing.indexOf("auth:" + state.step + ":") !== 0;
  }

  function authAccessible(n) {
    if (n === 0) return true;
    if (n > state.reached) return false;
    var complete = authComplete();
    for (var k = 0; k < n; k++) if (!complete[k]) return false;
    return true;
  }

  function updateAuth(key, value) {
    if (state.a[key] === value) return;
    var next = clone(state.a);
    next[key] = value;
    if (key === "transport" && value !== AIR) next.ground = "";
    if (key !== "review") {
      if (next.expenses && expenseOptions(next).indexOf(next.expenses) === -1) next.expenses = "";
      next.review = "";
      if (state.reached > state.step) state.changed = true;
    }
    state.a = next;
  }

  function resetAuth() {
    state.editing = "";
    state.a = clone(EMPTY);
    state.step = 0;
    state.reached = 0;
    state.changed = false;
  }

  function vForeign() {
    return state.v.location === V_OCONUS1 || state.v.location === V_OCONUSN || state.v.location === V_MIXED;
  }
  function vMulti() {
    return state.v.location === V_CONUSN || state.v.location === V_OCONUSN || state.v.location === V_MIXED;
  }
  function vMixed() { return state.v.location === V_MIXED; }
  function vPov() { return state.v.transport === V_POV || state.v.transport === V_POV_CHANGE; }
  function vRental() { return state.v.transport === V_RENT; }
  function vNeedsCna() {
    return state.v.lodging === V_HOTEL || (state.v.lodging === V_MISSING && state.v.missing === V_MISS_LODGING);
  }
  function vHasLodging() {
    return state.v.lodging === V_HOTEL || state.v.lodging === V_DOD || (state.v.lodging === V_MISSING && state.v.missing === V_MISS_LODGING);
  }
  function vZeroLodging() {
    return state.v.lodging === V_NONE || state.v.lodging === V_GOV_FREE;
  }

  function vComplete() {
    var v = state.v;
    return [
      Boolean(v.outcome && v.location && v.length),
      Boolean(v.transport && (v.transport !== V_GOV || v.gov) && v.lodging && (v.lodging !== V_MISSING || v.missing) && (!vNeedsCna() || v.cna)),
      Boolean(v.meals),
      Boolean(v.payment),
      v.review === V_READY
    ];
  }

  function vReady() {
    return vComplete()[state.vStep] && state.editing.indexOf("voucher:" + state.vStep + ":") !== 0;
  }

  function vAccessible(n) {
    if (n === 0) return true;
    if (n > state.vReached) return false;
    var complete = vComplete();
    for (var k = 0; k < n; k++) if (!complete[k]) return false;
    return true;
  }

  function vUpdate(key, value) {
    if (state.v[key] === value) return;
    var next = clone(state.v);
    next[key] = value;
    if (key === "lodging") {
      next.cna = "";
      if (value !== V_MISSING) next.missing = "";
    }
    if (key === "transport" && value !== V_RENT && next.missing === V_MISS_RENTAL) next.missing = "";
    if (key === "transport" && value !== V_GOV) next.gov = "";
    if (key === "missing" && value !== V_MISS_LODGING) next.cna = "";
    if (key !== "review") {
      next.review = "";
      if (state.vReached > state.vStep) state.vChanged = true;
    }
    state.v = next;
  }

  function vReset() {
    state.editing = "";
    state.v = clone(V_EMPTY);
    state.vStep = 0;
    state.vReached = 0;
    state.vChanged = false;
  }

  function choiceHtml(wizard, key, title, options, answers, sequence, step) {
    var id = wizard + ":" + step + ":" + key;
    var index = sequence.indexOf(key);
    for (var n = 0; n < index; n++) {
      var previous = sequence[n];
      if (!answers[previous] || state.editing === wizard + ":" + step + ":" + previous) return "";
    }
    var answered = Boolean(answers[key]);
    if (answered && state.editing !== id) {
      return '<div class="answered"><div class="answered-text">✓ ' + esc(title) + ": <strong>" + esc(answers[key]) +
        '</strong></div><button type="button" class="btn" data-action="edit" data-id="' + esc(id) + '">Change</button></div>';
    }
    return '<div class="question"><div class="question-title">' + esc(title) + ' <span class="required">(required)</span></div><div class="choice-row">' +
      options.map(function (o) {
        var selected = answers[key] === o;
        return '<button type="button" class="choice' + (selected ? " is-selected" : "") + '" data-action="choose" data-wizard="' +
          wizard + '" data-key="' + esc(key) + '" data-value="' + esc(o) + '">' + (selected ? "✓ " : "") + esc(o) + "</button>";
      }).join("") +
      (answered ? '<button type="button" class="btn" data-action="cancel-edit">Cancel</button>' : "") +
      "</div></div>";
  }

  function authChoice(key, title, options) {
    var sequence = state.step === 0 ? ["mission", "location", "lodging"] :
      state.step === 1 ? ["transport"].concat(state.a.transport === AIR ? ["ground"] : []) :
      state.step === 2 ? ["expenses"] : state.step === 3 ? ["meals"] : state.step === 4 ? ["accounting"] : ["review"];
    return choiceHtml("auth", key, title, options, state.a, sequence, state.step);
  }

  function vChoice(key, title, options) {
    var sequence = state.vStep === 0 ? ["outcome", "location", "length"] :
      state.vStep === 1 ? ["transport"].concat(state.v.transport === V_GOV ? ["gov"] : []).concat(["lodging"]).concat(state.v.lodging === V_MISSING ? ["missing"] : []).concat(vNeedsCna() ? ["cna"] : []) :
      state.vStep === 2 ? ["meals"] : state.vStep === 3 ? ["payment"] : ["review"];
    return choiceHtml("voucher", key, title, options, state.v, sequence, state.vStep);
  }

  function lodgingItems() {
    var a = state.a;
    var out = [];
    var commercial = a.lodging === CNA || a.lodging === COMMERCIAL;
    if (a.lodging === GOV_GTC) {
      out.push("Do NOT book a second room in DTS. Booking again would double-book lodging that the unit or installation already arranged.");
      out.push("Keep the lodging confirmation. At checkout, get an itemized zero-balance receipt for the stay charged to your GTC.");
      out.push("Examples include IHG Army Hotels, billeting, or a unit room block arranged outside DTS that still charges the traveler's GTC.");
    }
    if (a.lodging === GOV_FREE) {
      out.push("Do NOT book a hotel in DTS. Government quarters are already provided at no cost to you.");
      out.push("Set lodging to $0. Examples include barracks, billeting billed directly to the unit, or other free quarters.");
    }
    if (a.lodging === CNA) {
      out.push("Request a Certificate of Non-Availability (CNA) from DoD lodging before booking. Enter the CNA number in DTS and attach the certificate. Do not enter the CNA number on this page.");
      out.push("Book through DTS or SATO. Stay within the locality lodging rate or request Actual Expense Allowance (AEA) if needed.");
      out.push(THIRD_PARTY);
    }
    if (a.lodging === COMMERCIAL) {
      out.push("On the authorization, select commercial lodging. Book through DTS or SATO and stay within the locality lodging rate, or request Actual Expense Allowance (AEA) if needed.");
      out.push("Calling the hotel directly is acceptable if DTS or SATO cannot book the property, or if you find a clearly lower rate and get Authorizing Official approval. Use the 'Lower rate available' reason code in DTS if applicable.");
      out.push(THIRD_PARTY);
    }
    if (commercial) out.push("If a conference or event recommends a hotel, you can usually book it even if it is not the first ILP option. Enter the actual rate and get Authorizing Official approval if it exceeds the allowed rate.");
    if (a.lodging === FLUID) {
      out.push("Estimate the lodging you expect to need and explain that the mission prevents booking in advance. Book through DTS or SATO as soon as you can, stay within the locality rate, and amend the authorization if plans change.");
      out.push(THIRD_PARTY);
    }
    if (a.lodging === NO_LODGE) out.push("Set the lodging rate to $0. Do not claim lodging reimbursement. If this is field duty, select FIELD CONDITIONS under Other Authorizations.");
    if (a.mission === SHORT) out.push("Submit the authorization as early as possible. If travel starts before approval, record your Authorizing Official's name and the date of oral approval in DTS.");
    if (a.mission === FIELD && a.lodging && !isZeroLodging(a)) out.push("You selected a field or tactical mission but also selected lodging. Confirm with your Authorizing Official which nights require lodging and which are under field conditions.");
    if (a.location === OCONUS) out.push("Use the foreign per diem rate for your destination and travel dates.");
    if (a.location === CONUS) out.push("Use the domestic per diem rate for your destination and travel dates.");
    return out;
  }

  function transportItems() {
    var a = state.a;
    var out = [];
    var rental = hasRental(a);
    if (a.transport === AIR) {
      out.push("Book commercial air through the CTO/SATO in DTS. Use the City Pair contract fare when available. Do not book on third-party sites.");
      out.push("Check whether airfare is paid by a Centrally Billed Account (CBA) or your Individual Billed Account (IBA). If the CBA pays, do not claim that airfare again for yourself. If your IBA pays, include it in Split Disbursement to your GTC.");
      if (a.ground === DEST_RENTAL) out.push("Get Authorizing Official pre-approval for the rental car at your destination. Compact or economy is standard unless a larger vehicle is authorized. Book through DTS or SATO so the government rate is applied.");
      if (a.ground === DEST_TAXI) out.push("Estimate taxi, shuttle, or public transit costs between the airport and your destination, and for official local travel.");
      if (a.ground === DEST_PICKUP) out.push("No destination ground transportation cost is expected because your unit or host will pick you up.");
    }
    if (a.transport === RENTAL) {
      out.push("Get Authorizing Official pre-approval before booking. Compact or economy is standard unless a larger vehicle is authorized.");
      out.push("Book through DTS or SATO so the government rate is applied automatically. If you call the rental company, ask specifically for the U.S. Government Rental Car Agreement rate and confirm the rate and coverage appear on the contract.");
    }
    if (a.transport === POV) {
      out.push("Add POV (PA) to the Authorization now. This helps prevent a TRANSPORTATION MODE CHANGE flag or a CTW warning on the voucher.");
      out.push("POV use must be authorized by your Authorizing Official. You will need a Constructed Travel Worksheet (CTW) if driving for personal convenience is more expensive than flying. Mileage is reimbursed at the current TDY rate.");
      out.push("On the voucher, put outbound and return mileage on their separate travel dates.");
    }
    if (a.transport === GOV_VEH) {
      out.push("Record government vehicle or passenger transportation on the authorization. Do not claim POV mileage as a passenger. Check with your Authorizing Official if your transportation changes.");
      out.push(AUTH_GOV_TIP);
    }
    if (a.location === OCONUS && (rental || a.transport === POV)) out.push("For driving in Europe, include tolls and road vignettes, and confirm any required driving documents before departure.");
    if (a.mission === SHORT || a.mission === FIELD) out.push("If the mission changes your transportation, amend the authorization to match the mode you actually use.");
    return out;
  }

  function authCharges() {
    var a = state.a;
    var charges = [];
    if (a.lodging === GOV_GTC) charges.push("government-arranged lodging charged to your GTC");
    if (a.lodging === CNA || a.lodging === COMMERCIAL) charges.push("commercial lodging");
    if (a.lodging === FLUID) charges.push("lodging booked during the mission, if needed");
    if (hasRental(a)) charges.push("rental car");
    if (a.transport === AIR) charges.push("airfare, if charged to your individual GTC (IBA)");
    if (a.expenses === EXP_CONF) charges.push("conference or registration fee");
    if (a.expenses === EXP_OTHER) charges.push("other mission-essential expense");
    return charges;
  }

  function authDisbursement() {
    var charges = authCharges();
    return charges.length > 0
      ? "Use Split Disbursement to pay your GTC directly for expected card charges: " + charges.join(", ") + ". Send the remaining reimbursement to your personal bank by EFT."
      : "You are unlikely to have GTC charges. Use EFT to your personal bank for any reimbursement due to you.";
  }

  function authFlags() {
    var a = state.a;
    var flags = [];
    if (a.mission === SHORT) flags.push({
      name: "APPROVAL AFTER TRIP START DATE",
      warning: true,
      note: "DTS requires the AO's Name AND Date of Oral Approval. Missing either one causes voucher rejections.",
      template: "This was a short-notice operational mission. Oral approval to travel was given by [AO NAME] on [DATE]. The authorization was submitted as soon as the mission allowed."
    });
    if (a.lodging === CNA) flags.push({
      name: "DOD LODGING NOT AVAILABLE",
      note: "Enter the CNA number in DTS and attach the certificate.",
      template: "DoD lodging was not available for this TDY. Certificate of Non-Availability number: [CNA NUMBER]. Commercial lodging was booked because DoD lodging was full."
    });
    if (a.lodging === GOV_GTC) flags.push({
      name: "LODGING NOT USED / DID NOT BOOK IN DTS",
      note: "Explain that lodging was arranged outside DTS and will be paid with your GTC. Do not book a second room in DTS.",
      template: "Government lodging was arranged directly by the unit/installation (e.g., DoD lodging / billeting block) outside DTS and will be paid via GTC; itemized zero-balance receipt will be attached on the voucher."
    });
    if (a.lodging === GOV_FREE) flags.push({
      name: "LODGING NOT USED",
      note: "Explain that government quarters were provided at no cost to the traveler.",
      template: "Government quarters were provided at no cost to the traveler. No lodging reimbursement is claimed, and lodging is recorded as $0."
    });
    if ((a.mission === SHORT || a.mission === FIELD || a.lodging === FLUID || a.lodging === NO_LODGE) && a.lodging !== GOV_GTC && a.lodging !== GOV_FREE) {
      var template = "";
      var note = "Explain why lodging was not booked.";
      if (a.lodging === NO_LODGE) {
        template = a.mission === FIELD
          ? "No commercial lodging was used. This TDY was conducted under field conditions, and no lodging reimbursement is claimed."
          : "No lodging was used or needed during this TDY. No lodging reimbursement is claimed.";
      } else if (a.lodging === FLUID) {
        template = "Lodging could not be booked in advance because this was a fluid operational mission. Lodging arrangements will be made as the mission requires, and only actual authorized lodging will be claimed.";
      } else {
        note = "Use this only if DTS flags nights when you did not use lodging. Your selected lodging is otherwise recorded on the authorization.";
        template = a.mission === FIELD
          ? "No commercial lodging was used for the nights spent under field conditions. Any lodging claimed covers only the nights when authorized lodging was needed."
          : "This was a fluid operational mission. Lodging was used only for the nights required by the mission, and only actual authorized lodging will be claimed.";
      }
      flags.push({ name: "LODGING NOT USED", note: note, template: template });
    }
    if (a.transport === POV) flags.push({
      name: "TRANSPORTATION MODE CHANGE / CTW",
      note: "Keep POV (PA) on the authorization. If your plans change, amend the authorization before filing the voucher.",
      template: "Travel by privately owned vehicle was authorized for this TDY. POV (PA) is listed on the authorization, and a Constructed Travel Worksheet is attached if required. Outbound and return mileage are claimed on the actual travel dates."
    });
    return flags;
  }

  function templateBlock(flag, index, prefix) {
    var id = prefix + "-" + index;
    var copied = state.copiedId === id;
    return '<div class="template' + (flag.warning ? " warning" : "") + '"><div class="question-title">' + esc(flag.name) +
      (flag.badge ? ' <span class="badge">' + esc(flag.badge) + "</span>" : "") +
      '</div><p class="' + (flag.warning ? "warning-text" : "muted") + '">' + esc(flag.note) +
      "</p><pre>" + esc(flag.template) + '</pre><button type="button" class="btn copy-btn' + (copied ? " is-copied" : "") +
      '" data-action="copy" data-copy-id="' + esc(id) + '" data-copy="' + esc(flag.template) + '">' +
      (copied ? "Copied!" : "Copy") + "</button></div>";
  }

  function authStepper() {
    var complete = authComplete();
    var done = complete.filter(Boolean).length;
    var html = '<p class="progress-meta">Step ' + (state.step + 1) + " of " + STEPS.length + " · " + esc(STEPS[state.step].group) + "</p>";
    html += '<div class="progress-track" aria-hidden="true"><div class="progress-fill" style="width:' + ((done / STEPS.length) * 100) + '%"></div></div>';
    html += '<div class="group-grid">';
    ["Reservations", "Finances", "Review"].forEach(function (group) {
      html += '<div class="group' + (STEPS[state.step].group === group ? " is-active" : "") + '"><h3>' + esc(group) + '</h3><div class="step-row">';
      STEPS.forEach(function (s, n) {
        if (s.group !== group) return;
        var accessible = authAccessible(n);
        var label = (complete[n] && n !== state.step && accessible ? "✓ " : "") + (n + 1) + ". " + s.title;
        html += '<button type="button" class="step-btn' + (n === state.step ? " is-current" : "") + '" data-action="auth-step" data-step="' + n + '"' +
          (n !== state.step && !accessible ? " disabled" : "") + ">" + esc(label) + "</button>";
      });
      html += "</div></div>";
    });
    html += "</div>";
    return html;
  }

  function authStepContent() {
    var a = state.a;
    var ready = authReady();
    var expenses = expectedExpenses(a);
    var expOptions = expenseOptions(a);
    var meal = a.meals ? MEALS[a.meals] : null;
    var likelyGTC = authCharges().length > 0;
    var html = "";

    if (state.step === 0) {
      html += authChoice("mission", "1a. Mission / Trip Type", [STANDARD, SHORT, FIELD]);
      html += authChoice("location", "1b. Location", [OCONUS, CONUS]);
      if (a.mission && a.location && a.mission === FIELD && !a.lodging && !state.editing) {
        html += '<p class="muted">Field conditions are listed first below because you selected a field or tactical mission. Choose the lodging you will actually use.</p>';
      }
      html += authChoice("lodging", "1c. Lodging Situation", lodgingOptions(a));
      if (ready) html += resultCard("Lodging guidance", lodgingItems(), [a.lodging === GOV_GTC || a.lodging === GOV_FREE || a.lodging === CNA ? "dodLodging" : "rates"]);
      return html;
    }

    if (state.step === 1) {
      html += '<p class="muted">Based on Step 1: ' + esc(a.mission) + " · " + esc(a.location) + " · " + esc(a.lodging) + "</p>";
      html += authChoice("transport", "2a. Primary Transportation Mode", [AIR, RENTAL, POV, GOV_VEH]);
      if (a.transport === AIR) html += authChoice("ground", "2b. Ground transport at destination?", [DEST_RENTAL, DEST_TAXI, DEST_PICKUP]);
      if (ready) html += resultCard("Transportation guidance", transportItems(), [a.transport === AIR ? "air" : a.transport === POV ? "mileage" : a.transport === RENTAL ? "rental" : "jtr"]);
      return html;
    }

    if (state.step === 2) {
      html += '<p class="muted">Expected expenses from your earlier answers: ' + esc(expenses.length > 0 ? expenses.map(function (e) { return e.name; }).join(", ") : "none indicated") + ".</p>";
      html += authChoice("expenses", "3. Any additional non-mileage expenses to estimate?", expOptions);
      if (ready) {
        html += '<div class="panel"><h3>Expected Expenses &amp; Required Attachments</h3>';
        if (expenses.length > 0) {
          expenses.forEach(function (e) {
            html += '<div class="expense-item"><div class="btn-row"><span class="question-title">' + esc(e.name) + '</span><span class="badge">' + esc(e.from) +
              '</span></div><p class="muted">' + esc(e.why) + "</p></div>";
          });
        } else {
          html += "<p>Your selections do not indicate any additional expenses. Government transportation and your lodging choice do not add expenses here.</p>";
        }
        if (a.lodging === GOV_GTC) html += '<p class="muted">Keep the itemized zero-balance lodging receipt. It is required on the voucher regardless of amount. Enter the lodging cost in the Per Diem step; do not zero it out.</p>';
        else if (!isZeroLodging(a)) html += '<p class="muted">Enter your lodging cost in the Per Diem step and keep the lodging receipt.</p>';
        else if (a.lodging === GOV_FREE) html += '<p class="muted">Government quarters are provided at no cost. Do not add a lodging expense, and set lodging to $0 in the Per Diem step.</p>';
        html += "</div>";
        if (expOptions.indexOf(EXP_NONE) === -1) html += '<p class="muted">Your earlier answers already indicate non-mileage expenses, so choose the first option if you have nothing else to add.</p>';
      }
      if (a.expenses === EXP_CONF && ready) html += "<p>Add the conference or registration fee to the authorization and attach supporting documentation. Check whether the fee includes meals before completing the Per Diem step.</p>";
      if (a.expenses === EXP_OTHER && ready) html += "<p>Add a separate estimate for each mission-essential expense, explain why it is needed, and get Authorizing Official approval.</p>";
      if (a.expenses === EXP_LISTED && ready) html += "<p>Enter only the applicable expenses and attachments listed above. Adjust estimates to match what you expect to spend.</p>";
      if (a.expenses === EXP_NONE && ready) html += "<p>Leave non-mileage expenses off the authorization." + (a.transport === POV ? " Still enter your POV mileage." : "") + " If an official expense comes up during the trip, keep the receipt and claim it on your voucher.</p>";
      if (ready) {
        if (a.transport === GOV_VEH) html += "<p>" + esc(AUTH_GOV_TIP) + "</p>";
        html += "<p>Receipt reminder: receipts are required for individual expenses of $75 or more. ALL lodging and rental car receipts are required, regardless of amount.</p>";
      }
      return html;
    }

    if (state.step === 3) {
      html += '<p class="muted">Based on earlier steps: ' + esc(a.location) + " · " + esc(a.lodging) + "</p>";
      html += authChoice("meals", "4. Meals Availability", [MEAL_FULL, MEAL_SOME, MEAL_FREE, MEAL_DFAC]);
      if (ready) {
        if (a.lodging === NO_LODGE) {
          html += '<div class="callout info"><h3>Lodging rate set to $0</h3><p>Set the lodging rate to $0. FIELD CONDITIONS will be added to your Review step.</p></div>';
        } else if (a.lodging === GOV_FREE) {
          html += '<div class="callout info"><h3>Lodging set to $0</h3><p>Government quarters were provided at no cost. Set lodging to $0. Do not claim lodging reimbursement.</p></div>';
        } else if (a.lodging === GOV_GTC) {
          html += '<div class="callout info"><h3>Keep lodging reimbursement on</h3><p>Do not zero out lodging. Enter the expected nightly rate that will be charged to your GTC, or leave the locality lodging cap as an estimate. On the voucher, match the exact folio rate from the itemized zero-balance receipt.</p></div>';
        } else {
          html += "<p>" + esc(a.lodging === FLUID ? "Enter an estimated lodging rate within the locality limit and update it when the mission lodging is known." : "Enter the commercial lodging rate. If it exceeds the locality rate, request Actual Expense Allowance.") + "</p>";
        }
        if (a.mission === FIELD && !isZeroLodging(a)) html += "<p>For any nights under field conditions with no lodging, set those nights to $0. FIELD CONDITIONS will be added to your Review step.</p>";
        if (a.location === OCONUS) html += "<p>Use Foreign Per Diem rates from DTMO for your location and dates: " + sourceLink("perDiem") + "</p>";
        else html += "<p>Use domestic per diem rates from DTMO for your location and dates: " + sourceLink("rates") + "</p>";
        if (a.expenses === EXP_CONF) html += "<p>Check whether your conference or registration fee includes meals, and account for those meals below.</p>";
        if (meal) html += resultCard(meal.rate, [meal.text, "Setting this correctly helps the right amount go to the GTC and the Soldier."], ["rates", "meals"]);
        html += '<div class="callout info"><h3>First &amp; Last Travel Day (75% M&amp;IE)</h3><p>Travel days (the first and last day of TDY) are normally 75% of the locality M&amp;IE rate, regardless of whether intermediate days use Full Locality, PMR, GMR, or IE only.</p><p>Always verify with the current JTR and your Authorizing Official. DTMO Meal Rates: ' +
          sourceLink("meals") + " · Defense Travel Management Office: " + sourceLink("home") + "</p></div>";
      }
      return html;
    }

    if (state.step === 4) {
      html += '<p class="muted">Based on earlier steps: ' + esc(a.lodging) + " · " + esc(a.transport) + "</p>";
      html += authChoice("accounting", "5. LOA & Disbursement Status", likelyGTC ? [ACC_SPLIT, ACC_CROSS, ACC_EFT] : [ACC_EFT, ACC_CROSS, ACC_SPLIT]);
      if (ready) {
        html += resultCard(likelyGTC ? "Split Disbursement to GTC" : "EFT to personal bank", [authDisbursement()].concat(a.lodging === GOV_GTC ? ["Government-arranged lodging charged to your GTC is a GTC charge. Use Split Disbursement so the lodging reimbursement pays off the GTC."] : []).concat(a.lodging === GOV_FREE ? ["No-cost government quarters are not a GTC lodging charge. Use Split Disbursement only if other costs, such as airfare, a rental car, or GOV fuel, will be charged to your GTC."] : []).concat(a.transport === AIR ? ["Airfare paid by a Centrally Billed Account (CBA) should not be included in your individual GTC disbursement."] : []), ["gtc"]);
        if (a.accounting === ACC_SPLIT) html += "<p>Confirm the unit line of accounting in DTS and set Split Disbursement to cover the charges on your GTC.</p>";
        if (a.accounting === ACC_CROSS) html += "<p>Get the line of accounting from the funding unit before submitting. Enter it only in DTS. " + (likelyGTC ? "Based on your trip, use Split Disbursement to your GTC." : "Based on your trip, EFT to your personal bank is likely sufficient.") + "</p>";
        if (a.accounting === ACC_EFT) html += "<p>Confirm the line of accounting in DTS and send reimbursement by EFT to your personal bank.</p>";
        if (a.accounting === ACC_EFT && likelyGTC) html += '<div class="callout warning"><h3>Check your disbursement</h3><p>Your earlier answers indicate possible GTC charges. If you will use your GTC, choose Split Disbursement. Keep EFT only if none of these costs will be charged to your individual GTC.</p></div>';
        if (a.accounting === ACC_SPLIT && !likelyGTC) html += '<div class="callout warning"><h3>Check your disbursement</h3><p>Your earlier answers do not indicate GTC charges. Use Split Disbursement only if you expect to charge official expenses to your GTC.</p></div>';
      }
      return html;
    }

    var otherAuths = [];
    var isField = a.mission === FIELD || a.lodging === NO_LODGE;
    if (isField) otherAuths.push("FIELD CONDITIONS — select this if the mission is conducted under field conditions and confirm the applicable per diem with your Authorizing Official.");
    if (hasRental(a)) otherAuths.push("RENTAL CAR — confirm Authorizing Official approval and that the vehicle is compact or economy unless a larger one is authorized.");
    if (a.transport === POV) otherAuths.push("POV ADVANTAGEOUS TO GOVT — select this only if driving is advantageous to the government. If you are driving for personal convenience, use the appropriate POV option and attach the CTW.");
    if (a.lodging === CNA || a.lodging === COMMERCIAL || a.lodging === FLUID) otherAuths.push("ACTUAL EXPENSE ALLOWANCE — request this if lodging exceeds the locality rate.");
    if (a.expenses === EXP_CONF) otherAuths.push("Conference or registration fee — confirm the fee and any conference lodging are authorized.");
    if (a.expenses === EXP_OTHER) otherAuths.push("Other mission-essential expense — confirm your Authorizing Official has approved this expense.");

    var attachments = ["Attach your orders or other required mission documentation."];
    if (a.lodging === CNA) attachments.push("Attach the Certificate of Non-Availability and verify the CNA number in DTS.");
    if (a.transport === POV) attachments.push("Verify POV (PA) is on the authorization and attach the CTW if required.");
    if (hasRental(a)) attachments.push("Confirm rental car approval and the estimated rental cost.");
    if (a.expenses === EXP_CONF) attachments.push("Attach the conference or registration documentation.");
    if (a.expenses === EXP_OTHER) attachments.push("Attach documentation supporting the other mission-essential expense.");
    if (a.accounting === ACC_CROSS) attachments.push("Confirm you received the funding line of accounting from the funding unit and entered it in DTS.");
    else attachments.push("Verify the line of accounting and disbursement selections.");
    attachments.push("Verify the Routing List and answer every pre-audit flag.");
    attachments.push("Apply your Digital Signature and submit the authorization in DTS.");

    html += '<div class="summary-grid">';
    [
      ["Mission", a.mission], ["Location", a.location], ["Lodging", a.lodging],
      ["Transportation", a.transport + (a.transport === AIR ? " · " + a.ground : "")],
      ["Additional expenses", a.expenses], ["Meals", a.meals + (meal ? " → " + meal.rate : "")],
      ["Accounting", a.accounting]
    ].forEach(function (pair) {
      html += '<div class="summary-item"><div class="caption">' + esc(pair[0]) + "</div><div>" + esc(pair[1]) + "</div></div>";
    });
    html += "</div>";
    html += '<div class="section"><h2>Other Authorizations to Check in DTS</h2>' +
      (otherAuths.length > 0 ? bullets(otherAuths) : "<p>Your selections do not indicate any special authorizations. Review the Other Authorizations screen in DTS for anything else specific to your mission.</p>") + "</div>";
    html += '<div class="section"><h2>Pre-Audit Flags &amp; Copy-Paste Justifications</h2><p>Copy a template into DTS and replace the bracketed placeholders there. Do not enter personal information on this page.</p>';
    authFlags().forEach(function (f, i) { html += templateBlock(f, i, "auth-flag"); });
    html += templateBlock({
      name: "PERSONAL INFO HAS CHANGED -- ROUTING LIST",
      badge: "Optional quick fix",
      note: "If you updated your profile or routing list, verify the current reviewers and approvers in DTS, then use this justification.",
      template: "My DTS profile or routing list was updated. I verified that the current routing list contains the correct reviewers and approving officials for this trip."
    }, "routing", "auth-flag");
    html += "</div>";
    html += '<div class="section"><h2>Sign &amp; Submit Checklist</h2>' + numbered(attachments) + "<p>Disbursement: " + esc(authDisbursement()) + "</p></div>";
    html += '<div class="section"><h2>After Your Trip (Voucher Preview)</h2><p>File your voucher within 5 working days after returning. If your TDY lasts more than 45 days, file every 30 days using Scheduled Partial Payments (SPP). If you return early, update your dates and per diem and attach a zero-balance lodging folio.' +
      (a.transport === POV ? " Enter outbound and return POV mileage on their separate travel dates." : "") + "</p></div>";
    html += authChoice("review", "6. Final review", [REVIEW_OK, REVIEW_CHANGES]);
    if (a.review === REVIEW_OK) html += "<p>Your review is complete. Submit the authorization in DTS when you are ready.</p>";
    if (a.review === REVIEW_CHANGES) html += "<p>Use the progress stepper above to return to the step you want to change.</p>";
    return html;
  }

  function renderAuth() {
    var ready = authReady();
    var html = '<section class="section"><div class="section-head"><h2>Authorization Wizard</h2><button type="button" class="btn" data-action="auth-reset">Start Over / Reset</button></div>';
    html += authStepper();
    if (state.changed) html += '<p class="muted">Later steps now reflect your updated answers. If a later answer no longer applies, you will need to answer that step again.</p>';
    html += "</section>";
    html += '<section class="section"><h2>' + (state.step + 1) + ". " + esc(STEPS[state.step].group) + " — " + esc(STEPS[state.step].title) + "</h2>";
    html += authStepContent();
    if (state.step > 0 || ready) html += '<hr class="divider">';
    html += '<div class="nav-row">';
    if (state.step > 0) html += '<button type="button" class="btn" data-action="auth-back">Back</button>';
    if (ready) {
      if (state.step < STEPS.length - 1) html += '<button type="button" class="btn btn-primary" data-action="auth-continue">Continue to ' + esc(STEPS[state.step + 1].title) + "</button>";
      else html += '<button type="button" class="btn btn-primary" data-action="tab" data-tab="Reference Library">Go to Reference Library</button>';
    }
    html += "</div></section>";
    return html;
  }

  function vTaxText() {
    if (vMixed()) return "Mixed CONUS and OCONUS lodging tax: claim CONUS hotel taxes separately as a non-mileage expense. Keep foreign OCONUS hotel taxes inside the daily lodging rate.";
    if (vForeign()) return "Foreign OCONUS lodging tax: combine the lodging tax, including any VAT charged on the room, with the daily lodging cost in the Per Diem module. Do not also claim it as a separate expense. The combined amount counts against the foreign lodging allowance.";
    return "CONUS lodging tax: enter the room cost in the Per Diem module and claim the lodging tax separately in Expenses as Lodging Tax (CONUS/Non-Foreign).";
  }

  function voucherChecks() {
    var v = state.v;
    var checks = [];
    if (v.transport === V_AIR) checks.push({
      from: "From: Air", title: "Air travel",
      items: [
        "Attach the final airline ticket or receipt to the airfare expense. A reservation or itinerary alone is not proof of payment.",
        "If airfare was paid by a Centrally Billed Account (CBA), do not claim it again as your own expense.",
        "Claim allowable baggage, airport parking, shuttle, or taxi costs, and attach receipts for individual expenses of $75 or more."
      ]
    });
    if (vRental()) checks.push({
      from: "From: Rental Car", title: "Rental car",
      items: [
        "Attach the final itemized rental receipt showing payment and a zero balance. The pickup agreement is not the final receipt.",
        "Prepaid refueling is not reimbursable. Return the car with the same fuel level and claim actual fuel or charging, plus official tolls and parking (JTR 020209, Table 2-8).",
        vForeign()
          ? "OCONUS insurance: the U.S. Government Rental Car Agreement includes LDW/CDW and liability coverage, so decline extra insurance. If the rental location does not participate, insurance is reimbursable only when foreign law requires it. Confirm the contract shows the government rate."
          : "CONUS insurance: the U.S. Government Rental Car Agreement already includes LDW/CDW and liability coverage. Do not accept or claim extra insurance.",
        "Compact is the standard vehicle size unless your Authorizing Official approved a larger vehicle. A rental toll transponder is reimbursable only if the Authorizing Official approved it."
      ]
    });
    if (vPov()) checks.push({
      from: v.transport === V_POV_CHANGE ? "From: POV Mode Change" : "From: POV", title: "POV mileage",
      items: [
        "2026 TDY car mileage: $0.76 per mile for travel on or after July 1, 2026; $0.725 per mile from January 1 through June 30, 2026. Use the rate for the date you traveled, and do not claim POV fuel separately.",
        "Enter outbound mileage on your departure date and return mileage on your return date. Never put both legs on the departure date.",
        v.transport === V_POV_CHANGE
          ? "POV was not on your authorization. Explain the transportation mode change and get Authorizing Official approval. Remove any unused transportation estimates. If driving for personal convenience cost more than the government-procured airfare, reimbursement may be limited to the constructed cost."
          : "Confirm the POV mileage carried over from your authorization and update it to the official mileage actually traveled.",
        "A Constructed Travel Worksheet (CTW) is required when constructed travel rules apply, generally above 400 miles one way or 800 miles round trip. DTS does not require one for 400 miles or less one way or 800 miles or less round trip (JTR 020210). If DTS prompts for a CTW, attach it before signing."
      ]
    });
    if (v.transport === V_GOV) checks.push({
      from: "From: Government Vehicle", title: "Government vehicle or passenger",
      items: [
        "Do not claim POV mileage for riding as a passenger. Remove any transportation estimates that did not occur. Claim only allowable official expenses you paid yourself."
      ].concat(v.gov === V_GOV_NONE ? ["The fleet card or your unit covered the government vehicle costs. Do not claim those costs again on your voucher."] : [])
    });
    if (v.transport === V_GOV && v.gov === V_GOV_FUEL) checks.push({
      from: "From: GOV Fuel", title: "Government vehicle fuel",
      items: [
        "Enter each fuel purchase in DTS under Government Automobile — GOV Auto – Fuel/Oil/Charging. Do not claim it as POV mileage or rental car fuel.",
        "The JTR allows reimbursement for gas and oil used in a government automobile. If the fleet card was not accepted or available, for example because it only works at Esso or on post, claim the fuel you paid for with your GTC or personal funds.",
        "Attach the itemized fuel receipt, even if the purchase was under $75. The JTR receipt threshold is $75, but units and Authorizing Officials commonly require fuel receipts. Add a note explaining why the fleet card could not be used.",
        "If you also paid official tolls or approved parking for the government vehicle, claim those as separate expenses."
      ].concat(vForeign() ? ["Claim Foreign Currency Conversion Fees for official fuel purchases in foreign currency, including purchases made after crossing into another country."] : [])
    });
    if (v.transport === V_GOV && v.gov === V_GOV_TOLL) checks.push({
      from: "From: GOV Tolls / Parking", title: "Government vehicle tolls and parking",
      items: [
        "Enter official tolls in DTS under Transportation Expenses — Bridge, Road, or Tunnel Tolls (Not High Occ Toll Lanes).",
        "Enter parking under Government Automobile — GOV Auto – Parking Fees. Parking is reimbursable when your Authorizing Official authorizes or approves it.",
        "Attach receipts for individual expenses of $75 or more, and any smaller receipts your unit requires."
      ].concat(vForeign() ? ["Claim Foreign Currency Conversion Fees and any official cross-border tolls or road vignettes you paid yourself."] : [])
    });
    if (v.lodging === V_NONE) {
      checks.push({ from: "From: No Lodging", title: "No lodging", items: ["Set lodging to $0 and remove any lodging or lodging tax estimates. Do not claim lodging reimbursement."] });
    } else if (v.lodging === V_GOV_FREE) {
      checks.push({ from: "From: No-Cost Quarters", title: "Government quarters at no cost", items: ["Government quarters were provided at no cost to you. Set lodging to $0 and remove any lodging or lodging tax estimates. Do not claim lodging reimbursement, and do not treat the stay as a GTC lodging charge."] });
    } else if (v.lodging) {
      checks.push({
        from: v.lodging === V_DOD ? "From: Government-Arranged Lodging" : v.lodging === V_HOTEL ? "From: Commercial Hotel" : "From: Missing Receipt",
        title: "Lodging receipt",
        items: [
          "Every lodging expense needs an itemized receipt showing a zero balance, regardless of amount (JTR 010301-A). A booking confirmation or credit card statement is not a valid lodging receipt."
        ].concat(v.lodging === V_DOD ? ["This stay was arranged outside DTS and charged to your GTC. Keep lodging reimbursement on, match the folio rate, and include the lodging charge in Split Disbursement."] : [])
          .concat(vMulti() ? ["Collect one itemized zero-balance hotel folio for EACH hotel or stop where you paid for lodging. Match each folio to the exact dates you stayed there, with no overlapping or missing nights."] : [])
          .concat(["Remove personal charges, such as minibar items, from the amount you claim."])
          .concat(v.cna === V_CNA_YES ? ["Attach the Certificate of Non-Availability (CNA) and confirm its number is recorded in DTS."] : [])
      });
    }
    if (!vZeroLodging() && v.lodging && !vMixed()) checks.push({
      from: vForeign() ? "From: OCONUS" : "From: CONUS",
      title: vForeign() ? "Foreign lodging tax" : "Domestic lodging tax",
      items: [vTaxText()].concat(vForeign() ? ["If part of your trip was in a non-foreign OCONUS area, such as Alaska, Hawaii, or Puerto Rico, claim lodging tax for those nights separately, as in CONUS."] : [])
    });
    if (vForeign()) checks.push({
      from: "From: OCONUS", title: "Foreign expenses",
      items: [
        "Claim foreign currency conversion fees and GTC foreign transaction fees on official expenses. Travelers in Europe often forget these.",
        "Enter foreign expenses in U.S. dollars using the exchange rate you actually received. Do not claim VAT or other taxes that were refunded or waived, and do not claim the same tax twice."
      ].concat(vRental() || vPov() ? ["Claim official tolls, European road vignettes, and parking. Keep receipts for each individual expense of $75 or more."] : ["Claim allowable official tolls and parking only if you paid them yourself."])
        .concat(v.location === V_OCONUSN || vMixed() ? [
          "Foreign Currency Conversion Fees: check every currency you used, for example euros (EUR), Polish złoty (PLN), and British pounds (GBP). Claim the conversion or foreign transaction fees for official expenses in each currency, and convert each expense using the actual rate charged."
        ].concat(vRental() || vPov() ? ["Cross-border driving: check tolls and road vignettes for every country you entered. Confirm that a rental car was authorized for cross-border travel, and claim only official tolls, vignettes, and parking."] : ["If you paid official tolls or cross-border travel costs while moving between countries, claim each allowable expense once."]) : [])
        .concat(["If a receipt is in another language, make sure your reviewer can understand it; your organization may require a translation."])
    });
    if (v.lodging === V_MISSING) checks.push({
      from: "From: Missing Receipt", title: "Missing receipt",
      items: [
        "First, contact the vendor and request a duplicate receipt.",
        "For a missing lodging folio, contact the hotel for a duplicate itemized zero-balance folio. Do not substitute a general missing receipt statement or a card statement. JTR 010301 does not allow a lost receipt statement to replace the hotel receipt for lodging booked through an online booking tool. If the hotel cannot provide a duplicate, ask your Authorizing Official or DTS administrator before submitting; DFAS has a separate Statement in Lieu of Acceptable Lodging Receipt for cases your organization accepts.",
        "For another lost receipt, after trying to get a duplicate, attach a statement explaining how the receipt was lost and containing the same information as the lost receipt (JTR 010301-B). Use your organization's required form."
      ].concat(v.missing === V_MISS_RENTAL ? ["Ask the rental company for the final paid invoice. A rental agreement or estimate does not replace it."] : [])
    });
    if (v.outcome === V_EARLY) checks.push({
      from: "From: Early Return", title: "Early return",
      items: ["Remove estimated expenses for the days you did not travel.", vZeroLodging() ? "Attach your course completion certificate, amended orders, or other proof of the early return." : "Attach your course completion certificate, amended orders, or other proof of the early return, along with the final zero-balance lodging folio."]
    });
    if (v.outcome === V_EXT) checks.push({
      from: "From: Changed Dates", title: "Extended or changed trip",
      items: ["Update each expense to the actual date and amount. Keep documentation of the Authorizing Official's approval for the extension, and explain any cost that exceeds the authorization."]
    });
    if (v.outcome === V_RET) checks.push({
      from: "From: Returned Voucher", title: "Returned voucher",
      items: ["Match each correction to the reviewer's comments. Replace invalid receipts on the specific expense entries rather than combining unrelated receipts into one attachment."]
    });
    if (v.outcome === V_CHANGE) checks.push({
      from: "From: Changed Stops", title: "Changed or added stops",
      items: ["Remove estimated expenses for locations you did not visit. Enter expenses on the dates you were at each actual location, and keep documentation of the Authorizing Official's approval for the changed route."]
    });
    if (v.length === V_LONG) checks.push({
      from: "From: Extended TDY", title: "Long TDY",
      items: ["Collect receipts for the entire trip, including periods covered by Scheduled Partial Payments. Do not enter the same expense twice."]
    });
    return checks;
  }

  function voucherMoney() {
    var v = state.v;
    var gtc = [];
    var bank = [];
    if (v.lodging === V_DOD) gtc.push("Government-arranged lodging charged to your GTC, including any lodging tax that appears on the folio");
    else if (vHasLodging()) gtc.push(vMixed() ? "Lodging at every stop: CONUS lodging and separate CONUS lodging tax, plus foreign lodging including foreign lodging tax, if charged to your GTC" : vForeign() ? "Lodging, including foreign lodging tax, if charged to your GTC" : "Lodging and separate CONUS lodging tax, if charged to your GTC");
    if (v.lodging === V_MISSING && !vHasLodging()) gtc.push("Any lodging or other expense charged to your GTC");
    if (vRental()) gtc.push("Rental car, fuel or charging, tolls, and parking charged to your GTC");
    if (v.transport === V_GOV && v.gov === V_GOV_FUEL) gtc.push("GOV fuel charged to the GTC, plus any GOV tolls or parking charged to the GTC");
    if (v.transport === V_GOV && v.gov === V_GOV_TOLL) gtc.push("GOV tolls and parking charged to the GTC");
    if (v.transport === V_AIR) gtc.push("Airfare charged to your individual GTC (IBA), plus baggage and airport costs charged to your GTC");
    if (vForeign()) gtc.push("Foreign currency conversion fees charged to your GTC");
    if (v.meals === V_FULL || v.meals === V_PMR || v.meals === V_GMR) gtc.push("Meals you paid for with your GTC: add these under Additional Payment Paid to GTCC");
    if (v.meals !== V_IE) bank.push("Remaining M&IE not used for GTC charges");
    else bank.push("Remaining incidental expenses allowance not used for GTC charges");
    if (vPov()) bank.push("POV mileage reimbursement, unless part of it must repay GTC charges");
    bank.push("Allowable expenses you paid out of pocket");
    return { gtc: gtc, bank: bank };
  }

  function voucherAttachments() {
    var v = state.v;
    var attachments = ["Orders or authorization, and any approved amendments."];
    if (vMulti() && !vZeroLodging() && v.lodging) {
      if (v.lodging === V_HOTEL || v.lodging === V_DOD || v.missing === V_MISS_LODGING) {
        attachments.push(v.missing === V_MISS_LODGING
          ? "All itemized zero-balance lodging folios, one per stop or hotel, including a duplicate folio from the hotel for the missing receipt. Match each folio to the exact dates stayed."
          : "All itemized zero-balance hotel or government-arranged lodging folios, one per stop or hotel, matching the exact dates stayed.");
      } else {
        attachments.push("If you used lodging at any stop, all itemized zero-balance lodging folios, one per stop or hotel, matching the exact dates stayed.");
      }
    } else {
      if (v.lodging === V_HOTEL || v.lodging === V_DOD) attachments.push(v.lodging === V_HOTEL ? "Itemized zero-balance hotel folio." : "Itemized zero-balance receipt for government-arranged lodging charged to your GTC.");
      if (v.lodging === V_MISSING && v.missing === V_MISS_LODGING) attachments.push("Duplicate itemized zero-balance lodging folio from the hotel.");
    }
    if (v.outcome === V_CHANGE) attachments.push("Amended orders or documentation of the Authorizing Official's approval for the changed or added stops.");
    if (v.cna === V_CNA_YES) attachments.push("Certificate of Non-Availability (CNA).");
    if (vRental()) attachments.push(v.missing === V_MISS_RENTAL ? "Duplicate final itemized rental car receipt, or an accepted lost receipt statement if the rental company cannot provide one." : "Final itemized rental car receipt showing a zero balance.");
    if (v.transport === V_GOV && v.gov === V_GOV_FUEL) attachments.push("Itemized GOV Fuel Receipt for each fuel purchase, including purchases under $75 if required by your unit.");
    if (v.transport === V_GOV && v.gov === V_GOV_TOLL) attachments.push("GOV toll and parking receipts for individual expenses of $75 or more, plus any smaller receipts required by your unit.");
    if (v.transport === V_AIR) attachments.push("Final airline ticket or receipt, if required for the airfare.");
    attachments.push("Receipts for each other individual expense of $75 or more, attached to the corresponding expense.");
    if (v.lodging === V_MISSING && v.missing === V_MISS_OTHER) attachments.push("Duplicate receipt or lost receipt statement for the other expense of $75 or more.");
    if (v.transport === V_POV_CHANGE) attachments.push("Constructed Travel Worksheet (CTW) when required, and documentation of approval for the transportation mode change.");
    if (v.transport === V_POV) attachments.push("Constructed Travel Worksheet (CTW), if DTS requires one or your Authorizing Official requested it.");
    if (v.outcome === V_EARLY) attachments.push("Course completion certificate, amended orders, or other documentation showing the early return.");
    if (v.outcome === V_EXT) attachments.push("Documentation of the approved extension or changed dates.");
    if (v.outcome === V_RET) attachments.push("Corrected documents requested in the reviewer's comments.");
    return attachments;
  }

  function voucherFlags() {
    var v = state.v;
    var flags = [];
    if (v.transport === V_GOV && v.gov === V_GOV_FUEL) flags.push({
      name: "GOV FUEL JUSTIFICATION",
      note: "Add this explanation to the government vehicle fuel expense. If you paid out of pocket, change the payment method in the text.",
      template: "GOV fleet fuel card is restricted to Esso / on-post stations and was not accepted along the TDY route. Purchased fuel on GTC for official mission travel; itemized receipt attached."
    });
    if (v.outcome === V_CHANGE) flags.push({
      name: "ITINERARY / LOCATION CHANGE",
      note: "Explain the mission-directed change in route or location. Use this text for the itinerary or location flag that DTS displays.",
      template: "Mission requirements directed a change to my authorized itinerary from [AUTHORIZED LOCATIONS] to [ACTUAL LOCATIONS] on [DATES]. The change was approved by [AO NAME] on [DATE]. The voucher lists each actual TDY location and the per diem and expenses for the dates I stayed there."
    });
    if (v.transport === V_POV_CHANGE) flags.push({
      name: "TRANSPORTATION MODE CHANGE",
      note: "Explain why you drove instead of using the authorized mode. Attach a CTW if required.",
      template: "I traveled by privately owned vehicle instead of the transportation mode on my authorization because [REASON]. The change was approved by [AO NAME] on [DATE]. A Constructed Travel Worksheet is attached if required."
    });
    if (v.outcome === V_EARLY || v.outcome === V_EXT) flags.push({
      name: "COST / DATE DIFFERENCE",
      note: "Use this if DTS flags a difference in dates or costs, including an expense that exceeds the authorization.",
      template: v.outcome === V_EARLY
        ? "I returned early on [DATE] because [REASON]. The voucher reflects my actual travel dates, lodging nights, and expenses. Supporting documentation is attached."
        : "My trip dates changed to [DATES] because [REASON], with approval from [AO NAME]. The voucher reflects my actual dates and expenses, including any costs that exceeded the original authorization."
    });
    if (v.lodging === V_NONE) flags.push({
      name: "LODGING NOT USED",
      note: "Explain why no lodging is claimed.",
      template: "No lodging was used or claimed during this TDY because [FIELD CONDITIONS OR OTHER REASON]. Lodging is recorded as $0."
    });
    if (v.lodging === V_GOV_FREE) flags.push({
      name: "LODGING NOT USED",
      note: "Explain that government quarters were provided at no cost to the traveler.",
      template: "Government quarters were provided at no cost to the traveler. No lodging reimbursement is claimed, and lodging is recorded as $0."
    });
    if (v.lodging === V_DOD) flags.push({
      name: "LODGING NOT USED / DID NOT BOOK IN DTS",
      note: "Use this if DTS flags lodging because the stay was arranged outside DTS. The lodging was still charged to your GTC.",
      template: "Government lodging was arranged directly by the unit/installation (e.g., DoD lodging / billeting block) outside DTS and was paid via GTC; itemized zero-balance receipt is attached."
    });
    if (v.cna === V_CNA_YES) flags.push({
      name: "DOD LODGING NOT AVAILABLE",
      note: "Include the CNA number in DTS and attach the certificate.",
      template: "DoD lodging was not available. Certificate of Non-Availability number: [CNA NUMBER]. I used commercial lodging and attached the Certificate of Non-Availability."
    });
    if (v.outcome === V_RET) flags.push({
      name: "APPROVAL AFTER TRIP START DATE",
      note: "Use only if the authorization was approved after travel began. Include both the AO Name and the Date of Oral Approval.",
      template: "Travel began before the authorization was approved in DTS. [AO NAME] gave oral approval on [DATE] because [REASON]."
    });
    if (v.outcome === V_RET) flags.push({
      name: "RETURNED / REJECTED VOUCHER RESUBMISSION",
      note: "Address each reviewer comment before resubmitting the same voucher.",
      template: "I corrected this voucher in response to the reviewer's comment: [REVIEWER COMMENT]. Correction made: [CORRECTION]. Supporting proof is attached: [DOCUMENT]."
    });
    if (v.lodging === V_MISSING) flags.push({
      name: "MISSING RECEIPT",
      note: "Use only if you are submitting an allowed lost receipt statement.",
      template: "I lost the receipt for [EXPENSE] on [DATE] in the amount of [AMOUNT]. The receipt was lost because [CIRCUMSTANCES]. I requested a duplicate from the vendor but could not obtain one."
    });
    return flags;
  }

  function itineraryItems() {
    var v = state.v;
    var out = ["File your voucher within 5 working days after returning from TDY. DTS carries estimates over from the authorization, so replace them with actual dates and costs."];
    if (vMulti() || v.outcome === V_CHANGE) out.unshift("Before editing Per Diem Entitlements, update the DTS Itinerary with every TDY location and its arrival and departure dates. Enter each city and state or country, or select [OTHER] if the location is unlisted and verify the rate. DTS will then pull the correct daily lodging and M&IE rate for each night.");
    if (v.outcome === V_CHANGE) out.push("Confirm your Authorizing Official approved the changed or added stops, and keep the amended orders or other approval documentation.");
    if (v.outcome === V_CHANGE && (v.location === V_CONUS1 || v.location === V_OCONUS1)) out.push("If you stayed at more than one location, select the matching Multi-Stop option under Locations Stayed.");
    if (v.outcome === V_SAME) out.push("Confirm the departure date, return date, and TDY locations on the Itinerary screen match your actual trip.");
    if (v.outcome === V_EARLY) out.push("First, use Edit Itinerary to update your departure and return dates and remove per diem for days after you returned. Attach your course certificate or amended orders and, if you used lodging, the zero-balance folio.");
    if (v.outcome === V_EXT) out.push("Use Edit Itinerary to enter the actual dates and locations. Confirm the extension was approved by your Authorizing Official, and be prepared to explain any expense that exceeds the authorization.");
    if (v.outcome === V_RET) out.push("Before editing, open the returned voucher and read the reviewer's comments in the Digital Signature and Document History (audit trail) sections. Correct that same voucher, then sign and resubmit it. Do not create a duplicate voucher.");
    if (v.length === V_LONG) out.push("For TDY longer than 45 days, Scheduled Partial Payments (SPP) are made every 30 days. On the final voucher, review previous SPPs and advances so you are not paid twice.");
    if (v.length === V_STD) out.push("Scheduled Partial Payments do not apply to a standard TDY of 45 days or less. Submit one final voucher after return.");
    if (v.location) out.push(vZeroLodging() ? "No lodging tax applies." : vTaxText());
    return out;
  }

  function voucherStepContent() {
    var v = state.v;
    var ready = vReady();
    var html = "";
    var money = voucherMoney();

    if (state.vStep === 0) {
      html += vChoice("outcome", "1a. Trip Outcome", [V_SAME, V_EARLY, V_EXT, V_CHANGE, V_RET]);
      html += vChoice("location", "1b. Locations Stayed", [V_CONUS1, V_CONUSN, V_OCONUS1, V_OCONUSN, V_MIXED]);
      html += vChoice("length", "1c. Trip Length", [V_STD, V_LONG]);
      if (ready) html += resultCard("Deadline & itinerary actions", itineraryItems(), ["guide3", "jtr"]);
      return html;
    }

    if (state.vStep === 1) {
      html += '<p class="muted">Based on Step 1: ' + esc(v.outcome) + " · " + esc(v.location) + " · " + esc(v.length) + "</p>";
      html += vChoice("transport", "2a. How did you actually travel?", [V_AIR, V_RENT, V_POV, V_POV_CHANGE, V_GOV]);
      if (v.transport === V_GOV) html += vChoice("gov", "Did you pay for GOV fuel, tolls, or parking on your GTC (or out of pocket)?", [V_GOV_NONE, V_GOV_FUEL, V_GOV_TOLL]);
      html += vChoice("lodging", "2b. Lodging & Receipts Situation", [V_HOTEL, V_DOD, V_GOV_FREE, V_NONE, V_MISSING]);
      if (v.lodging === V_MISSING) html += vChoice("missing", "Which receipt is missing?", [V_MISS_LODGING].concat(vRental() ? [V_MISS_RENTAL] : []).concat([V_MISS_OTHER]));
      if (vNeedsCna()) html += vChoice("cna", "Did DoD lodging issue a Certificate of Non-Availability (CNA)?", [V_CNA_YES, V_CNA_NO]);
      if (ready) {
        var checks = voucherChecks();
        if (checks.length > 0) {
          html += '<div class="section"><h2>JTR Receipt &amp; Pitfall Checklist</h2>';
          checks.forEach(function (c) {
            html += '<div class="panel"><div class="btn-row"><span class="question-title">' + esc(c.title) + '</span><span class="badge">' + esc(c.from) + "</span></div>" + bullets(c.items) + "</div>";
          });
          if (vMixed() && !vZeroLodging()) {
            html += '<div class="two-col"><div class="section"><h2>CONUS hotel taxes</h2><p>Claim CONUS hotel taxes separately in Expenses as a non-mileage expense: Lodging Tax (CONUS/Non-Foreign). Enter only the room cost in Per Diem.</p></div>';
            html += '<div class="section"><h2>Foreign OCONUS hotel taxes</h2><p>Keep foreign OCONUS hotel taxes inside the daily lodging rate in Per Diem. Do not claim them again as a separate expense.</p></div></div>';
          }
          html += "<p>General rule: attach a receipt for every lodging expense and every individual expense of $75 or more (JTR 010301-A). Attach each receipt to its corresponding expense.</p>";
          html += linkCards(["validReceipt"].concat(vPov() ? ["mileage", "ctw"] : []).concat(vRental() ? ["rental"] : []));
          html += "</div>";
        }
      }
      return html;
    }

    if (state.vStep === 2) {
      html += '<p class="muted">Based on earlier steps: ' + esc(v.outcome) + " · " + esc(v.location) + " · " + esc(v.lodging) + "</p>";
      html += vChoice("meals", "3. Actual Meals on TDY", [V_FULL, V_PMR, V_IE, V_GMR]);
      if (ready) {
        var adj = [];
        if (v.outcome === V_EARLY) adj.push("You returned early. Adjust daily per diem to your actual return date and remove per diem and lodging for later days.");
        if (v.outcome === V_EXT) adj.push("Your dates changed. Adjust daily per diem to cover only your actual approved travel dates and locations.");
        if (v.outcome === V_RET) adj.push("Compare the per diem entries with the reviewer's comments and correct any differences.");
        if (v.outcome === V_CHANGE) adj.push("Your stops changed. Remove per diem entries for locations you did not visit and use the rates for each actual TDY location and date.");
        if (v.outcome === V_SAME) adj.push("Replace the estimated per diem carried over from your authorization with your actual lodging costs.");
        if (v.lodging === V_NONE) adj.push("Set lodging to $0 for every night. If you were under field conditions, confirm with your Authorizing Official which meal and incidental rates apply.");
        else if (v.lodging === V_GOV_FREE) adj.push("Government quarters were provided at no cost. Set lodging to $0 for every night and do not claim lodging reimbursement.");
        else if (v.lodging === V_DOD) adj.push("Keep lodging reimbursement on. Match the number of lodging nights and each daily lodging cost to the itemized zero-balance receipt for the government-arranged stay charged to your GTC.");
        else if (v.lodging === V_MISSING && v.missing !== V_MISS_LODGING) adj.push("If you used lodging, enter the actual nights and daily costs from your itemized zero-balance folio. If you did not use lodging, set lodging to $0.");
        else adj.push(v.missing === V_MISS_LODGING ? "Enter lodging nights and daily costs only after obtaining a duplicate itemized zero-balance folio from the hotel." : "Match the number of lodging nights and each daily lodging cost to your itemized zero-balance folio.");
        if (!vZeroLodging()) adj.push(vTaxText());
        if (vForeign()) adj.push("Use the foreign per diem rates for your location and dates. If you stayed in government quarters on a U.S. installation OCONUS, check whether DTS applied the reduced OCONUS incidental amount and confirm it with your Authorizing Official.");
        if (v.length === V_LONG) adj.push("Check per diem across the full trip, including any changes in monthly foreign rates or seasonal rates.");
        if (vMulti() || v.outcome === V_CHANGE) {
          html += '<div class="callout info"><h3>JTR Multi-Location Per Diem</h3><p>Verify each stop in Per Diem Entitlements so DTS applies the right TDY location rate for each night (JTR 020310). Per diem is based on the official TDY location or stopover point.</p><p>On travel days between stops, use the rate for the TDY location where you arrive and stay that night. If you made an official stopover, check the stopover rate. The 75% rule applies to the first and last days of the trip, not normally to travel between TDY stops. On the final return day home, M&amp;IE is 75% of the last TDY location\'s rate.</p></div>';
        }
        html += resultCard("Adjust per diem to your actual trip", adj, [vForeign() ? "perDiem" : "rates"]);
        if (v.meals) {
          html += resultCard(V_MEALS[v.meals], [
            v.meals === V_FULL ? "Use the full locality M&IE rate for intermediate days when no government meals were provided or available. Government quarters alone do not reduce your meal rate."
              : v.meals === V_PMR ? "Use the Proportional Meal Rate for days when one or two meals were provided or government meals were available as directed. PMR averages the Government Meal Rate and the locality meal rate, plus incidentals."
              : v.meals === V_IE ? "Use Incidental Expenses only for intermediate days when all three meals were provided at no cost."
              : "Use the Government Meal Rate when all three meals were available at a government dining facility and your orders directed you to use it.",
            "Review each day separately if meals differed during the trip."
          ], ["meals"]);
        }
        html += '<div class="callout info"><h3>First &amp; Last Travel Day (75% M&amp;IE)</h3><p>The first and last travel days are normally 75% of M&amp;IE, regardless of the meal rate used on intermediate days. Do not upload individual meal receipts for M&amp;IE; meal receipts are not required.</p><p>DTMO Meal Rates: ' + sourceLink("meals") + "</p></div>";
      }
      return html;
    }

    if (state.vStep === 3) {
      html += '<p class="muted">Based on earlier steps: ' + esc(v.transport) + " · " + esc(v.lodging) + "</p>";
      html += vChoice("payment", "4. GTC & Split Disbursement Check", money.gtc.length > 0 ? [V_GTC, V_EFT, V_UNSURE] : [V_EFT, V_GTC, V_UNSURE]);
      if (ready) {
        html += "<p>Split disbursement is mandatory for all undisputed official expenses charged to your GTC. Payment depends on how you actually paid.</p>";
        html += '<div class="two-col"><div class="section"><h2>Split Disbursement to GTC</h2>' +
          (money.gtc.length > 0 ? bullets(money.gtc) : "<p>Your selections do not indicate GTC charges. Send money to your GTC only for official expenses you actually charged to it.</p>") +
          '</div><div class="section"><h2>EFT to Personal Bank</h2>' + bullets(money.bank) + "</div></div>";
        if (v.transport === V_AIR) html += "<p>Airfare paid by a Centrally Billed Account (CBA) is paid by the government. Do not send that amount to your GTC or your personal bank.</p>";
        if (vMulti() || v.outcome === V_CHANGE) {
          html += "<p>" + esc(vForeign()
            ? "Check your GTC statement for the amounts posted in USD. Total all hotel, rental car, and airfare charges across every stop, plus foreign currency conversion fees, and include the outstanding official amount in Split Disbursement. Wait for foreign charges in every currency to post so a conversion difference does not leave an unpaid GTC balance."
            : "Check your GTC statement for the amounts posted in USD. Total all hotel, rental car, and airfare charges across every stop and include the outstanding official amount in Split Disbursement.") + "</p>";
        }
        if (v.length === V_LONG) html += "<p>Account for Scheduled Partial Payments and advances already received before setting the final disbursement.</p>";
        html += '<div class="callout warning"><h3>Check the split before signing</h3><p>Sending too little to your GTC can leave an unpaid balance and make your card delinquent. Sending too much creates a credit balance on the card. Use Adjust Disbursements in DTS to match the outstanding official GTC charges for this trip.</p></div>';
        if (v.payment === V_GTC) html += "<p>Confirm that the net amount to your GTC matches the official charges still owed on your GTC statement. " + (v.outcome === V_EARLY ? "Because you returned early, check that the split reflects the reduced lodging and other actual charges." : "") + "</p>";
        if (v.payment === V_EFT) html += "<p>" + esc(money.gtc.length > 0 ? "Your earlier answers suggest possible GTC charges. Use EFT for the full amount only if you paid out of pocket, the government paid directly, or you already paid the GTC charges yourself. If you already paid those charges, document this in DTS as needed." : "Your selections are consistent with sending the reimbursement by EFT to your personal bank. Verify your banking information in DTS.") + "</p>";
        if (v.payment === V_UNSURE) html += "<p>Check your GTC statement and wait for all official charges to post. Compare each charge with your voucher, then return here and update this answer before signing.</p>";
        html += linkCards(["gtc", "guide3"]);
      }
      return html;
    }

    var submit = [
      "Confirm the itinerary, expenses, and per diem match your actual trip.",
      "Confirm every required attachment is linked to the correct expense.",
      "Answer every pre-audit flag and reason code that DTS displays.",
      "Verify your profile, payment accounts, and Routing List. If DTS shows PERSONAL INFO HAS CHANGED, confirm the updated information and routing list are correct.",
      v.payment === V_UNSURE ? "Do not sign yet: check your GTC statement and verify Split Disbursement first." : "Verify Split Disbursement to your GTC and EFT to your personal bank.",
      v.outcome === V_RET ? "Add a comment addressing the reviewer's return comments, then digitally sign and resubmit the same voucher." : "Digitally sign and submit the voucher in DTS."
    ];
    html += '<div class="summary-grid">';
    [
      ["Trip outcome", v.outcome], ["Location", v.location], ["Trip length", v.length],
      ["Transportation", v.transport], ["Lodging", v.lodging + (v.missing ? " · " + v.missing : "")],
      ["Meals", V_MEALS[v.meals] || ""], ["Payment", v.payment]
    ].forEach(function (pair) {
      html += '<div class="summary-item"><div class="caption">' + esc(pair[0]) + "</div><div>" + esc(pair[1]) + "</div></div>";
    });
    html += "</div>";
    html += '<div class="section"><h2>Required Attachments</h2>' + bullets(voucherAttachments()) + "</div>";
    var flags = voucherFlags();
    html += '<div class="section"><h2>Voucher Pre-Audit Flags &amp; Copyable Justification Templates</h2>';
    if (flags.length > 0) {
      html += "<p>Copy a template into DTS and replace the bracketed placeholders there. DTS may use slightly different flag names; answer the flags it displays.</p>";
      flags.forEach(function (f, i) { html += templateBlock(f, i, "voucher-flag"); });
    } else {
      html += "<p>Your selections do not indicate any specific pre-audit flags. Still answer any flags DTS displays on your voucher.</p>";
    }
    html += "</div>";
    html += '<div class="section"><h2>Sign &amp; Submit Checklist</h2>' + numbered(submit) + linkCards(["jtr", "guide3"]) + '<p class="muted">' + esc(DISCLAIMER) + "</p></div>";
    html += vChoice("review", "5. Final review", v.payment === V_UNSURE ? [V_FIX] : [V_READY, V_FIX]);
    if (v.review === V_READY) html += "<p>Your review is complete. Submit the voucher in DTS and monitor it for approval or return.</p>";
    if (v.review === V_FIX) html += "<p>Use the progress stepper above to return to the step you need to check.</p>";
    return html;
  }

  function renderVoucher() {
    var complete = vComplete();
    var done = complete.filter(Boolean).length;
    var ready = vReady();
    var html = '<section class="section"><div class="section-head"><h2>Voucher Wizard</h2><button type="button" class="btn" data-action="voucher-reset">Start Over / Reset</button></div>';
    html += '<p class="progress-meta">Step ' + (state.vStep + 1) + " of " + V_STEPS.length + " · " + esc(V_STEPS[state.vStep].group) + "</p>";
    html += '<div class="progress-track" aria-hidden="true"><div class="progress-fill" style="width:' + ((done / V_STEPS.length) * 100) + '%"></div></div>';
    html += '<div class="step-row">';
    V_STEPS.forEach(function (s, n) {
      var accessible = vAccessible(n);
      var label = (complete[n] && n !== state.vStep && accessible ? "✓ " : "") + (n + 1) + ". " + s.title;
      html += '<button type="button" class="step-btn' + (n === state.vStep ? " is-current" : "") + '" data-action="voucher-step" data-step="' + n + '"' +
        (n !== state.vStep && !accessible ? " disabled" : "") + ">" + esc(label) + "</button>";
    });
    html += "</div>";
    if (state.vChanged) html += '<p class="muted">Later voucher steps now reflect your updated answers. If a later answer no longer applies, you will need to answer that step again.</p>';
    html += "</section>";
    html += '<section class="section"><h2>' + (state.vStep + 1) + ". " + esc(V_STEPS[state.vStep].title) + "</h2>";
    html += voucherStepContent();
    if (state.vStep > 0 || ready) html += '<hr class="divider">';
    html += '<div class="nav-row">';
    if (state.vStep > 0) html += '<button type="button" class="btn" data-action="voucher-back">Back</button>';
    if (ready) {
      if (state.vStep < V_STEPS.length - 1) html += '<button type="button" class="btn btn-primary" data-action="voucher-continue">Continue to ' + esc(V_STEPS[state.vStep + 1].title) + "</button>";
      else html += '<button type="button" class="btn btn-primary" data-action="tab" data-tab="Reference Library">Go to Reference Library</button>';
    }
    html += "</div></section>";
    return html;
  }

  function renderBefore() {
    return '<section class="section"><h2>Check your DTS profile</h2><p>Before you start your authorization, check that these are correct in your DTS profile:</p>' +
      numbered([
        "Government Travel Charge Card (number and expiration)",
        "Personal info (name, rank, organization, email and phone number)",
        "Banking/EFT (routing and account number)",
        "Approving Official (confirm the correct official is assigned to approve your travel)",
        "Routing List (verify your reviewers and approvers; routing list drift triggers PERSONAL INFO HAS CHANGED -- ROUTING LIST on almost every trip)"
      ]) +
      '<div class="callout info"><p>DTS pulls this information automatically. If anything is wrong, it can delay reservations or payments.</p></div>' +
      '<div class="btn-row"><button type="button" class="btn btn-primary" data-action="tab" data-tab="Authorization Wizard">Go to Authorization Wizard</button>' +
      '<button type="button" class="btn" data-action="tab" data-tab="Reference Library">Go to Reference Library</button></div></section>' +
      '<section class="section"><h2>Official resources</h2>' + linkCards(["dts", "jtr", "rates"]) + "</section>";
  }

  function filteredTopics() {
    var terms = state.search.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return TOPICS.filter(function (t) {
      if (state.category !== "All" && t.category !== state.category) return false;
      var haystack = (t.title + " " + t.category + " " + t.summary).toLowerCase();
      return terms.every(function (term) { return haystack.indexOf(term) !== -1; });
    });
  }

  function libraryResultsHtml() {
    var filtered = filteredTopics();
    var html = "";
    if (filtered.length > 0) {
      html += '<div class="topic-grid">';
      filtered.forEach(function (t) {
        html += '<article class="topic-card"><h3>' + esc(t.title) + '</h3><div class="category">' + esc(t.category) + "</div><p>" + esc(t.summary) +
          "</p><p>" + sourceLink(t.source) + "</p></article>";
      });
      html += "</div>";
    } else {
      html += "<p>No topics match this search and category. Try another keyword or clear the filters.</p>";
      html += '<div class="btn-row"><button type="button" class="btn" data-action="clear-filters">Clear filters</button></div>';
    }
    return html;
  }

  function renderLibrary() {
    var html = '<section class="section"><h2>Reference Library</h2><div class="library-controls">';
    html += '<label class="field">Search topics<input id="topic-search" type="search" value="' + esc(state.search) + '" placeholder="Search by title, category, or keyword"></label>';
    html += '<label class="field">Category<select id="topic-category">';
    CATEGORIES.forEach(function (c) {
      html += '<option value="' + esc(c) + '"' + (state.category === c ? " selected" : "") + ">" + esc(c) + "</option>";
    });
    html += '</select></label></div><div id="library-results">' + libraryResultsHtml() + "</div>";
    html += '<hr class="divider"><p class="caption">' + esc(DISCLAIMER) + "</p></section>";
    return html;
  }

  function refreshLibraryResults() {
    var results = document.getElementById("library-results");
    if (results) results.innerHTML = libraryResultsHtml();
  }

  function currentTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function syncThemeButton() {
    var theme = currentTheme();
    themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    themeToggle.querySelector(".theme-toggle-label").textContent = theme === "dark" ? "Light theme" : "Dark theme";
  }

  function setTab(tab) {
    if (TABS.indexOf(tab) === -1) return;
    state.tab = tab;
    state.editing = "";
    render();
  }

  function render() {
    var active = document.activeElement;
    var focusId = active && active.id;
    var selStart = active && typeof active.selectionStart === "number" ? active.selectionStart : null;
    var selEnd = active && typeof active.selectionEnd === "number" ? active.selectionEnd : null;

    document.querySelectorAll(".tab").forEach(function (btn) {
      var selected = btn.getAttribute("data-tab") === state.tab;
      btn.setAttribute("aria-selected", selected ? "true" : "false");
    });

    if (state.tab === "Before You Start") main.innerHTML = renderBefore();
    else if (state.tab === "Authorization Wizard") main.innerHTML = renderAuth();
    else if (state.tab === "Voucher Wizard") main.innerHTML = renderVoucher();
    else main.innerHTML = renderLibrary();

    if (focusId) {
      var el = document.getElementById(focusId);
      if (el) {
        el.focus();
        if (selStart != null && el.setSelectionRange) {
          try { el.setSelectionRange(selStart, selEnd); } catch (e) {}
        }
      }
    }
  }

  function copyText(text, id) {
    function done() {
      state.copiedId = id;
      render();
      window.setTimeout(function () {
        if (state.copiedId === id) {
          state.copiedId = "";
          render();
        }
      }, 1600);
    }
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish).catch(function () {
        fallbackCopy(text);
        finish();
      });
      window.setTimeout(function () {
        if (!finished) {
          fallbackCopy(text);
          finish();
        }
      }, 400);
    } else {
      fallbackCopy(text);
      finish();
    }
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(area);
  }

  document.querySelector(".tablist").addEventListener("click", function (event) {
    var btn = event.target.closest("[data-tab]");
    if (btn) setTab(btn.getAttribute("data-tab"));
  });

  themeToggle.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("dts-theme", next); } catch (e) {}
    syncThemeButton();
  });

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
      if (!document.documentElement.getAttribute("data-theme")) syncThemeButton();
    });
  }

  main.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-action");
    if (action === "tab") setTab(btn.getAttribute("data-tab"));
    else if (action === "choose") {
      var wizard = btn.getAttribute("data-wizard");
      var key = btn.getAttribute("data-key");
      var value = btn.getAttribute("data-value");
      if (wizard === "auth") updateAuth(key, value);
      else vUpdate(key, value);
      state.editing = "";
      render();
    } else if (action === "edit") {
      state.editing = btn.getAttribute("data-id");
      render();
    } else if (action === "cancel-edit") {
      state.editing = "";
      render();
    } else if (action === "auth-continue") {
      if (authComplete()[state.step] && state.step < STEPS.length - 1) {
        var n = state.step + 1;
        state.reached = Math.max(state.reached, n);
        state.step = n;
        state.editing = "";
        render();
      }
    } else if (action === "auth-back") {
      state.editing = "";
      state.step = Math.max(0, state.step - 1);
      render();
    } else if (action === "auth-step") {
      var stepN = Number(btn.getAttribute("data-step"));
      if (authAccessible(stepN) || stepN < state.step) {
        state.editing = "";
        state.step = stepN;
        render();
      }
    } else if (action === "auth-reset") {
      resetAuth();
      render();
    } else if (action === "voucher-continue") {
      if (vReady() && state.vStep < V_STEPS.length - 1) {
        var vn = state.vStep + 1;
        state.vReached = Math.max(state.vReached, vn);
        state.vStep = vn;
        state.editing = "";
        render();
      }
    } else if (action === "voucher-back") {
      state.editing = "";
      state.vStep = Math.max(0, state.vStep - 1);
      render();
    } else if (action === "voucher-step") {
      var vStepN = Number(btn.getAttribute("data-step"));
      if (vAccessible(vStepN)) {
        state.editing = "";
        state.vStep = vStepN;
        render();
      }
    } else if (action === "voucher-reset") {
      vReset();
      render();
    } else if (action === "copy") {
      copyText(btn.getAttribute("data-copy"), btn.getAttribute("data-copy-id"));
    } else if (action === "clear-filters") {
      state.search = "";
      state.category = "All";
      render();
    }
  });

  main.addEventListener("input", function (event) {
    if (event.target && event.target.id === "topic-search") {
      state.search = event.target.value;
      refreshLibraryResults();
    }
  });

  main.addEventListener("change", function (event) {
    if (event.target && event.target.id === "topic-category") {
      state.category = event.target.value;
      refreshLibraryResults();
    }
  });

  syncThemeButton();
  render();
})();

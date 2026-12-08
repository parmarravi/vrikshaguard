// State / UT reference data.
// Source: VrikshaGuard SOW §5 (statutory reference directory), with editorial flags added.
// Every entry carries a verification status. Nothing here has been legally reviewed yet.

export type DataStatus = "ward-map" | "law-reference" | "research-pending";
export type Verification = "needs-legal-review" | "flagged" | "not-researched";

export interface Law {
  title: string;
  note?: string;
}
export interface Portal {
  label: string;
  url: string;
  flag?: string;
}
export interface StateInfo {
  slug: string; // matches india-states.json
  name: string;
  kind: "State" | "Union Territory";
  laws: Law[];
  portals: Portal[];
  verification: Verification;
  editorNote?: string;
  cities: string[]; // city ids with ward maps
}

const S = (
  slug: string,
  name: string,
  kind: StateInfo["kind"],
  laws: Law[],
  portals: Portal[],
  verification: Verification,
  editorNote?: string,
  cities: string[] = []
): StateInfo => ({ slug, name, kind, laws, portals, verification, editorNote, cities });

const PENDING: Law[] = [
  {
    title: "State urban tree law not yet researched",
    note: "Central law (Indian Forest Act, 1927 and the Van (Sanrakshan Evam Samvardhan) Adhiniyam, 1980 as amended in 2023) applies to forest land. City-level rules still need to be identified.",
  },
];

export const STATES: StateInfo[] = [
  S("maharashtra", "Maharashtra", "State",
    [
      { title: "Maharashtra (Urban Areas) Protection and Preservation of Trees Act, 1975" },
      { title: "Maharashtra Felling of Trees (Regulation) Act, 1964", note: "Non-urban areas" },
    ],
    [
      { label: "Maharashtra Forest Department", url: "https://mahaforest.gov.in/" },
      { label: "BMC (Mumbai) portal", url: "https://portal.mcgm.gov.in/" },
      { label: "PMC (Pune) Tree Authority", url: "https://www.pmc.gov.in/en/d/tree" },
      { label: "NMMC (Navi Mumbai) Garden Dept", url: "https://gardennmmc.co.in/" },
    ],
    "needs-legal-review", undefined, ["mumbai", "pune"]),
  S("delhi", "Delhi (NCT)", "Union Territory",
    [{ title: "Delhi Preservation of Trees Act (DPTA), 1994", note: "Administered by the Forest Department's Tree Officers, not the municipal corporation" }],
    [
      { label: "Delhi e-Forest tree portal (DPTA)", url: "https://dpta.eforest.delhi.gov.in/" },
      { label: "Dept. of Forests & Wildlife, GNCTD", url: "https://forest.delhigovt.nic.in/" },
    ],
    "needs-legal-review", undefined, ["delhi"]),
  S("karnataka", "Karnataka", "State",
    [{ title: "Karnataka Preservation of Trees Act, 1976" }],
    [
      { label: "Karnataka Forest Department", url: "https://aranya.gov.in/" },
      { label: "BBMP tree-cutting portal", url: "https://site.bbmp.gov.in/treecutting/", flag: "May be outdated: BBMP was restructured under the Greater Bengaluru Authority in 2025" },
    ],
    "flagged", "Bengaluru's civic body changed in 2025. Portal links and the responsible authority need re-checking.", ["bengaluru"]),
  S("tamil-nadu", "Tamil Nadu", "State",
    [
      { title: "Tamil Nadu Hill Areas (Preservation of Trees) Act, 1955", note: "Hill areas only" },
      { title: "Tamil Nadu Timber Transit Rules", note: "Timber transport, not urban tree protection" },
    ],
    [
      { label: "Tamil Nadu Forest Department", url: "https://www.forests.tn.gov.in/" },
      { label: "Greater Chennai Corporation", url: "https://www.chennaicorporation.gov.in/" },
    ],
    "flagged", "No dedicated urban tree-preservation act identified. Chennai's protection rests on municipal rules and court orders."),
  S("telangana", "Telangana", "State",
    [{ title: "Water, Land and Trees Act (WALTA), 2002", note: "Andhra Pradesh law adopted by Telangana" }],
    [
      { label: "Telangana Forest Department", url: "https://forests.telangana.gov.in/" },
      { label: "GHMC Hyderabad", url: "https://www.ghmc.gov.in/" },
    ],
    "needs-legal-review"),
  S("andhra-pradesh", "Andhra Pradesh", "State",
    [{ title: "Andhra Pradesh Water, Land and Trees Act (WALTA), 2002" }],
    [{ label: "AP Forest Department", url: "https://forests.ap.gov.in/" }],
    "needs-legal-review"),
  S("gujarat", "Gujarat", "State",
    [
      { title: "Saurashtra Felling of Trees (Infliction of Punishment) Act, 1951" },
      { title: "Gujarat municipal corporation acts", note: "City-level rules" },
    ],
    [
      { label: "Gujarat Forest Department", url: "https://forests.gujarat.gov.in/" },
      { label: "Ahmedabad Municipal Corporation", url: "https://ahmedabadcity.gov.in/" },
    ],
    "needs-legal-review"),
  S("west-bengal", "West Bengal", "State",
    [{ title: "West Bengal Trees (Protection and Conservation in Non-Forest Areas) Act, 2006" }],
    [
      { label: "West Bengal Forest Department", url: "https://www.westbengalforest.gov.in/" },
      { label: "Kolkata Municipal Corporation", url: "https://www.kmcgov.in/" },
    ],
    "needs-legal-review"),
  S("uttar-pradesh", "Uttar Pradesh", "State",
    [{ title: "Uttar Pradesh Protection of Trees Act, 1976" }],
    [{ label: "UP Forest Department", url: "https://upforest.gov.in/" }],
    "needs-legal-review"),
  S("haryana", "Haryana", "State",
    [
      { title: "Punjab Land Preservation Act (PLPA), 1900", note: "Applies to notified areas only" },
      { title: "Haryana municipal tree guidelines" },
    ],
    [{ label: "Haryana Forest Department", url: "https://haryanaforest.gov.in/" }],
    "flagged", "No dedicated urban tree act identified. PLPA covers notified land, not city streets in general."),
  S("punjab", "Punjab", "State",
    [{ title: "Punjab Land Preservation Act, 1900" }, { title: "State tree-felling regulations" }],
    [{ label: "Punjab Forest & Wildlife Department", url: "https://forest.punjab.gov.in/" }],
    "needs-legal-review"),
  S("rajasthan", "Rajasthan", "State",
    [
      { title: "Rajasthan Tenancy Act, 1955 (Secs. 80–84)", note: "Agricultural land provision" },
      { title: "Urban tree protection rules" },
    ],
    [{ label: "Rajasthan Forest Department", url: "https://forest.rajasthan.gov.in/" }],
    "flagged", "The cited Tenancy Act sections cover rural land. Whether they apply in cities is unclear."),
  S("madhya-pradesh", "Madhya Pradesh", "State",
    [{ title: "MP Vrikshon Ka Parirakshan (Nagariya Kshetra) Adhiniyam, 2001" }],
    [{ label: "MP Forest Department", url: "https://mpforest.gov.in/" }],
    "needs-legal-review"),
  S("chhattisgarh", "Chhattisgarh", "State",
    [
      { title: "Chhattisgarh Land Revenue Code (Secs. 240–241)", note: "Revenue land provision" },
      { title: "Urban tree rules" },
    ],
    [{ label: "Chhattisgarh Forest Department", url: "https://forest.cg.gov.in/" }],
    "flagged", "The Land Revenue Code sections cover revenue land. Whether they apply in cities is unclear."),
  S("kerala", "Kerala", "State",
    [
      { title: "Kerala Promotion of Tree Growth in Non-Forest Areas Act, 2005" },
      { title: "Kerala Preservation of Trees Act, 1986" },
    ],
    [{ label: "Kerala Forest & Wildlife Department", url: "https://forest.kerala.gov.in/" }],
    "needs-legal-review"),
  S("goa", "Goa", "State",
    [{ title: "Goa, Daman and Diu Preservation of Trees Act, 1984" }],
    [{ label: "Goa Forest Department", url: "https://forest.goa.gov.in/" }],
    "needs-legal-review"),
  S("himachal-pradesh", "Himachal Pradesh", "State",
    [{ title: "Himachal Pradesh Land Preservation Act, 1978" }, { title: "Municipal tree rules" }],
    [{ label: "HP Forest Department", url: "https://hpforest.gov.in/" }],
    "needs-legal-review"),
  S("uttarakhand", "Uttarakhand", "State",
    [{ title: "UP Protection of Trees Act, 1976 (as adapted by Uttarakhand)" }],
    [{ label: "Uttarakhand Forest Department", url: "https://forest.uk.gov.in/" }],
    "needs-legal-review"),
  S("odisha", "Odisha", "State",
    [{ title: "Orissa Timber and Other Forest Produce Transit Rules, 1980" }, { title: "Municipal acts" }],
    [{ label: "Odisha Forest & Environment Department", url: "https://odishaforest.in/" }],
    "needs-legal-review"),
  S("bihar", "Bihar", "State",
    [{ title: "Bihar Kashtha Evam Anya Van Utpadan Abhivahan Viniyaman Niyamavali", note: "Transit of timber and forest produce" }],
    [{ label: "Bihar Environment & Forest Department", url: "https://state.bihar.gov.in/forest/" }],
    "needs-legal-review"),
  S("jharkhand", "Jharkhand", "State",
    [{ title: "Jharkhand Kashtha Evam Anya Van Utpadan Abhivahan Viniyaman Niyamavali", note: "Transit of timber and forest produce" }],
    [{ label: "Jharkhand Forest Department", url: "https://forest.jharkhand.gov.in/" }],
    "needs-legal-review"),
  S("assam", "Assam", "State",
    [{ title: "Assam Forest Regulation, 1891" }, { title: "State tree-felling rules" }],
    [{ label: "Assam Forest Department", url: "https://forest.assam.gov.in/" }],
    "needs-legal-review"),
  S("chandigarh", "Chandigarh", "Union Territory",
    [{ title: "Tree Preservation Order (Chandigarh Administration)" }],
    [{ label: "Chandigarh Forest & Wildlife Department", url: "https://chandigarhforest.gov.in/" }],
    "needs-legal-review"),
  // Not covered by the SOW yet
  ...([
    ["arunachal-pradesh", "Arunachal Pradesh", "State"],
    ["manipur", "Manipur", "State"],
    ["meghalaya", "Meghalaya", "State"],
    ["mizoram", "Mizoram", "State"],
    ["nagaland", "Nagaland", "State"],
    ["sikkim", "Sikkim", "State"],
    ["tripura", "Tripura", "State"],
    ["jammu-and-kashmir", "Jammu & Kashmir", "Union Territory"],
    ["ladakh", "Ladakh", "Union Territory"],
    ["puducherry", "Puducherry", "Union Territory"],
    ["andaman-and-nicobar", "Andaman & Nicobar Islands", "Union Territory"],
    ["lakshadweep", "Lakshadweep", "Union Territory"],
    ["dadra-and-nagar-haveli-and-daman-and-diu", "Dadra & Nagar Haveli and Daman & Diu", "Union Territory"],
  ] as const).map(([slug, name, kind]) => S(slug, name, kind, PENDING, [], "not-researched")),
];

export const CENTRAL_REFERENCES: Portal[] = [
  { label: "India Code: all central and state bare acts", url: "https://www.indiacode.nic.in/" },
  { label: "PARIVESH: MoEFCC environmental & forest clearances", url: "https://parivesh.nic.in/" },
];

export function stateStatus(s: StateInfo): DataStatus {
  if (s.cities.length) return "ward-map";
  if (s.verification !== "not-researched") return "law-reference";
  return "research-pending";
}

export const STATUS_META: Record<DataStatus, { label: string; short: string; color: string; desc: string }> = {
  "ward-map": {
    label: "Ward maps ready",
    short: "Ward maps",
    color: "#15803d",
    desc: "Real ward boundaries loaded. Notice and tree feeds are sample data until a city's official feed is connected.",
  },
  "law-reference": {
    label: "Law & portals listed",
    short: "Law listed",
    color: "#86c99a",
    desc: "State law and official portals are listed. Ward data is not loaded yet.",
  },
  "research-pending": {
    label: "Research pending",
    short: "Pending",
    color: "#d6d3d1",
    desc: "Not researched yet. Help by sending a source.",
  },
};

export const VERIFICATION_META: Record<Verification, { label: string; tone: string }> = {
  "needs-legal-review": { label: "From project research · needs legal review", tone: "bg-amber-50 text-amber-800 ring-amber-200" },
  flagged: { label: "Flagged · details may be wrong or outdated", tone: "bg-orange-50 text-orange-800 ring-orange-200" },
  "not-researched": { label: "Not researched yet", tone: "bg-stone-100 text-stone-600 ring-stone-200" },
};

export const getState = (slug: string) => STATES.find((s) => s.slug === slug);

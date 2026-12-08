export interface CityInfo {
  id: string;
  name: string;
  state: string; // state slug
  body: string; // civic body
  treeAuthority: string;
  zoneLabel: string; // what this city calls its middle level
  wardLabel: string;
  geo: string; // public path
  noticeSource: { label: string; url: string };
  boundary: { label: string; url: string; vintage: string; caveat?: string };
  helpline?: string;
}

const DM = "https://github.com/datameet/Municipal_Spatial_Data/blob/master";

export const CITIES: CityInfo[] = [
  {
    id: "mumbai",
    name: "Mumbai",
    state: "maharashtra",
    body: "Brihanmumbai Municipal Corporation (BMC)",
    treeAuthority: "BMC Tree Authority (Garden Department)",
    zoneLabel: "Zone",
    wardLabel: "Ward",
    geo: "/geo/mumbai.json",
    noticeSource: { label: "BMC portal: public notices", url: "https://portal.mcgm.gov.in/" },
    boundary: {
      label: "BMC administrative wards (DataMeet)",
      url: `${DM}/Mumbai/BMC_Wards.geojson`,
      vintage: "24 administrative wards",
      caveat: "BMC has since split ward P/N into P/N and P/E. The zone grouping follows BMC's 7 zones and should be confirmed with BMC.",
    },
    helpline: "1916 (BMC helpline)",
  },
  {
    id: "pune",
    name: "Pune",
    state: "maharashtra",
    body: "Pune Municipal Corporation (PMC)",
    treeAuthority: "PMC Tree Authority (Garden Department)",
    zoneLabel: "Ward office",
    wardLabel: "Prabhag",
    geo: "/geo/pune.json",
    noticeSource: { label: "PMC Tree Authority", url: "https://www.pmc.gov.in/en/d/tree" },
    boundary: {
      label: "PMC electoral wards 2022 + admin wards 2017 (DataMeet)",
      url: `${DM}/Pune`,
      vintage: "58 prabhags (2022), grouped by 15 ward offices (2017)",
      caveat: "Prabhags were assigned to ward offices by where they sit on the map. Villages merged into Pune after 2017 have no ward office in this data yet.",
    },
  },
  {
    id: "delhi",
    name: "Delhi",
    state: "delhi",
    body: "Municipal Corporation of Delhi (MCD), NDMC, Delhi Cantonment",
    treeAuthority: "Tree Officers, Dept. of Forests & Wildlife (DPTA 1994)",
    zoneLabel: "Corporation area",
    wardLabel: "Ward",
    geo: "/geo/delhi.json",
    noticeSource: { label: "Delhi e-Forest tree portal", url: "https://dpta.eforest.delhi.gov.in/" },
    boundary: {
      label: "Delhi wards (DataMeet)",
      url: `${DM}/Delhi/Delhi_Wards.geojson`,
      vintage: "272 MCD wards (pre-2022) + NDMC + Cantonment",
      caveat: "Outdated. The three MCDs merged in 2022 and wards were redrawn (now 250 wards in 12 zones). Needs the current MCD ward map.",
    },
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    state: "karnataka",
    body: "Greater Bengaluru Authority (formerly BBMP)",
    treeAuthority: "Tree Officer / Forest Cell (Karnataka Preservation of Trees Act)",
    zoneLabel: "Zone",
    wardLabel: "Ward",
    geo: "/geo/bengaluru.json",
    noticeSource: { label: "BBMP tree-cutting portal", url: "https://site.bbmp.gov.in/treecutting/" },
    boundary: {
      label: "BBMP wards, KGIS (DataMeet)",
      url: `${DM}/Bangalore/BBMP.geojson`,
      vintage: "243 wards (2023 delimitation)",
      caveat: "Bengaluru was reorganised into five corporations in 2025. Zone and corporation grouping is pending official boundaries.",
    },
  },
];

// Cities whose ward boundaries exist publicly and can be onboarded next
export const NEXT_CITIES = [
  { name: "Chennai", state: "tamil-nadu" },
  { name: "Hyderabad", state: "telangana" },
  { name: "Kolkata", state: "west-bengal" },
  { name: "Ahmedabad", state: "gujarat" },
  { name: "Jaipur", state: "rajasthan" },
  { name: "Lucknow", state: "uttar-pradesh" },
  { name: "Bhopal", state: "madhya-pradesh" },
  { name: "Kochi", state: "kerala" },
  { name: "Chandigarh", state: "chandigarh" },
  { name: "Navi Mumbai", state: "maharashtra" },
  { name: "Pimpri-Chinchwad", state: "maharashtra" },
  { name: "Vadodara", state: "gujarat" },
];

export const getCity = (id: string) => CITIES.find((c) => c.id === id);

export interface WardRole {
  designation: string;
  office: string;
  corporation: string;
  responsibleFor: string[];
  whenToContact: string;
}

export interface CityCorpSummary {
  cityId: string;
  corporations: { name: string; role: string }[];
  statutoryAct: string;
  authorityNote: string;
}

export const CITY_CORPORATIONS: Record<string, CityCorpSummary> = {
  mumbai: {
    cityId: "mumbai",
    corporations: [
      { name: "Brihanmumbai Municipal Corporation (BMC)", role: "Civic body & Garden Department across 24 administrative wards (7 zones)" },
      { name: "BMC Tree Authority", role: "Statutory body publishing felling notices, holding hearings, and approving ≥25-tree proposals" },
    ],
    statutoryAct: "Maharashtra (Urban Areas) Protection and Preservation of Trees Act, 1975",
    authorityNote: "Each BMC administrative ward has a dedicated Assistant Superintendent of Gardens reporting to the Superintendent of Gardens & Tree Authority.",
  },
  pune: {
    cityId: "pune",
    corporations: [
      { name: "Pune Municipal Corporation (PMC)", role: "Civic body & 15 regional Ward Offices overseeing 58 electoral prabhags" },
      { name: "PMC Tree Authority (Garden Department)", role: "Statutory body for tree-felling permissions, public notices, and transplant audits" },
    ],
    statutoryAct: "Maharashtra (Urban Areas) Protection and Preservation of Trees Act, 1975",
    authorityNote: "Day-to-day inspections happen at the regional Ward Office (Kshetriya Karyalaya), while felling approvals and hearings are handled centrally by the PMC Tree Authority.",
  },
  delhi: {
    cityId: "delhi",
    corporations: [
      { name: "Municipal Corporation of Delhi (MCD)", role: "Civic horticulture & parks across 12 zones (merged North, South & East MCD in 2022)" },
      { name: "New Delhi Municipal Council (NDMC)", role: "Civic horticulture & avenue trees in Lutyens' / central New Delhi" },
      { name: "Delhi Cantonment Board (DCB)", role: "Civic & green maintenance inside Cantonment wards" },
      { name: "Department of Forests & Wildlife, GNCTD", role: "Statutory Tree Officers enforcing the Delhi Preservation of Trees Act, 1994 across all civic bodies" },
    ],
    statutoryAct: "Delhi Preservation of Trees Act (DPTA), 1994",
    authorityNote: "Unlike Maharashtra or Karnataka, in Delhi the statutory Tree Officer sits in the GNCTD Forest Department rather than the municipal corporation. Civic bodies (MCD/NDMC/DCB) manage maintenance and pruning, while felling permissions require Tree Officer approval.",
  },
  bengaluru: {
    cityId: "bengaluru",
    corporations: [
      { name: "Greater Bengaluru Authority (GBA, formerly BBMP)", role: "Civic oversight across the reorganised Bengaluru municipal corporations (2025)" },
      { name: "GBA / BBMP Forest Cell & Karnataka Forest Department", role: "Tree Officers (DCF / ACF / RFO) enforcing the Karnataka Preservation of Trees Act, 1976" },
    ],
    statutoryAct: "Karnataka Preservation of Trees Act, 1976",
    authorityNote: "A dedicated Forest Cell staffed by deputed Karnataka Forest Department officers handles felling notices, hearings, and illegal-cutting enforcement alongside ward horticulture staff.",
  },
};

export const UPCOMING_CORPORATIONS: { city: string; state: string; corporation: string }[] = [
  { city: "Chennai", state: "Tamil Nadu", corporation: "Greater Chennai Corporation (GCC)" },
  { city: "Hyderabad", state: "Telangana", corporation: "Greater Hyderabad Municipal Corporation (GHMC)" },
  { city: "Kolkata", state: "West Bengal", corporation: "Kolkata Municipal Corporation (KMC)" },
  { city: "Ahmedabad", state: "Gujarat", corporation: "Ahmedabad Municipal Corporation (AMC)" },
  { city: "Jaipur", state: "Rajasthan", corporation: "Jaipur Municipal Corporation (Greater & Heritage)" },
  { city: "Lucknow", state: "Uttar Pradesh", corporation: "Lucknow Municipal Corporation (LMC)" },
  { city: "Bhopal", state: "Madhya Pradesh", corporation: "Bhopal Municipal Corporation (BMC)" },
  { city: "Kochi", state: "Kerala", corporation: "Kochi Municipal Corporation (KMC)" },
  { city: "Chandigarh", state: "Chandigarh", corporation: "Municipal Corporation Chandigarh (MCC)" },
  { city: "Navi Mumbai", state: "Maharashtra", corporation: "Navi Mumbai Municipal Corporation (NMMC)" },
  { city: "Pimpri-Chinchwad", state: "Maharashtra", corporation: "Pimpri-Chinchwad Municipal Corporation (PCMC)" },
  { city: "Vadodara", state: "Gujarat", corporation: "Vadodara Municipal Corporation (VMC)" },
];

export function getWardRoles(cityId: string, wardName: string, wardCode: string, zoneName: string): WardRole[] {
  if (cityId === "mumbai") {
    return [
      {
        designation: `Assistant Superintendent of Gardens (${wardCode})`,
        office: `${wardName} Ward Office · ${zoneName}`,
        corporation: "Brihanmumbai Municipal Corporation (BMC)",
        responsibleFor: [
          "Site inspection of tree-felling and pruning applications in the ward",
          "Assessing hazardous/dead trees and society pruning requests",
          "Maintaining ward tree census records and checking transplant sites",
        ],
        whenToContact: "Hazardous leaning trees, pruning complaints, or verifying a ward tree survey",
      },
      {
        designation: "Superintendent of Gardens & Tree Officer",
        office: "BMC Tree Authority Headquarters (Byculla)",
        corporation: "BMC Tree Authority",
        responsibleFor: [
          "Publishing statutory felling notices (Sec. 8) and inviting public objections",
          "Conducting public hearings and issuing final felling/transplant orders",
          "Holding contractor security deposits for 3-year transplant survival",
        ],
        whenToContact: "Filing written objections to public notices or requesting hearing minutes under RTI",
      },
      {
        designation: `Assistant Municipal Commissioner (${wardCode} Ward)`,
        office: `${wardName} Ward Office`,
        corporation: "Brihanmumbai Municipal Corporation (BMC)",
        responsibleFor: [
          "De-concretising tree bases and clearing paver blocks flush against trunks",
          "Removing illegal nails, cables, and advertisement boards on avenue trees",
          "Emergency monsoon tree-fall clearance via 1916 helpline",
        ],
        whenToContact: "Root-base concretisation, illegal signage on trees, or civic coordination",
      },
      {
        designation: "Independent Expert Members (Botanist / Arborist / NGO)",
        office: "BMC Tree Authority Committee",
        corporation: "BMC Tree Authority",
        responsibleFor: [
          "Independent technical review of proposals affecting ≥25 or heritage trees",
          "Recommending alignment changes to avoid unnecessary felling",
        ],
        whenToContact: "Escalating high-impact infrastructure or heritage-tree proposals (vacant seats flagged publicly)",
      },
    ];
  }

  if (cityId === "pune") {
    return [
      {
        designation: `Garden Inspector / Junior Arborist (${zoneName})`,
        office: `${zoneName} Ward Office (Kshetriya Karyalaya)`,
        corporation: "Pune Municipal Corporation (PMC)",
        responsibleFor: [
          `Field inspection of proposed felling and pruning sites in ${wardName} (${wardCode})`,
          "Monitoring compensatory sapling plantation and 3-year transplant survival",
          "Checking root-zone concretisation and illegal pruning complaints",
        ],
        whenToContact: "Site verification, dying transplants, or local pruning/concretisation issues",
      },
      {
        designation: "Chief Garden Superintendent & Member-Secretary",
        office: "PMC Tree Authority (Shivajinagar)",
        corporation: "PMC Tree Authority",
        responsibleFor: [
          "Publishing public tree-felling notices on pmc.gov.in and inviting objections",
          "Recording citizen objections and placing proposals before the Tree Authority",
          "Enforcing compensatory planting ratios and contractor penalties",
        ],
        whenToContact: "Submitting formal objections within the statutory window or checking hearing dates",
      },
      {
        designation: `Assistant Municipal Commissioner (${zoneName})`,
        office: `${zoneName} Ward Office`,
        corporation: "Pune Municipal Corporation (PMC)",
        responsibleFor: [
          "Ward-level enforcement against unpermitted cutting and road-digging damage",
          "Coordinating emergency removal of fallen branches during storms",
        ],
        whenToContact: "Active illegal cutting, contractor damage to roots, or unresolved ward SLAs",
      },
    ];
  }

  if (cityId === "delhi") {
    const civicBody = zoneName.toLowerCase().includes("ndmc")
      ? "New Delhi Municipal Council (NDMC)"
      : zoneName.toLowerCase().includes("cant")
        ? "Delhi Cantonment Board (DCB)"
        : "Municipal Corporation of Delhi (MCD)";
    return [
      {
        designation: "Tree Officer (Territorial Forest Division)",
        office: "Department of Forests & Wildlife (Vikas Bhawan / Division Office)",
        corporation: "Government of NCT of Delhi (DPTA 1994)",
        responsibleFor: [
          `Statutory authority for approving or rejecting tree felling in ${wardName} under DPTA 1994`,
          "Publishing notices on dpta.eforest.delhi.gov.in and hearing public objections",
          "Enforcing mandatory 1:10 compensatory planting and prosecution for illegal felling",
        ],
        whenToContact: "Filing objections to felling notices or reporting felling without a DPTA order",
      },
      {
        designation: `Deputy / Assistant Director (Horticulture · ${zoneName})`,
        office: `${civicBody} Zonal Horticulture Wing`,
        corporation: civicBody,
        responsibleFor: [
          "Routine pruning of dead/dangerous branches and park/avenue tree care",
          "De-concretising tree pits per NGT & Delhi High Court orders (1 m radius unpaved)",
          "Planting and watering roadside saplings in the ward",
        ],
        whenToContact: "Concretised tree bases, fallen branches, or park tree maintenance",
      },
      {
        designation: "Range Forest Officer / Beat Officer",
        office: "GNCTD Forest Protection & Green Helpline (1800-11-8600)",
        corporation: "Department of Forests & Wildlife, GNCTD",
        responsibleFor: [
          "Rapid field response to night-time or unpermitted tree cutting",
          "Seizing equipment and registering offences under DPTA Sections 8 & 24",
        ],
        whenToContact: "Active illegal tree cutting happening right now (call Green Helpline 1800-11-8600)",
      },
    ];
  }

  // Bengaluru
  return [
    {
      designation: "Deputy Conservator of Forests (DCF) / Tree Officer",
      office: "Forest Cell (GBA / BBMP Head Office)",
      corporation: "Greater Bengaluru Authority (formerly BBMP)",
      responsibleFor: [
        "Publishing public notices on site.bbmp.gov.in/treecutting/ under KPTA 1976",
        "Holding public consultations for ≥50-tree and public-infrastructure proposals",
        "Issuing statutory felling/transplantation orders and compensatory planting targets",
      ],
      whenToContact: "Filing written objections within the 10-day statutory notice period",
    },
    {
      designation: `Assistant Conservator / Range Forest Officer (${zoneName})`,
      office: `${zoneName} Zonal Forest Cell`,
      corporation: "Greater Bengaluru Authority / Karnataka Forest Dept",
      responsibleFor: [
        `Inspecting every marked tree in ${wardName} (${wardCode}) for girth, species, and health`,
        "Investigating illegal felling, poisoning, or unapproved lopping",
        "Auditing transplanted tree survival at destination sites",
      ],
      whenToContact: "Verifying tree markings on site or reporting suspected illegal cutting",
    },
    {
      designation: `Horticulture Officer / Ward Engineer (${wardCode})`,
      office: `${wardName} Ward Office`,
      corporation: "Greater Bengaluru Authority (formerly BBMP)",
      responsibleFor: [
        "De-concretising footpaths around tree trunks and maintaining lake/park buffers",
        "Removing nails/advertisements and clearing storm-damaged branches",
      ],
      whenToContact: "Paver blocks choking roots, park maintenance, or fallen limbs",
    },
  ];
}

export interface OfficialCareerPortal {
  scope: string;
  body: string;
  roles: string;
  url: string;
  examBody: string;
}

export const OFFICIAL_CAREER_PORTALS: OfficialCareerPortal[] = [
  {
    scope: "All India",
    body: "Indian Forest Service (IFoS) & MoEFCC",
    roles: "IFS Officer (DCF / CF / PCCF), Scientist, Technical Officer",
    url: "https://upsc.gov.in/",
    examBody: "UPSC (Annual IFoS Exam)",
  },
  {
    scope: "National",
    body: "Forest Survey of India (FSI), Dehradun",
    roles: "Technical Associate, GIS / Remote Sensing Analyst, Junior Project Fellow",
    url: "https://fsi.nic.in/",
    examBody: "FSI / MoEFCC",
  },
  {
    scope: "National",
    body: "Wildlife Institute of India (WII) & ICFRE",
    roles: "Project Biologist, Forest Botanist, Research Associate, GIS Fellow",
    url: "https://wii.gov.in/",
    examBody: "WII / ICFRE",
  },
  {
    scope: "Maharashtra",
    body: "Maharashtra Forest Department",
    roles: "Forest Guard (Vanrakshak), Forester, Range Forest Officer (RFO), ACF",
    url: "https://mahaforest.gov.in/",
    examBody: "MPSC & Dept. Direct Recruitment",
  },
  {
    scope: "Delhi (NCT)",
    body: "Dept. of Forests & Wildlife, GNCTD",
    roles: "Forest Ranger, Forest Guard, Wildlife Guard, Tree Officer (deputation)",
    url: "https://forest.delhigovt.nic.in/",
    examBody: "DSSSB / GNCTD Forest Dept",
  },
  {
    scope: "Karnataka",
    body: "Karnataka Forest Department (Aranya)",
    roles: "Deputy Range Forest Officer (DRFO), Forest Guard, ACF, Urban Forest Cell",
    url: "https://aranya.gov.in/",
    examBody: "KPSC & KFD Recruitment",
  },
  {
    scope: "Tamil Nadu",
    body: "Tamil Nadu Forest Department",
    roles: "Forester, Forest Guard, Forest Watcher, Range Officer",
    url: "https://www.forests.tn.gov.in/",
    examBody: "TNFUSRC / TNPSC",
  },
  {
    scope: "Municipal Bodies",
    body: "Municipal Garden & Tree Authorities (BMC, PMC, MCD, GBA)",
    roles: "Horticulture Inspector, Junior Arborist, Tree Authority Expert (Botanist/Arborist)",
    url: "https://portal.mcgm.gov.in/",
    examBody: "Municipal Corporations / State Urban Dev.",
  },
];

export interface VacancyItem {
  id: string;
  title: string;
  department: string;
  location: string;
  category: "Field Forest Cadre" | "Urban Arborist & GIS" | "Tree Authority Expert Seat";
  posts: string;
  qualification: string;
  status: "Recruitment open (sample)" | "Vacant seat flagged (sample)" | "Upcoming cycle (sample)";
  applyVia: string;
  url: string;
  responsibilities: string;
}

export const SAMPLE_VACANCIES: VacancyItem[] = [
  {
    id: "VAC-MH-01",
    title: "Range Forest Officer (RFO) & Forest Guard (Vanrakshak)",
    department: "Maharashtra Forest Department",
    location: "Maharashtra (Statewide)",
    category: "Field Forest Cadre",
    posts: "Forest Dept recruitment cycle",
    qualification: "Graduate in Science / Forestry / Agriculture (RFO); 12th Pass (Forest Guard) + physical test",
    status: "Upcoming cycle (sample)",
    applyVia: "Maharashtra Forest Dept / MPSC",
    url: "https://mahaforest.gov.in/",
    responsibilities: "Forest range protection, biodiversity surveys, urban boundary demarcation, and tree-transit enforcement.",
  },
  {
    id: "VAC-MUM-02",
    title: "Independent Expert Member (Botanist / Arborist)",
    department: "Municipal Tree Authority Committee",
    location: "Mumbai & Pune (BMC / PMC)",
    category: "Tree Authority Expert Seat",
    posts: "Statutory non-official expert seats",
    qualification: "M.Sc. Botany / Forestry / Horticulture or certified ISA Arborist with urban tree experience",
    status: "Vacant seat flagged (sample)",
    applyVia: "BMC / PMC Municipal Commissioner Nomination",
    url: "https://portal.mcgm.gov.in/",
    responsibilities: "Independent technical review of tree-felling proposals, heritage tree assessment, and site alignment audits.",
  },
  {
    id: "VAC-DL-03",
    title: "Forest Guard & Forest Ranger (DPTA Enforcement)",
    department: "Department of Forests & Wildlife, GNCTD",
    location: "Delhi (NCT)",
    category: "Field Forest Cadre",
    posts: "Division & Ridge Beat vacancies",
    qualification: "12th Pass (Guard) / B.Sc. Forestry or Science (Ranger) via DSSSB",
    status: "Recruitment open (sample)",
    applyVia: "GNCTD Forest Dept / DSSSB",
    url: "https://forest.delhigovt.nic.in/",
    responsibilities: "Enforcing Delhi Preservation of Trees Act (1994), night-cutting patrols, and compensatory plantation inspections.",
  },
  {
    id: "VAC-KA-04",
    title: "Deputy Range Forest Officer (DRFO) & Forest Guard",
    department: "Karnataka Forest Department",
    location: "Bengaluru & Karnataka",
    category: "Field Forest Cadre",
    posts: "State Forest & Urban Cell cadre",
    qualification: "B.Sc. Forestry / Science (DRFO) or 12th Pass (Guard)",
    status: "Upcoming cycle (sample)",
    applyVia: "Karnataka Forest Department (Aranya)",
    url: "https://aranya.gov.in/",
    responsibilities: "Ward-level tree inspections under KPTA 1976, urban lake buffer protection, and nursery management.",
  },
  {
    id: "VAC-NAT-05",
    title: "GIS & Remote Sensing Technical Associate (Canopy & ISFR)",
    department: "Forest Survey of India (FSI) & State GIS Cells",
    location: "Dehradun / Regional Centres",
    category: "Urban Arborist & GIS",
    posts: "Contractual / Project positions",
    qualification: "M.Sc. / M.Tech in Geoinformatics, Remote Sensing, Forestry, or Environmental Science",
    status: "Recruitment open (sample)",
    applyVia: "Forest Survey of India",
    url: "https://fsi.nic.in/",
    responsibilities: "Sentinel-2 / LISS-IV satellite classification, urban tree-cover mapping, and ground-truthing forest inventories.",
  },
  {
    id: "VAC-MUNI-06",
    title: "Junior Horticulturist / Ward Tree Census Coordinator",
    department: "Municipal Garden Departments (PMC / GBA)",
    location: "Pune & Bengaluru",
    category: "Urban Arborist & GIS",
    posts: "Ward-level technical posts",
    qualification: "B.Sc. Horticulture / Agriculture / Forestry + GPS tree-tagging experience",
    status: "Recruitment open (sample)",
    applyVia: "PMC / GBA Recruitment Portal",
    url: "https://www.pmc.gov.in/en/d/tree",
    responsibilities: "Geo-tagging ward trees, auditing transplant survival timelines (Day 0 to 3 years), and advising on native planting.",
  },
];

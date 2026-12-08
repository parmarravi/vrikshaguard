// SAMPLE EVENTS: illustrative only, organisers are fictional.
// When live, events come from verified NGOs (NGO Darpan ID) and Tree Authority calendars.
export type EventKind = "Planting drive" | "Workshop" | "Tree walk" | "Public hearing" | "Tree census";

export interface CivicEvent {
  id: string;
  title: string;
  kind: EventKind;
  cityId: string;
  city: string;
  place: string;
  date: string; // ISO
  time: string;
  organiser: string;
  blurb: string;
  going: number;
  scene: "canopy" | "city" | "monsoon" | "forest" | "hall";
}

export const EVENTS: CivicEvent[] = [
  {
    id: "blr-tiny-forest", title: "Grow a tiny forest: weekend Miyawaki workshop", kind: "Workshop",
    cityId: "bengaluru", city: "Bengaluru", place: "Community park, HSR Layout", date: "2026-12-13", time: "7:30 am – 11:00 am",
    organiser: "Sample Green Collective", blurb: "Prepare the soil mound, pick 30 native species and plant 300 saplings on a 100 m² plot.", going: 86, scene: "forest",
  },
  {
    id: "mum-census", title: "Heritage tree census: count, measure, map", kind: "Tree census",
    cityId: "mumbai", city: "Mumbai", place: "Ward R/S, Kandivali West", date: "2026-12-14", time: "8:00 am – 12:00 pm",
    organiser: "Demo Ward Volunteers", blurb: "Measure girth, tag GPS and photograph rain trees over 200 cm so they enter the public register.", going: 54, scene: "city",
  },
  {
    id: "del-tree-walk", title: "Winter tree walk: Delhi's native ridge trees", kind: "Tree walk",
    cityId: "delhi", city: "Delhi", place: "Central Ridge, near Buddha Jayanti Park", date: "2026-12-20", time: "8:30 am – 10:30 am",
    organiser: "Example Citizens' Tree Trust", blurb: "Learn to identify Dhak, Kikar, Khair and Ronjh with a field botanist. Free, all ages.", going: 41, scene: "canopy",
  },
  {
    id: "pune-hearing", title: "Public hearing: road-widening tree notices", kind: "Public hearing",
    cityId: "pune", city: "Pune", place: "PMC Tree Authority, Shivajinagar", date: "2026-12-17", time: "4:00 pm",
    organiser: "PMC Tree Authority (sample)", blurb: "Objections to proposed felling along the DP road will be heard. Bring your receipt.", going: 133, scene: "hall",
  },
  {
    id: "pune-hill", title: "Hill-slope native planting before the dry season", kind: "Planting drive",
    cityId: "pune", city: "Pune", place: "Vetal Tekdi foothills", date: "2026-12-21", time: "7:00 am – 10:00 am",
    organiser: "Sample Green Collective", blurb: "Plant and mulch 400 saplings of Karanj, Kanchan and Bahava with drip lines.", going: 112, scene: "monsoon",
  },
  {
    id: "mum-school", title: "School green-cover drive", kind: "Planting drive",
    cityId: "mumbai", city: "Mumbai", place: "Municipal school, Borivali East", date: "2027-01-10", time: "9:00 am – 12:00 pm",
    organiser: "Demo Ward Volunteers", blurb: "Students adopt 150 saplings and register each one for 30, 90 and 365-day check-ins.", going: 67, scene: "city",
  },
  {
    id: "blr-lake", title: "Lake-edge planting and bird count", kind: "Planting drive",
    cityId: "bengaluru", city: "Bengaluru", place: "Lake bund, Whitefield", date: "2027-01-17", time: "7:00 am – 10:30 am",
    organiser: "Example Citizens' Tree Trust", blurb: "Native fig and Jamun planting along the bund, followed by a morning bird count.", going: 38, scene: "monsoon",
  },
  {
    id: "del-workshop", title: "How to file an objection that counts", kind: "Workshop",
    cityId: "delhi", city: "Delhi", place: "Online", date: "2027-01-08", time: "7:00 pm",
    organiser: "Sample Green Collective", blurb: "A lawyer explains DPTA 1994, legal grounds for objections, and RTI requests for tree surveys.", going: 204, scene: "hall",
  },
].sort((a, b) => a.date.localeCompare(b.date)) as CivicEvent[];

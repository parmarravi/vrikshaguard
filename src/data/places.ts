// Green places to visit. Descriptions stick to long-established facts (what the place is known for).
// Timings, fees and safari zones change each season: always book on the official forest-department portal.
import type { SceneKind } from "@/components/Scene";

export type PlaceType = "City park & garden" | "National park & safari" | "Mangrove & wetland";

export interface Place {
  id: string;
  name: string;
  state: string; // state slug
  stateName: string;
  near: string;
  type: PlaceType;
  highlight: string;
  blurb: string;
  bestFor: string[];
  scene: SceneKind;
  cityId?: string; // links to our ward map when we cover that city
}

export const PLACES: Place[] = [
  {
    id: "sgnp", name: "Sanjay Gandhi National Park", state: "maharashtra", stateName: "Maharashtra", near: "Borivali, Mumbai",
    type: "National park & safari", highlight: "A national park inside a megacity",
    blurb: "Over 100 km² of forest within Mumbai's limits, with the ancient Buddhist Kanheri Caves, forest trails and the lakes that supply the city's water.",
    bestFor: ["Forest trails", "Kanheri Caves", "Birding"], scene: "forest", cityId: "mumbai",
  },
  {
    id: "lodhi", name: "Lodhi Garden", state: "delhi", stateName: "Delhi", near: "Lodhi Road, New Delhi",
    type: "City park & garden", highlight: "15th-century tombs among old trees",
    blurb: "A historic city garden where morning walkers share paths with Lodi- and Sayyid-era tombs, a bonsai park and a rich bird life.",
    bestFor: ["Morning walks", "Heritage", "Birding"], scene: "canopy", cityId: "delhi",
  },
  {
    id: "lalbagh", name: "Lalbagh Botanical Garden", state: "karnataka", stateName: "Karnataka", near: "Bengaluru",
    type: "City park & garden", highlight: "Glasshouse and centuries-old trees",
    blurb: "An 18th-century botanical garden famous for its glasshouse flower shows, rare tree collection and the ancient rock outcrop at its centre.",
    bestFor: ["Flower shows", "Tree spotting", "Families"], scene: "hall", cityId: "bengaluru",
  },
  {
    id: "cubbon", name: "Cubbon Park", state: "karnataka", stateName: "Karnataka", near: "Central Bengaluru",
    type: "City park & garden", highlight: "The green lung of Bengaluru",
    blurb: "A large shaded park in the heart of the city, with bamboo groves, avenues of old trees and heritage buildings around its edges.",
    bestFor: ["Walks", "Running", "Families"], scene: "city", cityId: "bengaluru",
  },
  {
    id: "corbett", name: "Jim Corbett National Park", state: "uttarakhand", stateName: "Uttarakhand", near: "Ramnagar",
    type: "National park & safari", highlight: "India's oldest national park",
    blurb: "Established in 1936 in the Himalayan foothills, it is a flagship tiger reserve with sal forests, grasslands and the Ramganga river.",
    bestFor: ["Jeep safari", "Tigers", "Elephants"], scene: "canopy",
  },
  {
    id: "ranthambore", name: "Ranthambore National Park", state: "rajasthan", stateName: "Rajasthan", near: "Sawai Madhopur",
    type: "National park & safari", highlight: "Tigers among ruins",
    blurb: "Dry deciduous forest around a 10th-century hill fort and lakes, one of the best-known places in India to see tigers in the wild.",
    bestFor: ["Jeep & canter safari", "Tigers", "Fort"], scene: "hall",
  },
  {
    id: "kaziranga", name: "Kaziranga National Park", state: "assam", stateName: "Assam", near: "Golaghat & Nagaon",
    type: "National park & safari", highlight: "Home of the one-horned rhino",
    blurb: "A UNESCO World Heritage Site on the Brahmaputra floodplain that shelters most of the world's greater one-horned rhinoceroses.",
    bestFor: ["Jeep & elephant safari", "Rhinos", "Wetland birds"], scene: "monsoon",
  },
  {
    id: "gir", name: "Gir National Park", state: "gujarat", stateName: "Gujarat", near: "Sasan Gir",
    type: "National park & safari", highlight: "The last home of the Asiatic lion",
    blurb: "Teak and dry deciduous forest that is the only wild home of the Asiatic lion, brought back from the brink by decades of protection.",
    bestFor: ["Lion safari", "Leopards", "Birding"], scene: "canopy",
  },
  {
    id: "kanha", name: "Kanha Tiger Reserve", state: "madhya-pradesh", stateName: "Madhya Pradesh", near: "Mandla & Balaghat",
    type: "National park & safari", highlight: "Sal forests and the hard-ground barasingha",
    blurb: "Vast sal forests and meadows in central India where the hard-ground barasingha (swamp deer) was saved from extinction.",
    bestFor: ["Jeep safari", "Tigers", "Barasingha"], scene: "forest",
  },
  {
    id: "tadoba", name: "Tadoba-Andhari Tiger Reserve", state: "maharashtra", stateName: "Maharashtra", near: "Chandrapur",
    type: "National park & safari", highlight: "Maharashtra's oldest national park",
    blurb: "Teak forest, lakes and bamboo thickets in Vidarbha, known for frequent tiger sightings and a large population of sloth bears.",
    bestFor: ["Jeep safari", "Tigers", "Sloth bears"], scene: "canopy",
  },
  {
    id: "sundarbans", name: "Sundarbans National Park", state: "west-bengal", stateName: "West Bengal", near: "South 24 Parganas",
    type: "Mangrove & wetland", highlight: "The world's largest mangrove forest",
    blurb: "A UNESCO World Heritage Site of tidal creeks and mangroves on the Ganga delta, home to the Royal Bengal tiger, explored by boat.",
    bestFor: ["Boat safari", "Mangroves", "Tigers"], scene: "monsoon",
  },
  {
    id: "periyar", name: "Periyar Tiger Reserve", state: "kerala", stateName: "Kerala", near: "Thekkady",
    type: "National park & safari", highlight: "Boat rides on a forest lake",
    blurb: "Evergreen Western Ghats forest around Periyar lake, where boat trips and guided nature walks often meet elephant herds at the water.",
    bestFor: ["Boat ride", "Elephants", "Nature walks"], scene: "forest",
  },
];

export const PLACE_TYPES: PlaceType[] = ["National park & safari", "City park & garden", "Mangrove & wetland"];

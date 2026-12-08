// Benefits of common Indian trees and indoor plants. Claims are kept to well-established uses;
// traditional medicinal uses are described as traditional, not as medical advice.

export type Benefit = "Shade & cooling" | "Birds & pollinators" | "Fruit" | "Drought-hardy" | "Soil & water" | "Fragrance" | "Traditional use" | "Street-friendly" | "Fast-growing";

export interface Tree {
  name: string;
  hindi: string;
  botanical: string;
  benefits: Benefit[];
  why: string;
  plantWhere: string;
  caution?: string;
}

export const TREES: Tree[] = [
  {
    name: "Neem", hindi: "नीम", botanical: "Azadirachta indica",
    benefits: ["Shade & cooling", "Drought-hardy", "Traditional use"],
    why: "Dense, almost evergreen shade that survives heat and poor soil. Its leaves and seed oil are traditionally used as a natural insect repellent and in Ayurveda.",
    plantWhere: "Roadsides, schools, dry and degraded land.",
  },
  {
    name: "Peepal", hindi: "पीपल", botanical: "Ficus religiosa",
    benefits: ["Birds & pollinators", "Shade & cooling"],
    why: "A keystone tree: its figs feed birds, bats and insects through much of the year, and it lives for centuries. Sacred across Hindu, Buddhist and Jain traditions.",
    plantWhere: "Parks, temple grounds and open spaces with room to grow.",
    caution: "Roots can crack walls and foundations. Keep it well away from buildings.",
  },
  {
    name: "Banyan", hindi: "बरगद", botanical: "Ficus benghalensis",
    benefits: ["Shade & cooling", "Birds & pollinators"],
    why: "India's national tree. A single banyan's spreading canopy and aerial roots shade a whole square, and its figs feed dozens of bird species.",
    plantWhere: "Large parks, village commons and highway edges.",
    caution: "Needs a lot of space; not for narrow streets.",
  },
  {
    name: "Jamun", hindi: "जामुन", botanical: "Syzygium cumini",
    benefits: ["Fruit", "Birds & pollinators", "Soil & water"],
    why: "Evergreen, with summer fruit enjoyed by people and birds alike. Tolerates seasonal waterlogging.",
    plantWhere: "Lake edges, avenues, school and society compounds.",
  },
  {
    name: "Arjun", hindi: "अर्जुन", botanical: "Terminalia arjuna",
    benefits: ["Soil & water", "Shade & cooling", "Traditional use"],
    why: "A riverbank native whose strong roots hold soil along streams. Its bark is long used in Ayurvedic preparations, and its leaves feed the tasar silkworm.",
    plantWhere: "Riverbanks, nallahs, lakesides.",
  },
  {
    name: "Amaltas", hindi: "अमलतास", botanical: "Cassia fistula",
    benefits: ["Drought-hardy", "Street-friendly", "Birds & pollinators"],
    why: "Cascades of bright yellow flowers in summer heat. Medium-sized and hardy; Kerala's state flower (Kani konna).",
    plantWhere: "Avenues, medians, gardens.",
  },
  {
    name: "Karanj", hindi: "करंज", botanical: "Pongamia pinnata",
    benefits: ["Drought-hardy", "Soil & water", "Shade & cooling"],
    why: "A nitrogen-fixing legume that improves poor soil and stays green through dry months. Its seed oil has traditionally been used in lamps.",
    plantWhere: "Degraded land, coastal areas, roadsides.",
  },
  {
    name: "Kadamb", hindi: "कदंब", botanical: "Neolamarckia cadamba",
    benefits: ["Fast-growing", "Birds & pollinators", "Fragrance"],
    why: "Grows quickly into a tall shade tree, with fragrant ball-shaped flowers in the monsoon that draw bees and other pollinators.",
    plantWhere: "Wetter regions, parks, near water.",
  },
  {
    name: "Bakul", hindi: "बकुल / मौलश्री", botanical: "Mimusops elengi",
    benefits: ["Street-friendly", "Fragrance", "Shade & cooling"],
    why: "A compact evergreen with small, deeply fragrant flowers. Tolerates city conditions well.",
    plantWhere: "Streets, campuses, society compounds.",
  },
  {
    name: "Mango", hindi: "आम", botanical: "Mangifera indica",
    benefits: ["Fruit", "Shade & cooling", "Birds & pollinators"],
    why: "Long-lived, dense shade and fruit for the neighbourhood. Old mango trees are among the richest bird habitats in cities.",
    plantWhere: "Gardens, school grounds, society compounds.",
  },
];

export interface IndoorPlant {
  name: string;
  botanical: string;
  light: "Low" | "Medium" | "Bright";
  care: string;
  goodFor: string;
  pets: "Safe" | "Toxic" | "Unlisted";
}

export const INDOOR: IndoorPlant[] = [
  { name: "Money plant", botanical: "Epipremnum aureum", light: "Low", care: "Very easy; grows in soil or a bottle of water.", goodFor: "Beginners, shelves and dim corners.", pets: "Toxic" },
  { name: "Snake plant", botanical: "Dracaena trifasciata", light: "Low", care: "Water every 2–3 weeks; hates soggy soil.", goodFor: "Busy people and bedrooms.", pets: "Toxic" },
  { name: "Areca palm", botanical: "Dypsis lutescens", light: "Medium", care: "Keep soil lightly moist; mist in dry winters.", goodFor: "Living rooms; adds a soft, tropical feel.", pets: "Safe" },
  { name: "Spider plant", botanical: "Chlorophytum comosum", light: "Medium", care: "Easy; produces baby plants you can share.", goodFor: "Hanging baskets, homes with pets.", pets: "Safe" },
  { name: "Tulsi", botanical: "Ocimum tenuiflorum", light: "Bright", care: "Needs 4+ hours of sun; pinch flowers to keep it bushy.", goodFor: "Sunny windows and balconies; leaves for tea.", pets: "Unlisted" },
  { name: "Aloe vera", botanical: "Aloe barbadensis miller", light: "Bright", care: "Water sparingly; full sun on a window ledge.", goodFor: "Sunny ledges; gel traditionally used on minor burns.", pets: "Toxic" },
  { name: "Peace lily", botanical: "Spathiphyllum", light: "Low", care: "Droops when thirsty and perks up after watering.", goodFor: "Offices and shaded rooms; white flowers.", pets: "Toxic" },
  { name: "Rubber plant", botanical: "Ficus elastica", light: "Medium", care: "Wipe leaves monthly; water when top soil is dry.", goodFor: "A bold floor plant for bright rooms.", pets: "Toxic" },
];

export const CITY_BENEFITS = [
  { t: "Cooler streets", d: "Shade and the water trees release through their leaves cool the air and paved surfaces beneath them, easing urban heat islands." },
  { t: "Dust on leaves, not in lungs", d: "Broad, rough leaves trap road dust and soot that rain then washes to the ground. It helps, but no number of trees replaces cutting pollution at source." },
  { t: "Less flooding", d: "Canopies slow rainfall and roots open up the soil, so more water soaks in instead of rushing into drains." },
  { t: "Homes for wildlife", d: "Native trees support far more birds, bees and butterflies than ornamental exotics." },
  { t: "Carbon locked away", d: "Every tree stores carbon in its wood for as long as it lives. Old, large trees store the most, which is why saving them matters." },
  { t: "Calmer minds", d: "Living near greenery is linked to lower stress and better mood, and shaded streets get more people walking." },
];

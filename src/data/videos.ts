// Real, publicly available YouTube videos. Each ID was checked against YouTube's oEmbed
// endpoint (title + channel) before being added. Embedded with youtube-nocookie.com.
export interface Video {
  id: string;
  title: string;
  channel: string;
  topic: "Planting a sapling" | "Miyawaki tiny forests" | "Indoor air";
  lang: "English" | "Hindi";
  blurb: string;
}

export const VIDEOS: Video[] = [
  {
    id: "3BgPFIKCaOQ",
    title: "How to grow a tiny forest anywhere",
    channel: "TED · Shubhendu Sharma",
    topic: "Miyawaki tiny forests",
    lang: "English",
    blurb: "A former Toyota engineer from India explains how dense native forests can grow ten times faster, even in a city plot.",
  },
  {
    id: "k5rUgd7BmiA",
    title: "Tree Planting Part 2: Planting a Tree",
    channel: "Purdue Extension",
    topic: "Planting a sapling",
    lang: "English",
    blurb: "Pit size, finding the root flare, backfilling and the first watering, shown step by step.",
  },
  {
    id: "sg1LWzd1JnQ",
    title: "How to Properly Plant a Tree",
    channel: "Modern Gardener",
    topic: "Planting a sapling",
    lang: "English",
    blurb: "An arborist shows the common mistakes: planting too deep, over-watering and mulch piled against the trunk.",
  },
  {
    id: "zCmEmgMsJtA",
    title: "Backyard forest creation following Miyawaki method",
    channel: "Afforestt",
    topic: "Miyawaki tiny forests",
    lang: "English",
    blurb: "Afforestt builds a front- and back-yard forest at its Bengaluru office by hand, without excavators.",
  },
  {
    id: "1zmudOjBLnI",
    title: "How to Plant a Miyawaki Forest (Part 4)",
    channel: "Forest Creators",
    topic: "Miyawaki tiny forests",
    lang: "English",
    blurb: "Planting 30–40 native species densely on prepared soil mixed with biomass.",
  },
  {
    id: "irCUuWaEzjk",
    title: "Native Forest Creation documentary in Hindi",
    channel: "Alaap Chronicles",
    topic: "Miyawaki tiny forests",
    lang: "Hindi",
    blurb: "हिन्दी में: an Afforestt workshop on creating a native forest, from soil to planting.",
  },
];

export const AIR_VIDEOS: Video[] = [
  {
    id: "Uii9ALSU0hU",
    title: "What's cooking? The air quality in your kitchen",
    channel: "Indoor Chem",
    topic: "Indoor air",
    lang: "English",
    blurb: "Why cooking is one of the biggest sources of indoor particles, and how an exhaust hood and open windows help.",
  },
  {
    id: "gmn7tjSNyAA",
    title: "How to grow fresh air",
    channel: "TED · Kamal Meattle",
    topic: "Indoor air",
    lang: "English",
    blurb: "A Delhi office owner on using areca palm, snake plant and money plant indoors. Popular, but see the note below on what the research says.",
  },
  {
    id: "1OhO2g_HmKg",
    title: "Tips to improve your indoor air quality",
    channel: "WISH-TV",
    topic: "Indoor air",
    lang: "English",
    blurb: "Quick everyday steps: cooking, cleaning products, filters and ventilation.",
  },
];

export const PLANTING_STEPS = [
  { t: "Pick a native species", d: "Choose a tree native to your region and suited to the spot: Neem, Jamun, Bakul, Kadamb or Arjun rather than ornamental exotics." },
  { t: "Dig wide, not deep", d: "Make the pit two to three times as wide as the root ball but only as deep, so the roots spread into loose soil." },
  { t: "Find the root flare", d: "The point where the trunk widens into roots must sit at or just above ground level. Planting too deep slowly kills trees." },
  { t: "Backfill and water", d: "Refill with the dug soil, firm it gently to remove air pockets, then water slowly and deeply at the root zone." },
  { t: "Mulch, don't volcano", d: "Spread mulch in a ring a few centimetres away from the trunk. Never pile it against the bark or lay concrete over the roots." },
  { t: "Care for three years", d: "Water regularly through the first dry seasons and protect the sapling with a tree guard. Log it here to get check-in reminders." },
];

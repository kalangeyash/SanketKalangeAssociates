export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  year: string;
  category: string;
  area: string;
  duration: string;
  team: string[];
  coverImage: string;
  images: string[];
  challenge: string;
  response: string;
  result: string;
  materials: string[];
  tags: string[];
}

const img = (slug: string, name: string) => `/images/projects/${slug}-${name}.svg`;

export const projects: Project[] = [
  {
    id: "01",
    slug: "the-basalt-residence",
    title: "The Basalt Residence",
    subtitle: "A house that holds the morning light",
    location: "Pune",
    year: "2023",
    category: "Residential",
    area: "3,200 sq ft",
    duration: "18 months",
    team: ["Sanket Kalange", "Meera Joshi", "Arjun Patwardhan"],
    coverImage: img("the-basalt-residence", "cover"),
    images: [1, 2, 3, 4].map((n) => img("the-basalt-residence", String(n))),
    challenge:
      "A narrow east-facing plot hemmed in by taller neighbours, with a client brief that asked for one impossible thing: sunlight in the master bedroom at 6am, every day of the year. The site's basalt bedrock made conventional excavation prohibitively expensive.",
    response:
      "Instead of fighting the rock, we built from it. The excavated basalt was dressed on site and became the spine wall of the house — a thermal mass that cools the interior through Pune's summers. The bedroom wing rotates eleven degrees off the plot grid, aligned precisely to the winter solstice sunrise. A double-height eastern court funnels the first hour of light deep into the private spaces while the street side stays closed and quiet.",
    result:
      "The house consumes forty percent less cooling energy than a comparable build. The clients say the 6am light is the best alarm clock they have ever owned. The basalt spine has already begun to deepen in colour — exactly as it was drawn to.",
    materials: ["Black basalt", "Teak", "Exposed concrete", "Lime plaster"],
    tags: ["Residential", "Passive cooling", "Solstice alignment"],
  },
  {
    id: "02",
    slug: "meridian-commerce-hub",
    title: "Meridian Commerce Hub",
    subtitle: "A workplace that breathes on its own",
    location: "Mumbai",
    year: "2024",
    category: "Commercial",
    area: "48,000 sq ft",
    duration: "30 months",
    team: ["Sanket Kalange", "Devika Rao", "Rohan Kulkarni", "Meera Joshi"],
    coverImage: img("meridian-commerce-hub", "cover"),
    images: [1, 2, 3, 4].map((n) => img("meridian-commerce-hub", String(n))),
    challenge:
      "A speculative office block in Lower Parel where the developer's pro-forma demanded maximum floor plate efficiency, and Mumbai's climate demanded the opposite. Glass towers around the site were running mechanical cooling twenty-four hours a day.",
    response:
      "We cut the building open. A full-height ventilation chimney runs through the core, drawing sea breeze across every floor plate through operable terracotta screens on the west facade. The structure is expressed, not clad — board-marked concrete columns set back from a deep, shaded edge zone that workers actually use. Each floor exchanges its full air volume naturally eleven times an hour without a single duct.",
    result:
      "The building leased out eight months ahead of projection, at the highest rate per square foot in the district. It runs air conditioning only four months of the year. The terracotta screens have become its signature on the skyline.",
    materials: ["Board-marked concrete", "Terracotta", "Mild steel", "Kota stone"],
    tags: ["Commercial", "Stack ventilation", "Workplace"],
  },
  {
    id: "03",
    slug: "sadhu-cultural-pavilion",
    title: "Sadhu Cultural Pavilion",
    subtitle: "A roof for a thousand gatherings",
    location: "Ahmedabad",
    year: "2022",
    category: "Cultural",
    area: "8,500 sq ft",
    duration: "14 months",
    team: ["Sanket Kalange", "Arjun Patwardhan", "Ishita Shah"],
    coverImage: img("sadhu-cultural-pavilion", "cover"),
    images: [1, 2, 3, 4].map((n) => img("sadhu-cultural-pavilion", String(n))),
    challenge:
      "A community trust needed a gathering space for music, weddings, lectures and mourning — events with opposite acoustic and emotional registers — on a tight budget, in Ahmedabad's brutal heat.",
    response:
      "One deep brick vault, open on all four sides. The vault's geometry was tuned with an acoustician so that a single voice carries from the centre, while the open edges let amplified music bleed softly into the gardens instead of echoing. Water channels line the plinth; air crossing them drops six degrees before it reaches the audience. Brick was fired four kilometres from the site by the same family kiln that built the old city.",
    result:
      "The pavilion hosts over two hundred events a year. It has no air conditioning and needs none. In 2022 it was longlisted for the Dezeen Awards — the jury called it 'a building that knows when to be silent.'",
    materials: ["Country brick", "Lime mortar", "Sandstone", "Water"],
    tags: ["Cultural", "Vault", "Evaporative cooling"],
  },
  {
    id: "04",
    slug: "vaastu-loft",
    title: "Vaastu Loft",
    subtitle: "An apartment rebuilt around its breath",
    location: "Bengaluru",
    year: "2023",
    category: "Interiors",
    area: "2,800 sq ft",
    duration: "9 months",
    team: ["Devika Rao", "Ishita Shah"],
    coverImage: img("vaastu-loft", "cover"),
    images: [1, 2, 3, 4].map((n) => img("vaastu-loft", String(n))),
    challenge:
      "A penthouse whose developer floor plan ignored every principle of orientation: the kitchen baked in the western sun, the bedrooms faced the service core, and not one room had cross-ventilation.",
    response:
      "We stripped the unit to its slab and rebuilt the plan as a Vaastu mandala interpreted literally — a void at the centre. Removing one non-structural bay created a double-height interior court under an operable skylight, and every room was re-hung off this lung. Teak screens, salvaged from a demolished Chettinad house, filter the western light into the relocated study.",
    result:
      "Interior temperatures dropped five degrees without touching the HVAC. Architectural Digest India photographed it for their 2023 'Best Redesigns' issue. The client, a software architect, says the central court is where every important decision of his company has since been made.",
    materials: ["Salvaged teak", "Athangudi tile", "Lime plaster", "Brass"],
    tags: ["Interiors", "Adaptive plan", "Courtyard"],
  },
  {
    id: "05",
    slug: "threshold-clinic",
    title: "Threshold Clinic",
    subtitle: "Healthcare that lowers the pulse at the door",
    location: "Nashik",
    year: "2024",
    category: "Healthcare",
    area: "6,200 sq ft",
    duration: "16 months",
    team: ["Sanket Kalange", "Rohan Kulkarni", "Meera Joshi"],
    coverImage: img("threshold-clinic", "cover"),
    images: [1, 2, 3, 4].map((n) => img("threshold-clinic", String(n))),
    challenge:
      "A diagnostic clinic on a loud arterial road. The clients — two doctors — had one observation from twenty years of practice: patients' blood pressure readings are distorted by the stress of the waiting room itself.",
    response:
      "The building turns its back to the road with a windowless rammed-earth wall, and every patient enters through a sequence: a shaded forecourt, a planted threshold, a waiting room that looks onto a closed garden with a single champa tree. Daylight is indirect everywhere; sound is held under forty decibels by mass, not absorption panels. Consultation rooms sit half a level below the garden, so patients look into leaves, not at equipment.",
    result:
      "The doctors now record measurably lower first-reading blood pressure than at their previous practice. The clinic was published by ArchDaily as a case study in calm-centred healthcare design.",
    materials: ["Rammed earth", "Basalt", "Ash timber", "Linen"],
    tags: ["Healthcare", "Acoustic mass", "Biophilic"],
  },
  {
    id: "06",
    slug: "kopeshwar-adaptive-block",
    title: "Kopeshwar Adaptive Block",
    subtitle: "A ginning mill given a second century",
    location: "Kolhapur",
    year: "2022",
    category: "Adaptive Reuse",
    area: "22,000 sq ft",
    duration: "24 months",
    team: ["Sanket Kalange", "Arjun Patwardhan", "Devika Rao", "Rohan Kulkarni"],
    coverImage: img("kopeshwar-adaptive-block", "cover"),
    images: [1, 2, 3, 4].map((n) => img("kopeshwar-adaptive-block", String(n))),
    challenge:
      "A 1923 cotton ginning mill — cast-iron columns, timber trusses, ninety years of oil soaked into the floor — slated for demolition to make way for a parking structure. The new owner wanted offices and a food hall but assumed the building could not be saved.",
    response:
      "We proved it could. Every cast-iron column was load-tested and kept; the timber trusses were repaired by boatwrights from the Konkan coast using the original joinery. New floors hang from a steel exoskeleton that never touches the old fabric — the twentieth century and the twenty-first stand one inch apart, clearly legible. The oil-stained floor was sealed, not erased: the building's working life remains underfoot.",
    result:
      "The block is now Kolhapur's most photographed interior and fully tenanted. The project won the firm a Dezeen Awards longlist and changed the municipal corporation's policy on industrial heritage demolition.",
    materials: ["Cast iron", "Burma teak trusses", "Weathering steel", "Oil-stained concrete"],
    tags: ["Adaptive Reuse", "Heritage", "Exoskeleton"],
  },
  {
    id: "07",
    slug: "river-edge-estate",
    title: "River Edge Estate",
    subtitle: "A weekend house that floods gracefully",
    location: "Alibaug",
    year: "2023",
    category: "Residential",
    area: "5,600 sq ft",
    duration: "20 months",
    team: ["Sanket Kalange", "Meera Joshi", "Ishita Shah"],
    coverImage: img("river-edge-estate", "cover"),
    images: [1, 2, 3, 4].map((n) => img("river-edge-estate", String(n))),
    challenge:
      "A spectacular site on a tidal creek that goes underwater twice a decade. Every consultant recommended a raised plinth that would have severed the house from the landscape the clients bought it for.",
    response:
      "We designed the ground floor to flood. Living spaces sit on a low plinth of laterite — a stone that improves with water — with bronze-mesh doors that let the creek in and out without damage. Everything that cannot get wet lives on the upper level, a long timber pavilion that frames the water. Power, services and the kitchen island sit above the hundred-year flood line. After a flood, the house needs a wash, not a renovation.",
    result:
      "In the 2023 monsoon the creek rose a metre into the site. The clients hosed down the ground floor and hosted dinner that weekend. The project was shortlisted for the RIBA International Award in 2024.",
    materials: ["Laterite", "Reclaimed teak", "Bronze mesh", "Lime concrete"],
    tags: ["Residential", "Flood-resilient", "Coastal"],
  },
  {
    id: "08",
    slug: "the-quiet-library",
    title: "The Quiet Library",
    subtitle: "Forty thousand books and one banyan tree",
    location: "Pune",
    year: "2021",
    category: "Institutional",
    area: "4,100 sq ft",
    duration: "15 months",
    team: ["Sanket Kalange", "Devika Rao", "Arjun Patwardhan"],
    coverImage: img("the-quiet-library", "cover"),
    images: [1, 2, 3, 4].map((n) => img("the-quiet-library", String(n))),
    challenge:
      "A neighbourhood trust library with a century-old banyan tree occupying the geometric centre of its only buildable plot. Arborists confirmed the root plate could not be built over — effectively deleting a third of the permissible area.",
    response:
      "The banyan became the reading room. The building wraps the tree in a C of load-bearing brick, its roof folding down to a deep verandah at the canopy edge. Stacks live in the climate-stable brick arms; readers migrate with the light — under the canopy in summer, against the warm south wall in winter. The tree's shade was measured across a full year and the section was drawn from that data.",
    result:
      "Membership tripled within a year of reopening. The library won the Indian Architecture Award for Young Practice of the Year in 2021, and the banyan — once slated for a 'trimming' — is now municipally protected.",
    materials: ["Load-bearing brick", "Kota stone", "Steel windows", "Canvas"],
    tags: ["Institutional", "Existing tree", "Load-bearing masonry"],
  },
];

export const categories = [
  "All",
  "Residential",
  "Commercial",
  "Cultural",
  "Interiors",
  "Adaptive Reuse",
] as const;

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function adjacentProjects(slug: string): { prev: Project; next: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  return { prev, next };
}

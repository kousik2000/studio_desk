export const services = [
  "Architecture & Planning",
  "Construction",
  "Interior Design & Fit-Out",
  "End-to-End Design & Build",
  "Not Sure",
] as const;

export type Service = typeof services[number];
export type ProjectType = "Residential" | "Commercial";
type Fact = readonly [label: string, value: string];
export type ProjectPackage = {
  id: string;
  name: string;
  type: ProjectType;
  service: Service;
  price?: number;
  unit?: "built-up sq ft";
  facts?: Fact[];
  description?: string;
};

export const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`;
export const minimumArea = 2000;
const areaLabel = minimumArea.toLocaleString("en-IN");
export const residentialTerms = "Final rates depend on the site, drawings and agreed quantities. Land, approvals, special foundations, external works, appliances and loose furniture are extra.";
export const interiorTerms = "Each includes one 5 ft TV console. Each wardrobe is up to 5 × 7 ft. Cabinet lengths and gypsum ceiling areas are maximums. An existing counter and sink are required.";
export const constructionTerms = `Minimum ${areaLabel} sq ft of built-up area. Fitted interiors are separate. Floor tile and bathroom fixture amounts are material allowances.`;
export const constructionInclusions = "All tiers include plans, structure, waterproofing, wiring, plumbing, doors, windows, painting, and a kitchen counter and sink. Safety checks apply to all tiers.";
export const interiors: ProjectPackage[] = ([
  [1, 295000, 6, 150],
  [2, 395000, 8, 300],
  [3, 495000, 10, 400],
] as const).map(([bhk, price, cabinets, ceiling]) => ({
  id: `interiors-${bhk}bhk`, name: `${bhk} BHK Interiors`, price,
  type: "Residential", service: "Interior Design & Fit-Out",
  facts: [["Base cabinets", `Up to ${cabinets} ft`], ["Wardrobes", `${bhk}`], ["Gypsum false ceiling", `Up to ${ceiling} sq ft`]],
}));

export const construction: ProjectPackage[] = ([
  ["Essential", 1850, 40, 12000],
  ["Standard", 2049, 55, 18000],
  ["Premium", 2299, 80, 25000],
] as const).map(([name, price, tile, fixture]) => ({
  id: `construction-${name.toLowerCase()}`, name: `${name} Construction`, price, unit: "built-up sq ft",
  type: "Residential", service: "Construction",
  description: name === "Essential" ? "Assumes a simple rectangular plan and painted façade." : undefined,
  facts: [["Floor tile allowance / sq ft", rupees(tile)], ["Fixture allowance / bathroom", rupees(fixture)], [`At ${areaLabel} sq ft, before GST`, rupees(price * minimumArea)]],
}));

const combinedRate = 2199;
const separateTotal = construction[1].price! * minimumArea + interiors[1].price!;
export const combined: ProjectPackage = {
  id: "standard-plus-2bhk", name: "Standard Construction + 2 BHK Interiors",
  type: "Residential", service: "End-to-End Design & Build", price: combinedRate, unit: "built-up sq ft",
  description: `For one 2 BHK home with at least ${areaLabel} sq ft of built-up area. Includes the 2 BHK interiors listed above.`,
  facts: [
    [`Combined at ${areaLabel} sq ft, before GST`, rupees(combinedRate * minimumArea)],
    ["Standard + 2 BHK interiors separately", rupees(separateTotal)],
    ["Difference at this size", rupees(separateTotal - combinedRate * minimumArea)],
  ],
};

export const commercial: ProjectPackage[] = [
  { id: "commercial-design", name: "Design & Planning", type: "Commercial", service: "Architecture & Planning", description: "Space planning and design development for your commercial brief. Deliverables are confirmed in the proposal." },
  { id: "commercial-fit-out", name: "Interior Fit-Out", type: "Commercial", service: "Interior Design & Fit-Out", description: "Interior design and execution for an existing commercial space. The scope is agreed after review." },
  { id: "commercial-design-build", name: "End-to-End Design & Build", type: "Commercial", service: "End-to-End Design & Build", description: "Coordinated architecture, engineering, construction and interiors from brief through handover, according to the agreed scope." },
];

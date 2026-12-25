import type { StaticImageData } from "next/image";
import type { IconName } from "@/components/icons";
import { priceItems, type PriceItem } from "./pricing";
import { SHOW_TERMITES } from "./site";

// Copy for the two Lakeland pages: /areas/lakeland and /areas/lakeland/rodent-control.
// The opening paragraphs of the Lakeland page are its `intro` in content/areas.ts.
// Every price comes from content/pricing.ts, so change prices there and both pages follow.

function price(id: string): PriceItem {
  const item = priceItems.find((p) => p.id === id);
  if (!item) throw new Error(`content/lakeland.ts: no coupon with the id "${id}" in content/pricing.ts`);
  return item;
}

/** An answer already given on a coupon, so the same question never gets two answers. */
function answer(id: string, q: string) {
  const faq = price(id).faqs.find((f) => f.q === q);
  if (!faq) throw new Error(`content/lakeland.ts: the "${id}" coupon no longer asks "${q}"`);
  return faq.a;
}

export const LAKELAND_RODENT_PATH = "/areas/lakeland/rodent-control";

// ---------------------------------------------------------------------------
// /areas/lakeland
// ---------------------------------------------------------------------------

export type LocalService = {
  name: string;
  icon: IconName;
  text: string;
  /** Coupons whose price is shown on the card. */
  prices: PriceItem[];
  links: { label: string; href: string }[];
};

export const lakelandServices: LocalService[] = [
  {
    name: "Rats and mice",
    icon: "rat",
    text: "Noise over the bedroom ceiling after dark is usually roof rats. We look for the way in, set traps and bait, and come back to check. Mice get the same careful look, mostly around the kitchen and garage.",
    prices: [price("rat")],
    links: [{ label: "Rodent control in Lakeland", href: LAKELAND_RODENT_PATH }],
  },
  ...(SHOW_TERMITES
    ? [
        {
          name: "Termites",
          icon: "termite" as const,
          text: "Wings on the windowsill in spring are worth a phone call. We check the house for mud tubes and damaged wood and show you what we find. If you need treatment, we use a bait system and come back every year to inspect it.",
          prices: [price("termite")],
          links: [{ label: "Termite control", href: "/services/termite-control" }],
        },
      ]
    : []),
  {
    name: "Roaches",
    icon: "cockroach",
    text: "A big palmetto bug in the bathroom probably wandered in from the yard. Small tan roaches in the kitchen are German roaches, and those live with you. Each kind gets its own treatment, and the German roach price includes two follow ups.",
    prices: [price("german-roach"), price("quarterly")],
    links: [{ label: "Roach control", href: "/pests/cockroaches" }],
  },
  {
    name: "Ants and fire ants",
    icon: "ant",
    text: "Sugar ants on the counter are part of our regular pest service. Fire ants are a yard job. We measure the area with you first, so you know the total before we treat a single mound.",
    prices: [price("quarterly"), price("fire-ant")],
    links: [{ label: "Ant control", href: "/pests/ants" }],
  },
  {
    name: "Mosquitoes",
    icon: "mosquito",
    text: "Mosquitoes sit out the heat in shrubs and shade, so that is where we treat. We also walk the yard for standing water. A plant saucer is plenty for them to breed in.",
    prices: [price("mosquito")],
    links: [{ label: "Mosquito control", href: "/services/mosquito-control" }],
  },
  {
    name: "Fleas",
    icon: "flea",
    text: "Tell us where the dog sleeps and where you are getting bitten. We treat those spots and skip the ones that do not need it. Ask your vet about treating your pets at the same time.",
    prices: [price("flea")],
    links: [{ label: "Flea control", href: "/pests/fleas" }],
  },
  {
    name: "Spiders",
    icon: "spider",
    text: "Most spiders on the porch are there for the bugs around the light. We take down webs we can reach under the eaves and treat for what the spiders are eating. If you think you have a widow, leave it alone and call.",
    prices: [price("quarterly")],
    links: [{ label: "Spider control", href: "/pests/spiders" }],
  },
  {
    name: "Gophers",
    icon: "gopher",
    text: "Fan shaped piles of loose dirt across the lawn mean a gopher is feeding underneath. You pay once, and we cover the active areas on your property for a full year.",
    prices: [price("gopher")],
    links: [{ label: "Gopher control", href: "/pests/gophers" }],
  },
  {
    name: "Bats",
    icon: "bat",
    text: "Florida protects bats, and there are times of year they cannot be moved out. Do not seal the hole while they are inside. We will come look for free and tell you what the law allows right now.",
    prices: [price("bat")],
    links: [{ label: "Bat control", href: "/pests/bats" }],
  },
  {
    name: "Bees and yellow jackets",
    icon: "bug",
    text: "Watch where they fly in and out, but do it from a distance. A nest in a bush is a simpler job than one inside a wall. We confirm your price once we see how to reach it.",
    prices: [price("bee"), price("yellow-jacket")],
    links: [{ label: "Bees, wasps, and other bugs", href: "/pests/specialty-bugs" }],
  },
  {
    name: "Commercial and rental property",
    icon: "building",
    text: "We treat restaurants, offices, shops, and warehouses, and we can come before or after you open. For rentals we handle regular service, move outs, and tenant calls. You get a written report for every visit.",
    prices: [price("commercial")],
    links: [
      { label: "Commercial pest control", href: "/services/commercial-services" },
      { label: "Rental property service", href: "/services/property-management-services" },
    ],
  },
];

export const lakelandHomes = [
  {
    title: "Older homes",
    text: [
      "Think of the bungalows around Lake Morton and the streets close to downtown. These houses have had decades to settle, and every gap that opened along the way is a door for something.",
      "This is where we tend to see roof rats overhead and roaches in the walls. The rats come across from the big trees. The roaches go where it is dark and damp.",
    ],
    checks: ["Limbs resting on the roof", "Gaps where pipes and wires go in", "Attic vents with torn screens", "Damp wood under sinks and porches"],
  },
  {
    title: "Newer builds",
    text: [
      "In the neighborhoods off the Polk Parkway, the house may be tight but the ground around it was just torn up. Fire ants move into fresh sod fast.",
      "When the lot next door gets cleared, whatever lived there needs a new place. That is when mice and roaches show up in a garage that never had them before.",
    ],
    checks: ["Mounds in new sod after a rain", "The rubber seal under the garage door", "Gaps around the AC line", "Construction debris left near the house"],
  },
];

export const lakelandFaqs = [
  {
    q: "How much does pest control cost in Lakeland?",
    a: `The first quarterly service starts at ${price("quarterly").headline.amount} for homes up to 2,500 square feet. A one time treatment is ${price("one-time").headline.amount}, and rat control starts at ${price("rat").headline.amount}. You get your exact price before we treat, and there are no monthly fees.`,
  },
  {
    q: "Can you come out today?",
    a: "Call before 2 PM and we can be there the same day. We are open Monday to Friday, 8 AM to 6 PM.",
  },
  {
    q: "Do I have to sign a contract?",
    a: "No. You pay for the service you book. If you want us back, you call us back.",
  },
  {
    q: "Which pests do you treat?",
    a: `Rats, mice, roaches, ants, fire ants, ${SHOW_TERMITES ? "termites, " : ""}mosquitoes, fleas, spiders, gophers, bats, bees, and yellow jackets. If you do not know what you are looking at, text us a photo and we will tell you.`,
  },
  {
    q: "Which parts of Lakeland do you serve?",
    a: "All of it. We work downtown, around Lake Morton, in the newer neighborhoods off the Polk Parkway, and south through Medulla. Our techs drive over from our office in Bartow.",
  },
];

// ---------------------------------------------------------------------------
// /areas/lakeland/rodent-control
// ---------------------------------------------------------------------------

export const ratPrice = price("rat");

export const rodentIntro = [
  "You are lying in bed and something is running across the ceiling. It stops, scratches for a while, then takes off again. In this part of Florida, a roof rat is a good bet.",
  "We are a family owned company that got its start in Lakeland in 1959. We will find how they are getting in, get them out, and tell you what it costs before we start.",
];

export const rodentSigns = [
  "Running or scratching overhead once the house goes quiet",
  "Droppings the size of a raisin in the attic or garage, which points to rats",
  "Droppings the size of a grain of rice in a drawer or pantry, which points to mice",
  "Dark, greasy smudges along beams and walls where they travel",
  "Tooth marks on wood, wires, or food boxes",
  "Oranges hollowed out while they are still on the tree",
  "Shredded paper or fabric tucked into a corner",
];

export const rodentKinds = [
  {
    name: "Roof rats",
    tell: "Slim, with big ears and a tail longer than the body. They are good climbers, so the noise comes from above.",
    nest: "Attics, palm trees, and thick vines.",
  },
  {
    name: "Norway rats",
    tell: "Heavier and thicker, with small ears and a shorter tail. They stay low and dig.",
    nest: "Burrows along the slab, under sheds, and near dumpsters.",
  },
  {
    name: "House mice",
    tell: "Small and gray brown, with ears that look too big for the head. A young roof rat has bigger feet and a thicker head.",
    nest: "Close to food. Behind the stove, in a wall, or in a box nobody has opened in a while.",
  },
];

export const rodentEntry = [
  {
    title: "The roof line",
    text: "Loose soffits, attic vents, and the corners where two roofs meet. Roof rats come in from above, so we start there.",
  },
  {
    title: "Pipes and wires",
    text: "Look where the AC line, plumbing, and cable go through the wall. A mouse can fit through a gap about as wide as a pencil.",
  },
  {
    title: "Tree limbs",
    text: "A limb touching the roof is a bridge. Cut it back and they have to find another way up.",
  },
  {
    title: "Fallen palm fruit",
    text: "Palms drop fruit, and the fruit brings rodents into the yard. Rake it up, and trim the seed pods before they drop.",
  },
];

export const rodentSource = {
  name: "University of Florida guide to keeping pests out with landscaping",
  url: "https://ask.ifas.ufl.edu/publication/IN1397",
};

export const rodentSteps = [
  {
    title: "Inspect",
    text: "We go through the attic, the roof line, and the gaps around pipes and wires. Then you get a plan and a price.",
  },
  {
    title: "Trap and bait",
    text: "Traps and tamper resistant bait stations go where the rodents travel, away from kids and pets.",
  },
  {
    title: "Follow up",
    text: "We come back to check the traps until the activity stops.",
  },
];

export const rodentFaqs = [
  {
    q: "How much does rat control cost?",
    a: `It starts at ${ratPrice.headline.amount}. That includes ${answer("rat", "What does the price include?").replace(/^An/, "an")}`,
  },
  { q: "How long does it take to get rid of rats?", a: answer("rat", "How long will it take to get rid of rats?") },
  { q: "Will rats leave on their own?", a: answer("rat", "Will they leave on their own?") },
  {
    q: "Is sealing the entry points included?",
    a: "No. We can do it, but sealing is separate work. We will give you a price for it after the inspection.",
  },
  { q: "Do you cover mice too?", a: answer("platinum", "Does it cover mice?") },
  { q: "Do you offer same day service?", a: answer("rat", "Do you offer same day service?") },
];

export type LocalJob = {
  /** Neighborhood only, never a street address. */
  neighborhood: string;
  problem: string;
  fix: string;
  photo: { src: StaticImageData; alt: string };
};

/**
 * TODO(owner): real rodent jobs in Lakeland, newest first. The "Recent jobs"
 * section stays hidden while this list is empty. Only add jobs that happened,
 * with a real photo the customer is fine with sharing. Example:
 *   import job1 from "@/public/images/jobs/lakeland-1.webp";
 *   { neighborhood: "...", problem: "...", fix: "...", photo: { src: job1, alt: "..." } }
 */
export const lakelandRodentJobs: LocalJob[] = [];

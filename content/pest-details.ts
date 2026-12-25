import type { StaticImageData } from "next/image";
import fireAnts from "@/public/images/pests/fire-ants.webp";
import fireAntMound from "@/public/images/pests/fire-ant-mound.webp";
import germanCockroach from "@/public/images/pests/german-cockroach.webp";
import palmettoBug from "@/public/images/pests/palmetto-bug.webp";
import tigerMosquito from "@/public/images/pests/asian-tiger-mosquito.webp";
import standingWater from "@/public/images/pests/standing-water-yard.webp";
import blackWidow from "@/public/images/pests/black-widow-spider.webp";
import brownWidow from "@/public/images/pests/brown-widow-egg-sacs.webp";
import roofRat from "@/public/images/pests/roof-rat-attic.webp";
import ratOrange from "@/public/images/pests/roof-rat-orange-damage.webp";
import houseMouse from "@/public/images/pests/house-mouse-pantry.webp";
import mouseDroppings from "@/public/images/pests/mouse-droppings-drawer.webp";
import bedBug from "@/public/images/pests/bed-bug-mattress.webp";
import bedBugSigns from "@/public/images/pests/bed-bug-signs-mattress.webp";
import catFlea from "@/public/images/pests/cat-flea.webp";
import dogScratching from "@/public/images/pests/dog-scratching-fleas.webp";
import termites from "@/public/images/pests/subterranean-termites.webp";
import mudTubes from "@/public/images/pests/termite-mud-tubes.webp";
import batsAttic from "@/public/images/pests/bats-attic.webp";
import batsSoffit from "@/public/images/pests/bats-leaving-soffit.webp";
import grainBeetles from "@/public/images/pests/grain-beetles-pantry.webp";
import carpetBeetle from "@/public/images/pests/carpet-beetle-wool.webp";
import houseCricket from "@/public/images/pests/house-cricket.webp";
import porchLight from "@/public/images/pests/porch-light-insects.webp";
import earwig from "@/public/images/pests/ringlegged-earwig.webp";
import wetMulch from "@/public/images/pests/wet-mulch-foundation.webp";
import pocketGopher from "@/public/images/pests/pocket-gopher.webp";
import gopherMounds from "@/public/images/pests/gopher-mounds-lawn.webp";
import silverfish from "@/public/images/pests/silverfish-book.webp";
import yellowjacket from "@/public/images/pests/yellowjacket-nest.webp";

// The long part of each pest page: stats, the kinds we have in Florida, what
// treatment looks like, and questions. The short part (signs, prevention, when
// to call) is in content/pests.ts, and prices are in content/pricing.ts.
//
// Every number here comes from one of the `sources` on the same entry. Keep it
// that way: if you change a number, change the source with it.
//
// The photos are AI generated. Captions stay generic, as everywhere on the site.

export type PestPhoto = { src: StaticImageData; alt: string; caption: string };

export type PestDetail = {
  /** Search title and main heading, written the way people search. Under 38 characters. */
  title: string;
  /** Search result description. Under 160 characters. */
  description: string;
  photo: PestPhoto;
  scene: PestPhoto;
  stats: { value: string; label: string }[];
  /** Kinds found in Florida, or the look alikes people mix up. */
  kindsTitle: string;
  kinds: { name: string; text: string }[];
  /** Why it matters and how it plays out at a house. */
  problemTitle: string;
  problem: string[];
  treatTitle: string;
  treat: string[];
  faqs: { q: string; a: string }[];
  sources: { name: string; url: string }[];
};

const uf = (id: string) => `https://ask.ifas.ufl.edu/publication/${id}`;

export const pestDetails: Record<string, PestDetail> = {
  ants: {
    title: "Ant Exterminator in Polk County, FL",
    description:
      "Ghost ants in the kitchen or fire ants in the yard? Local ant exterminator in Bartow. Pest control from $199, fire ants $150 per 1/2 acre. Call 863-533-1294.",
    photo: { src: fireAnts, alt: "Red imported fire ants on a sandy mound in a Florida lawn", caption: "Red imported fire ants" },
    scene: { src: fireAntMound, alt: "Fire ant mound in the grass beside a driveway after rain", caption: "Fresh mounds often show up after a good rain." },
    stats: [
      { value: "7 million", label: "fire ants can live on one acre, even with only one queen per mound" },
      { value: "100 to 1,000", label: "mounds per acre where the colonies have several queens" },
      { value: "6 months", label: "for a new fire ant colony to start turning out new workers every day" },
    ],
    kindsTitle: "Which ant do you have?",
    kinds: [
      { name: "Fire ants", text: "Reddish brown, and mad the second you touch the mound. They run up your leg before they sting. The sting burns, then turns into a white blister within about a day." },
      { name: "Ghost ants", text: "Tiny, with a dark head and pale legs, so they seem to vanish on a light counter. They love sugar. Most people here just call them sugar ants. They nest in wall voids and behind cabinets." },
      { name: "Carpenter ants", text: "The big ones, usually out at night. They hollow out damp or rotted wood to nest in. If you keep seeing them inside, look for a leak." },
    ],
    problemTitle: "Why ants keep coming back",
    problem: [
      "The ants on your counter are a small part of the colony. The queens stay in the nest, and they keep laying eggs while you wipe up the trail.",
      "Ghost ants are the worst for this. A colony can have a lot of queens and several nests at once. When part of the colony packs up and moves, you get ants in the bathroom that used to be in the kitchen.",
      "Fire ants are a yard problem until the yard floods. Then they go looking for high ground, and your slab, your AC pad, and your electrical box all count.",
    ],
    treatTitle: "How we treat for ants",
    treat: [
      "We figure out which ant it is first. What works on fire ants does very little for ghost ants.",
      "We follow the trail back to where they nest and where they get in.",
      "We treat the outside, the entry points, and the inside where it is needed.",
      "For fire ants, we look over the yard and tell you how much of it needs treatment before we start.",
    ],
    faqs: [
      { q: "Why do I have ants in a clean house?", a: "Ants need very little. A drip under the sink or a few crumbs behind the toaster will do it. Heavy rain also pushes them inside, clean house or not." },
      { q: "Should I spray the ants I see?", a: "You can, but it only kills the ones you hit. The nest is still there. If you call us, leave a trail alone until we get there. It shows us where they are coming from." },
      { q: "Are fire ant stings dangerous?", a: "For most people they hurt and itch for a few days. Some people are allergic. Trouble breathing, swelling of the face, or dizziness after a sting means call 911." },
      { q: "Can you treat the whole yard for fire ants?", a: "Yes. We price it by the 1/2 acre and confirm the area with you first." },
    ],
    sources: [
      { name: "UF/IFAS: Red Imported Fire Ants and Their Impacts on Wildlife", url: "https://ufdcimages.uflib.ufl.edu/IR/00/00/24/48/00001/UW24200.pdf" },
      { name: "UF/IFAS: Ghost Ant", url: uf("IN532") },
    ],
  },

  cockroaches: {
    title: "Roach Exterminator in Polk County, FL",
    description:
      "German roaches in the kitchen or palmetto bugs in the garage? Local roach exterminator in Bartow. German roach treatment $167, no contract. Call 863-533-1294.",
    photo: { src: germanCockroach, alt: "German cockroach with two dark stripes behind its head on a kitchen counter", caption: "German cockroach. Look for the two dark stripes behind the head." },
    scene: { src: palmettoBug, alt: "Large reddish brown American cockroach in wet leaves next to a house at night", caption: "American cockroach, one of the big ones people call palmetto bugs" },
    stats: [
      { value: "30 to 40", label: "young in a single German roach egg case" },
      { value: "240 to 320", label: "offspring from one female German roach over her life" },
      { value: "100 days", label: "from egg to egg laying adult, give or take, for a German roach" },
    ],
    kindsTitle: "Big roach or small roach?",
    kinds: [
      { name: "German roach", text: "About half an inch long, light brown, with two dark stripes behind the head. Lives inside, near food and water. This is the one that takes over a kitchen." },
      { name: "American roach", text: "Reddish brown and up to 2 inches long. Lives outside, in sewers, and in damp spots like garages. Comes in through drains and gaps under doors." },
      { name: "Smokybrown roach", text: "Dark, shiny, and a good flyer. Likes trees, gutters, and attics. If roaches are coming from the ceiling, suspect this one." },
      { name: "Florida woods roach", text: "Wide, nearly black, and slow. The original palmetto bug. It lives in leaf piles and woodpiles and lets off a bad smell when it is bothered." },
    ],
    problemTitle: "When a roach is a real problem",
    problem: [
      "One big roach in the garage after a storm came from the yard. Clean up the leaves, fix the door sweep, and keep up the outside treatment.",
      "Small roaches in the kitchen are different. They live in the house, and they were there a while before you saw one. If you see them in the daytime, the good hiding places are already full.",
      "Most German roaches get carried in. They come in grocery bags, boxes, used appliances, and a neighbor's wall if you live in an apartment.",
    ],
    treatTitle: "How we get rid of roaches",
    treat: [
      "We check behind and under the appliances, inside cabinets, and around the plumbing to see how far they have spread.",
      "We treat the spots where they are living.",
      "For German roaches we come back twice. Eggs that were safe inside the case on day one have hatched by then.",
      "For the big outdoor roaches we work on the outside of the house, where they live and where they get in.",
    ],
    faqs: [
      { q: "Do foggers work on German roaches?", a: "We do not recommend them. The fog lands on open surfaces, and German roaches are packed into cracks behind the fridge and inside cabinet hinges where it does not reach." },
      { q: "How long does it take to get rid of German roaches?", a: "Plan on several weeks. Egg cases keep hatching after the first treatment, so the two follow up visits matter as much as the first one." },
      { q: "What should I do before you come?", a: "Tell us what you are seeing and where when you call. If you have cleared out under the sink and wiped up grease around the stove, that helps. Please do not spray first. It pushes roaches deeper into the walls." },
      { q: "Are palmetto bugs and cockroaches the same thing?", a: "Yes. Palmetto bug is a Florida name for the large cockroaches that live outdoors." },
    ],
    sources: [
      { name: "UF/IFAS: Cockroaches and Their Management", url: uf("IG082") },
      { name: "UF/IFAS: Pest Management of German Cockroaches", url: uf("IN1190") },
      { name: "UF/IFAS: German Cockroach", url: uf("IN128") },
    ],
  },

  mosquitoes: {
    title: "Mosquito Control in Polk County, FL",
    description:
      "Mosquito yard treatment from $149 in Lakeland, Winter Haven, Bartow, and all of Polk County. One time price, no contract. Call before 2 PM for same day service.",
    photo: { src: tigerMosquito, alt: "Asian tiger mosquito with a white stripe down its back on a green leaf", caption: "Asian tiger mosquito. One white stripe down the back, white bands on the legs." },
    scene: { src: standingWater, alt: "Plant saucers and a bucket holding rainwater on a patio behind a Florida home on a lake", caption: "A few saucers and one bucket can keep a whole yard supplied." },
    stats: [
      { value: "90", label: "kinds of mosquito are known to live in Florida" },
      { value: "7 to 10 days", label: "from egg to biting adult for the ones that breed in buckets and saucers" },
      { value: "8 months", label: "is how long their eggs can sit dry and still hatch when it rains" },
      { value: "3,600+", label: "mosquito traps set out by Polk County in 2023" },
    ],
    kindsTitle: "The ones that bite you here",
    kinds: [
      { name: "Asian tiger mosquito", text: "Small, black and white, and out in the daytime. It breeds in anything that holds a little water, so the ones biting you probably came from your yard or the next one over." },
      { name: "Yellow fever mosquito", text: "Looks a lot like the tiger mosquito. Lives close to houses, bites during the day, and goes for ankles. It can carry dengue and Zika." },
      { name: "Marsh and lake mosquitoes", text: "These come off standing water, wet pasture, and lake edges. Many of them bite around sunset and into the night." },
    ],
    problemTitle: "Why your yard has more than the neighbor's",
    problem: [
      "It usually comes down to water and shade. Bromeliads, clogged gutters, a tarp over the boat, the saucer under a fern. Any of those can raise mosquitoes, and in summer the rain fills them back up almost every afternoon.",
      "The adults spend the hot part of the day under leaves and in thick shrubs. That is why a shady yard with good landscaping can be worse than an open one.",
      "Polk County runs its own mosquito control program, and it helps. The flower pots and shrubs in your own yard are still up to you, or us.",
    ],
    treatTitle: "What a yard treatment covers",
    treat: [
      "We walk the yard and point out the water you may have missed.",
      "We treat the places mosquitoes rest during the day, like shrubs, shady corners, and under decks.",
      "Keep pets inside until everything dries.",
      "During rainy season, repeat treatments keep the numbers down. You decide each time. There is no contract.",
    ],
    faqs: [
      { q: "When is mosquito season in Polk County?", a: "June through September is the worst of it because of the rain. In a warm year you can get bitten in any month." },
      { q: "Will one treatment get rid of every mosquito?", a: "No, and nobody can promise that. New ones fly in from lakes and other yards. Treating the shade and emptying the water cuts the numbers a lot." },
      { q: "What about the mosquitoes in my bromeliads?", a: "The cups in the middle hold water and some mosquitoes breed in them. Flush them out with a hose about once a week." },
      { q: "Can I book a treatment before a party?", a: "Yes. Call us with the date and we will find a time that works." },
    ],
    sources: [
      { name: "UF/IFAS: Florida Container Mosquitoes", url: uf("IN1315") },
      { name: "CDC: Life Cycle of Aedes Mosquitoes", url: "https://www.cdc.gov/mosquitoes/about/life-cycle-of-aedes-mosquitoes.html" },
      { name: "Polk County Mosquito Control", url: "https://www.polkfl.gov/mosquito-control-protects-polk-county/" },
    ],
  },

  spiders: {
    title: "Spider Control in Polk County, FL",
    description:
      "Black widows, brown widows, and webs all over the porch. Local spider control from our Bartow office. Pest control from $199. Call 863-533-1294.",
    photo: { src: blackWidow, alt: "Black widow spider with a red hourglass hanging in a web in a wooden shed", caption: "Southern black widow. The red hourglass is on the belly." },
    scene: { src: brownWidow, alt: "Brown widow spider beside two spiky egg sacs under a plastic patio chair", caption: "Brown widow egg sacs are round with little spikes all over." },
    stats: [
      { value: "250+", label: "kinds of spider live in Florida" },
      { value: "4", label: "of them are widows, the only ones established here with a bite that may need a doctor" },
      { value: "0", label: "proof that brown recluse spiders have settled in Florida" },
    ],
    kindsTitle: "Spiders you are likely to see",
    kinds: [
      { name: "Brown widow", text: "Tan or gray with an orange hourglass. Shy. Builds under patio chairs, in the lip of a plant pot, and inside the grill cover. The spiky egg sacs give it away." },
      { name: "Southern black widow", text: "Glossy black with a red hourglass. Likes dark, quiet spots such as sheds, meter boxes, and stacked wood." },
      { name: "Southern house spider", text: "People mistake the males for brown recluses all the time. They are harmless. The females make messy webs around window corners and brick." },
      { name: "Golden silk spider", text: "The banana spider. Big, with a gold web across the path at face height. It looks terrible and is no danger to you." },
    ],
    problemTitle: "What brings spiders to a house",
    problem: [
      "Bugs do. A porch light pulls in moths, the moths feed the spiders, and by August the eaves are covered.",
      "Knocking webs down helps, and we do that too. If nothing changes about the bugs, though, the webs will be back in a week or two.",
      "Most bites happen when somebody reaches where they cannot see. Wear gloves when you move firewood or clean out the shed, and look under the chair before you sit on it.",
    ],
    treatTitle: "How we treat for spiders",
    treat: [
      "We knock down the webs and egg sacs we can reach around eaves, porches, and windows.",
      "We check the places widows like, such as patio furniture, sheds, and garage corners.",
      "We treat around the outside of the house to cut down the insects the spiders are eating.",
      "If you want us to look at one spot in particular, tell us when you book.",
    ],
    faqs: [
      { q: "Are there brown recluse spiders in Polk County?", a: "Very unlikely. The University of Florida says there is no scientific evidence that any recluse is established in Florida. A few have turned up in shipments. Most of the ones people report are southern house spiders." },
      { q: "What do I do if a widow bites me?", a: "Wash the bite, put ice on it, and call a doctor or Poison Control at 1 800 222 1222. If you have bad cramps, chest pain, or trouble breathing, call 911." },
      { q: "Should I kill the big yellow spider in my yard?", a: "No need. Golden silk spiders and garden spiders eat a lot of bugs and stay in their webs. If the web is in the way, move it with a broom." },
      { q: "Does spider treatment last?", a: "It lasts longer when the insects around the house are kept down, which is why spiders are part of our quarterly service." },
    ],
    sources: [
      { name: "UF/IFAS: Common and Charismatic Florida Spiders", url: uf("IN1366") },
      { name: "UF/IFAS Sarasota County: Brown Widow Spider", url: "https://sfyl.ifas.ufl.edu/sarasota/natural-resources/chemicals-in-the-environment/integrated-pest-management/brown-widow-spider/" },
    ],
  },

  rats: {
    title: "Rat Exterminator in Polk County, FL",
    description:
      "Scratching in the attic at night? We find how roof rats get in, trap them, and quote the sealing. Rat control from $299 in Polk County. Call 863-533-1294.",
    photo: { src: roofRat, alt: "Roof rat walking on a wooden beam in an attic with insulation", caption: "Roof rat. The tail is longer than the body." },
    scene: { src: ratOrange, alt: "Orange on a backyard tree hollowed out through a round hole", caption: "A hollow orange still hanging on the tree is a classic roof rat sign." },
    stats: [
      { value: "3 to 5", label: "litters is typical for one female roof rat" },
      { value: "Up to 8", label: "young in each litter" },
      { value: "1/2 inch", label: "under a door is enough room for a rat to squeeze in" },
      { value: "300 feet", label: "or more is a normal trip for a roof rat looking for food" },
    ],
    kindsTitle: "Roof rat or Norway rat?",
    kinds: [
      { name: "Roof rat", text: "Slim, with big ears and a long tail. Climbs like a squirrel. Lives in attics, palm trees, and thick vines. In Florida this is the main rat in neighborhoods. Old timers call it a fruit rat or citrus rat." },
      { name: "Norway rat", text: "Heavier, with small ears and a shorter tail. Stays low and digs. You find burrows along slabs, under sheds, and near dumpsters." },
    ],
    problemTitle: "What rats do to a house",
    problem: [
      "They chew. In an attic that means wood, AC ducts, and the wiring. Gnawed wires can start a fire.",
      "They also leave droppings and urine in the insulation. Rats can carry salmonella and leptospirosis, among other things, so do not sweep up a dry mess without gloves and a mask.",
      "Polk County is easy living for a roof rat. There are oranges, oaks that touch the roof, and palms nobody has trimmed in years. Once one finds a gap at the roof line, more tend to follow.",
    ],
    treatTitle: "How we get rats out",
    treat: [
      "We inspect the attic, the roof line, and the gaps around pipes and wires.",
      "You get a plan and a price before we start.",
      "We set traps and tamper resistant bait stations where rats travel, away from kids and pets.",
      "We come back to check until the activity stops.",
      "We can seal the entry points too. That is separate work with its own price, since every roof is different.",
    ],
    faqs: [
      { q: "How do I know if it is rats or squirrels?", a: "Listen for the time. Squirrels are up in the morning and through the day. Rats start moving after dark. Droppings about 1/2 inch long with pointed ends mean roof rats." },
      { q: "Can I just use poison from the store?", a: "We would not start there. A rat can die inside a wall and smell for weeks, and loose bait is a danger to pets, owls, and hawks. Traps let you know what you caught and when it is over." },
      { q: "Do I need to seal the house?", a: "If you do not, new rats will find the same hole. We point out every gap we see and give you a price to close them." },
      { q: "Will trimming trees keep rats off the roof?", a: "It helps a lot. Keep branches at least six feet back from the roof, trim the dead palm fronds, and pick up fallen fruit." },
    ],
    sources: [
      { name: "University of California IPM: Rats", url: "https://ipm.ucanr.edu/home-and-landscape/rats/" },
      { name: "UF/IFAS: Invasive species that invade households", url: "https://blogs.ifas.ufl.edu/news/2023/02/22/uf-ifas-entomologist-lists-top-eight-invasive-species-that-invade-households-and-empty-wallets/" },
    ],
  },

  mice: {
    title: "Mouse Exterminator in Polk County, FL",
    description:
      "Droppings in the drawer or noise in the wall? Local mouse exterminator serving Lakeland, Bartow, Winter Haven, and all of Polk County. Call 863-533-1294.",
    photo: { src: houseMouse, alt: "House mouse on a pantry shelf next to a chewed cardboard box", caption: "House mouse. Big ears and a tail about as long as its body." },
    scene: { src: mouseDroppings, alt: "Small dark mouse droppings and shredded paper in the corner of a kitchen drawer", caption: "Droppings the size of a grain of rice usually mean mice." },
    stats: [
      { value: "1/4 inch", label: "is all a mouse needs to get inside, about the width of a pencil" },
      { value: "5 to 10", label: "litters a year from one female" },
      { value: "50 to 75", label: "droppings left behind by one mouse every day" },
    ],
    kindsTitle: "Mouse or young rat?",
    kinds: [
      { name: "House mouse", text: "Small and gray brown, with ears that look too big for its head. Droppings are 1/8 to 1/4 inch with pointed ends." },
      { name: "Young roof rat", text: "Bigger feet, a thicker head, and droppings closer to 1/2 inch. If the noise is in the attic, think rat before mouse." },
    ],
    problemTitle: "Why a couple of mice turn into a lot of mice",
    problem: [
      "A female can have five or six pups at a time, and she can do it again a few weeks later. If you catch one a week, they may be having them faster than you are catching them.",
      "Mice do not travel far. They will nest behind the stove and never leave the kitchen if there is enough to eat. They chew into bags and boxes and foul more food than they eat.",
      "Homes near cleared land get hit hard. When a field gets graded for a new subdivision, whatever lived there has to go somewhere.",
    ],
    treatTitle: "How we handle mice",
    treat: [
      "We look for droppings, rub marks, and chewed packages to find where they are nesting.",
      "We check the outside for gaps, starting with the garage door, the AC line, and the pipes.",
      "We set traps along the walls where mice run, out of reach of kids and pets.",
      "We tell you which gaps need closing and give you a price if you want us to do it.",
    ],
    faqs: [
      { q: "I only saw one mouse. Is that a problem?", a: "Probably. Mice stay hidden, so by the time you see one there are usually more. Check under the sink and behind the stove for droppings." },
      { q: "What can I use to plug a mouse hole?", a: "Steel wool with caulk over it works for small gaps. Use metal flashing or cement for bigger ones. Mice chew right through foam and plastic." },
      { q: "How do I clean up droppings?", a: "Air out the room, put on gloves, and wet the droppings with disinfectant. Wait five minutes and wipe them up with a paper towel. Do not sweep or vacuum them dry." },
      { q: "Does the Platinum service cover mice?", a: "Yes. Platinum covers general pests, rats, and mice in one price. Sealing the holes is a separate quote." },
    ],
    sources: [
      { name: "CDC: How to Seal Up to Prevent Rodents", url: "https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html" },
      { name: "University of California IPM: House Mouse", url: "https://ipm.ucanr.edu/home-and-landscape/house-mouse/" },
      { name: "University of Nebraska: Controlling House Mice", url: "https://extensionpubs.unl.edu/publication/g1105/2012/pdf/view/g1105-2012.pdf" },
    ],
  },

  "bed-bugs": {
    title: "Bed Bug Exterminator, Polk County FL",
    description:
      "Bites in the morning and spots on the sheets? Local bed bug exterminator with a follow up visit included. Serving all of Polk County. Call 863-533-1294.",
    photo: { src: bedBug, alt: "Adult bed bug crawling along the seam of a white mattress", caption: "Adult bed bug. Flat, reddish brown, about the size of an apple seed." },
    scene: { src: bedBugSigns, alt: "Dark spots along the seam at the corner of a mattress with the sheet pulled back", caption: "Pull the sheet back and check the corners and seams first." },
    stats: [
      { value: "200", label: "eggs from one female in her lifetime" },
      { value: "6 to 7 months", label: "is how long an adult can live without feeding" },
      { value: "113°F", label: "is the temperature bed bugs start to die at, which is why a hot dryer works" },
    ],
    kindsTitle: "Bed bug, flea, or something else?",
    kinds: [
      { name: "Bed bugs", text: "Bites show up on skin that was uncovered while you slept, often in a line or a cluster. You will find dark spots on the mattress seams." },
      { name: "Fleas", text: "Bites are mostly around the ankles and happen when you are up and walking around. Pets are usually scratching too." },
      { name: "Carpet beetles", text: "They do not bite, but the hairs on the larvae can give you an itchy rash. Look for fuzzy little larvae in the closet and no spots on the sheets." },
    ],
    problemTitle: "How you ended up with bed bugs",
    problem: [
      "You carried them in, or somebody visiting did. Bed bugs ride in luggage, purses, clothes, and used furniture. A dirty house has nothing to do with it.",
      "They are not known to spread disease. What they do is wreck your sleep. A lot of people move to the couch, and then the bed bugs follow them to the couch.",
      "If you find them, stay in your own bed and do not start hauling things to other rooms. That is how one bedroom turns into three.",
    ],
    treatTitle: "How bed bug treatment works",
    treat: [
      "We inspect the bed, the frame, the headboard, and the furniture close to it to see how far they have gone.",
      "You get a plan and a price before we treat.",
      "We treat the seams, cracks, and joints where they hide.",
      "We come back for a follow up visit. Eggs can survive a first treatment, so the second one is what finishes the job.",
    ],
    faqs: [
      { q: "Do I have to throw out my mattress?", a: "Usually not. Wait until we look at it. If you drag a mattress through the house, you can drop bed bugs in every room on the way out." },
      { q: "Do bug bombs work on bed bugs?", a: "No. The University of Florida lists bug bombs as ineffective on them. The bugs are down in the cracks and the fog does not get there." },
      { q: "How do I get ready for a treatment?", a: "Wash the bedding and dry it on high heat, then bag it. Pick up what is on the floor around the bed. We will go over the rest when you book." },
      { q: "I manage a rental. Can you help?", a: "Yes. We work with property managers all over Polk County and give you a report for each unit." },
    ],
    sources: [
      { name: "UF/IFAS: Bed Bugs and Blood Sucking Conenose", url: uf("IG083") },
      { name: "UF/IFAS: Integrated Pest Management in the Home, Bed Bugs", url: uf("IN1464") },
      { name: "UF/IFAS: Bed Bug", url: uf("IN297") },
    ],
  },

  fleas: {
    title: "Flea Exterminator in Polk County, FL",
    description:
      "Fleas in the carpet, the yard, or both? Flea treatment from $199 in Lakeland, Bartow, Winter Haven, and all of Polk County. Call 863-533-1294.",
    photo: { src: catFlea, alt: "Close up of a cat flea in light colored pet fur", caption: "Cat flea. Same flea on dogs and cats, despite the name." },
    scene: { src: dogScratching, alt: "Brown dog scratching its ear on a living room carpet", caption: "The dog is where you notice it. The carpet is where most of them live." },
    stats: [
      { value: "1 per hour", label: "is how fast a female cat flea can lay eggs" },
      { value: "30 to 75 days", label: "for a flea to go from egg to adult to laying its own eggs" },
      { value: "Up to 60%", label: "of the fleas on a pet come off with a flea comb. Sometimes only 10%" },
    ],
    kindsTitle: "Where fleas are hiding",
    kinds: [
      { name: "On the pet", text: "The adults. They bite, they lay eggs, and the eggs roll off wherever your pet goes." },
      { name: "In the carpet", text: "Eggs and larvae work down into carpet, rugs, and couch cushions. The larvae spin a sticky cocoon that picks up dust, so you will not spot it." },
      { name: "In the yard", text: "Under the porch, below shrubs, and in the shady patch where the dog naps. Fleas dry out in full sun, so the open lawn is rarely the trouble." },
    ],
    problemTitle: "Why fleas seem to come back after you treat",
    problem: [
      "Fleas in the cocoon stage are sealed up and very little gets to them. They wait for warmth and movement, then hatch.",
      "So you treat, it gets quiet, and a week or two later you see fleas again. Most of the time those are the last ones hatching out. It does not mean the treatment failed.",
      "Same story if you go on vacation or move into an empty house. They sense somebody walking in and they all come out at once.",
    ],
    treatTitle: "How we treat for fleas",
    treat: [
      "We ask where the pets sleep, where they go outside, and where you are getting bitten.",
      "We help you pick which areas need treatment, so you do not pay for rooms that are fine.",
      "Have your vet treat the pets around the same time. If one side gets skipped, the fleas come right back.",
      "Vacuum before we come and keep it up after. It pulls out eggs and gets the ones in cocoons to hatch.",
    ],
    faqs: [
      { q: "Can I have fleas without any pets?", a: "Yes. Raccoons, possums, and stray cats drop eggs in the yard or under the house. Fleas can also be left over from the last people who lived there." },
      { q: "How long until the fleas are gone?", a: "You should see a big drop quickly, then a few stragglers as the cocoons hatch. If they are still going strong after a few weeks, call us." },
      { q: "Do you treat the yard too?", a: "Yes, when that is where they are coming from. Tell us where your pets spend their time." },
      { q: "When can my pets come back in?", a: "Once everything is dry. Your tech will tell you when. Let us know ahead of time about birds, fish, or reptiles." },
    ],
    sources: [{ name: "UF/IFAS: Cat Flea", url: uf("IN137") }],
  },

  termites: {
    title: "Termite Inspection, Polk County FL",
    description:
      "Free termite inspection in Lakeland, Bartow, Winter Haven, and all of Polk County. Swarmers, mud tubes, or soft wood? Call 863-533-1294.",
    photo: { src: termites, alt: "Pale termite workers and one soldier with an orange head in damaged wood", caption: "Subterranean termite workers with one soldier" },
    scene: { src: mudTubes, alt: "Termite mud tubes running up a concrete block foundation", caption: "Mud tubes are about as wide as a pencil and run from the soil to the wood." },
    stats: [
      { value: "$5 billion", label: "in damage to buildings across the country every year" },
      { value: "21", label: "kinds of termite live in Florida, more than any other state in the lower 48" },
      { value: "Spring", label: "is when most termites swarm in Florida, often after rain" },
      { value: "Millions", label: "of termites can live in one subterranean colony" },
    ],
    kindsTitle: "The termites that eat houses here",
    kinds: [
      { name: "Subterranean termites", text: "They live in the ground and build mud tubes up to the wood. They need moisture. This is the kind our bait stations are made for." },
      { name: "Drywood termites", text: "They live inside the wood itself, with no contact with the soil. Look for little piles of six sided pellets that look like coarse sand or pepper. They need a different plan than bait stations." },
      { name: "Formosan termites", text: "A subterranean termite that came from Asia, with huge colonies. University of Florida researchers expect it to be found in every part of the state before 2050." },
    ],
    problemTitle: "Flying ant or termite?",
    problem: [
      "Both swarm on warm days after rain, and both drop wings all over the windowsill. Catch one and look close. A termite has straight antennae, a thick waist, and four wings that are all the same length. An ant has bent antennae, a pinched waist, and front wings longer than the back ones.",
      "If you find swarmers inside the house, treat it as a real sign. They probably came out of something in the house.",
      "Termites are quiet and slow. People find out when a baseboard gives way or a door starts to stick. Most homeowners policies do not pay for the damage, so check yours.",
    ],
    treatTitle: "What happens at a free inspection",
    treat: [
      "We look for mud tubes, shed wings, pellets, and wood that is soft or sounds hollow.",
      "We show you what we find and tell you which termite it is.",
      "If you need treatment, you get a written quote. If you do not, we tell you that.",
      "With our bait system, stations go in the ground around the house. We come back every year to inspect and refresh them.",
    ],
    faqs: [
      { q: "Is the termite inspection really free?", a: "Yes. It costs nothing and you do not have to book anything after." },
      { q: "I found wings on the windowsill. How fast do I need to act?", a: "Call this week. Termites work slowly, so you have time to do it right, but do not leave it until next year. Put a few of the bugs or wings in a sandwich bag for us." },
      { q: "Do concrete block homes get termites?", a: "Yes. They come through cracks in the slab and gaps around pipes, then eat the trim, the door frames, and the roof wood." },
      { q: "Should I spray the swarmers?", a: "Vacuum them up. Spraying kills the ones flying around and does nothing to the colony." },
    ],
    sources: [
      { name: "UF/IFAS: Termite Prevention and Control", url: uf("IN1277") },
      { name: "UF/IFAS: Florida enters termite swarm season", url: "https://blogs.ifas.ufl.edu/news/2021/03/03/as-florida-enters-termite-swarm-season-uf-ifas-scientists-tell-consumers-what-to-know/" },
      { name: "University of Florida News: Invasive termites are spreading", url: "https://news.ufl.edu/2026/02/termites/" },
    ],
  },

  bats: {
    title: "Bat Removal in Polk County, FL",
    description:
      "Bats in the attic? Florida only allows bat removal part of the year. Free bat consultation in Lakeland, Bartow, and all of Polk County. Call 863-533-1294.",
    photo: { src: batsAttic, alt: "Three small brown bats hanging from a wooden beam in an attic", caption: "Free tailed bats, the kind often found in Florida buildings" },
    scene: { src: batsSoffit, alt: "Small bats flying out of a gap under the roof line of a house at sunset", caption: "Watch the roof line at sunset. You will see where they come out." },
    stats: [
      { value: "13", label: "kinds of bat live in Florida, and all of them are protected" },
      { value: "April 15 to August 15", label: "is maternity season, when bats cannot be shut out without a state permit" },
      { value: "4 nights", label: "is the least amount of time the one way exits have to stay up" },
    ],
    kindsTitle: "Is it bats?",
    kinds: [
      { name: "Bats", text: "Chirping or scratching right around sunset, then quiet. Droppings pile up under one spot on the wall. They look like mouse droppings but crumble into shiny bits." },
      { name: "Rats", text: "Running and gnawing through the night. Droppings are scattered, hard, and do not crumble." },
      { name: "Squirrels", text: "Noise in the daytime, mostly early morning. Look for a chewed hole at the edge of the roof." },
    ],
    problemTitle: "What the law says",
    problem: [
      "Baby bats cannot fly for the first few weeks. If you seal the hole in June, the mothers are stuck outside and the pups die in your attic. That is why Florida does not allow it from the middle of April to the middle of August.",
      "Outside of those months, bats have to be let out, never killed or trapped. One way devices go over the gaps so bats can leave and cannot get back in. It has to be at least 50 degrees overnight or they will not fly.",
      "Bat droppings can carry a fungus that makes people sick when they breathe the dust. Leave the pile alone until somebody can clean it up properly.",
    ],
    treatTitle: "How bat removal works",
    treat: [
      "The consultation is free. We look for where they get in and tell you what can be done and when.",
      "If it is maternity season, we plan the work for after August 15.",
      "When the season is open, one way devices go up so the bats can leave on their own.",
      "Once they are out, the gaps get sealed so they cannot come back.",
    ],
    faqs: [
      { q: "There is a bat in my bedroom. What do I do?", a: "Do not touch it with bare hands. Close the door. If anyone was asleep in the room or might have been bitten, call the health department or your doctor before letting the bat go. Bats can carry rabies, and a bite can be too small to see." },
      { q: "What month should I call about bats?", a: "Now. If it is winter or early spring, we may be able to finish before April 15. If it is summer, we can look at it and get you on the schedule." },
      { q: "Will lights or mothballs get rid of bats?", a: "No. They do not work well, and Florida does not allow driving bats out with lights, noise, or chemicals." },
      { q: "Do bats eat mosquitoes?", a: "Some, but fewer than people think. The state estimates mosquitoes are about 1 percent of what a bat eats. Most of it is beetles, moths, and other night bugs." },
    ],
    sources: [
      { name: "Florida Fish and Wildlife: Bats in Buildings", url: "https://myfwc.com/conservation/you-conserve/wildlife/bats/bats-in-buildings/" },
      { name: "Florida Fish and Wildlife: Questions about Bats", url: "https://myfwc.com/conservation/you-conserve/wildlife/bats/faqs/" },
    ],
  },

  beetles: {
    title: "Beetle Exterminator, Polk County FL",
    description:
      "Tiny beetles in the flour or holes in your sweaters? We find the source and treat it. Pest control from $199 in Polk County. Call 863-533-1294.",
    photo: { src: grainBeetles, alt: "Small brown grain beetles crawling through flour and oats", caption: "Grain beetles are small enough to miss until there are a lot of them." },
    scene: { src: carpetBeetle, alt: "Carpet beetle and its striped larva on a gray wool sweater with holes", caption: "Carpet beetle and larva. The larva does the chewing." },
    stats: [
      { value: "Up to 100", label: "eggs from one female carpet beetle" },
      { value: "9 months to 3 years", label: "is how long the larvae can keep feeding" },
      { value: "4 days", label: "in a freezer at 0°F kills beetles in dry food" },
    ],
    kindsTitle: "Pantry beetle or carpet beetle?",
    kinds: [
      { name: "Grain and flour beetles", text: "Skinny, brown, and about 1/8 inch. They live in flour, cereal, rice, pet food, and bird seed. They can work their way into a package that looks sealed." },
      { name: "Cigarette and drugstore beetles", text: "Round and light brown. They like spices, dried flowers, and dog treats. Check the paprika." },
      { name: "Carpet beetles", text: "Little round beetles, often spotted, that gather on windowsills. The fuzzy larvae eat wool, silk, feathers, and pet hair." },
    ],
    problemTitle: "Where beetles come from",
    problem: [
      "Pantry beetles come home with the groceries. It has nothing to do with how clean your kitchen is. One old bag of flour at the back of the shelf can feed a few generations.",
      "Carpet beetles fly in from flowers or ride in on a bouquet or a secondhand rug. They lay eggs in lint and pet hair, then the larvae head for the closet.",
      "Killing the ones on the windowsill feels good and fixes nothing. You have to find what they are eating.",
    ],
    treatTitle: "How we handle beetles",
    treat: [
      "We work out which beetle it is, since that tells us where to look.",
      "We help you find the source, whether that is a bag of bird seed or a rug in the spare room.",
      "You throw out or freeze what is infested. We treat the cracks, shelves, and edges where the rest are hiding.",
      "We treat the outside if they are coming in from the yard.",
    ],
    faqs: [
      { q: "I ate some of the flour. Will it hurt me?", a: "It happens to a lot of people. Throw out the rest, and call your doctor if you feel sick." },
      { q: "What do I throw away?", a: "Anything open where you see beetles, larvae, or webbing. If you want to save dry goods that look clean, freeze them at 0 degrees for four days and store them in jars." },
      { q: "Do carpet beetles bite?", a: "No. The hairs on the larvae can make some people itch, and people mistake that for bites." },
      { q: "Are the small round beetles on my window ladybugs?", a: "Ladybugs are bigger and shinier. Carpet beetles are closer to the size of a pinhead and have a speckled look." },
    ],
    sources: [
      { name: "UF/IFAS: Carpet Beetles", url: uf("IG089") },
      { name: "UF/IFAS: Pantry and Stored Food Pests", url: uf("IG095") },
    ],
  },

  crickets: {
    title: "Cricket Exterminator, Polk County FL",
    description:
      "Chirping in the garage all night? We treat crickets inside and out. Pest control from $199 in Lakeland, Bartow, and all of Polk County. Call 863-533-1294.",
    photo: { src: houseCricket, alt: "Light brown house cricket on a garage floor near the door", caption: "House cricket. Light brown with dark bands on the head." },
    scene: { src: porchLight, alt: "Insects around a bright porch light at the front door of a Florida home at night", caption: "A bright white bulb by the door is an open invitation." },
    stats: [
      { value: "2 per second", label: "is about how fast a Florida sand field cricket chirps" },
      { value: "3/4 to 1 inch", label: "is the size of a grown house cricket" },
      { value: "25 to 60", label: "eggs in one batch from a mole cricket, the kind that ruins lawns" },
    ],
    kindsTitle: "Which cricket is it?",
    kinds: [
      { name: "Field cricket", text: "Black or dark brown, up to 1 1/4 inches. This is the loud one. It lives in the grass and comes in under the door." },
      { name: "House cricket", text: "Tan with dark bands on the head. It does well indoors and will hang around the laundry room or behind the water heater." },
      { name: "Mole cricket", text: "Brown and velvety, with front legs built for digging. It stays in the ground and eats grass roots. If the lawn feels spongy, look for these." },
    ],
    problemTitle: "What crickets do inside",
    problem: [
      "Mostly they keep you awake. Only the males chirp, and they go quiet when you get close, which makes them hard to find.",
      "They will also chew fabric. They go for clothes with sweat or food on them, so the hamper is a good place to check.",
      "Light is what brings them to the house. They gather under a bright porch bulb and then walk in through any gap at the bottom of the door.",
    ],
    treatTitle: "How we treat for crickets",
    treat: [
      "We treat around the foundation, doors, and garage, where crickets get in.",
      "We treat inside where they are hiding.",
      "We point out the gaps and lights that keep bringing them back.",
    ],
    faqs: [
      { q: "How do I find a cricket that keeps going quiet?", a: "Turn off the lights and wait. When it starts up again, take a few steps and stop. Check behind the washer, the fridge, and the water heater first." },
      { q: "Will changing the light bulb help?", a: "Yes. Yellow bulbs pull in far fewer crickets and other bugs than white ones." },
      { q: "Do crickets bite?", a: "They almost never do, and they are not dangerous." },
      { q: "Are crickets covered by regular pest control?", a: "Yes. Our quarterly service covers the everyday bugs that come in from the yard, and crickets are one of them." },
    ],
    sources: [
      { name: "UF/IFAS: Crickets", url: uf("IG146") },
      { name: "UF/IFAS: Sand Field Cricket", url: uf("IN223") },
      { name: "UF/IFAS: Mole Cricket Guide for Florida", url: uf("IN1021") },
    ],
  },

  earwigs: {
    title: "Earwig Control in Polk County, FL",
    description:
      "Pincher bugs in the bathroom after it rains? We treat earwigs and find the damp spot they come from. Pest control from $199. Call 863-533-1294.",
    photo: { src: earwig, alt: "Dark brown earwig with curved pincers on damp mulch", caption: "Ringlegged earwig, the most common one in Florida" },
    scene: { src: wetMulch, alt: "Wet mulch piled against the wall of a house under an outdoor faucet", caption: "Wet mulch against the wall is where earwigs want to be." },
    stats: [
      { value: "40 to 50", label: "eggs in a typical batch from a ringlegged earwig" },
      { value: "Up to 7", label: "batches of eggs from one female" },
      { value: "100 to 300", label: "eggs in all over her life" },
    ],
    kindsTitle: "Earwigs in Florida",
    kinds: [
      { name: "Ringlegged earwig", text: "Dark brown with no wings and dark rings on pale legs. The most common earwig in the state." },
      { name: "Striped earwig", text: "Bigger, with light tan stripes. Lives in burrows in sandy soil and hunts other insects at night. It lets off a bad smell when it is crushed." },
    ],
    problemTitle: "Should you worry about earwigs?",
    problem: [
      "Not much. They do not crawl into ears, they are not poisonous, and the worst you will get is a pinch if you pick one up.",
      "What they tell you is that something is wet. A few in the bathroom after a storm is normal. If you find them every day, look for a leaking hose bib, a clogged AC drain, or mulch piled against the wall.",
      "They come out at night and spend the day under pots, boards, and doormats. In the garden they will chew seedlings, but they eat other bugs too.",
    ],
    treatTitle: "How we treat for earwigs",
    treat: [
      "We walk the outside of the house and look for the damp spots.",
      "We treat along the foundation, the flower beds next to it, and the doors.",
      "We treat inside where you have been finding them.",
      "We tell you what to dry out or move so they stop coming.",
    ],
    faqs: [
      { q: "Do earwigs really crawl in your ears?", a: "No. That is an old superstition, and it is where the name comes from." },
      { q: "Why are they in my bathroom?", a: "It is the dampest room in the house. They come in around pipes or under a door, then look for water." },
      { q: "Can earwigs hurt my dog or cat?", a: "No. A pet might get a small pinch on the nose. That is about it." },
      { q: "Will they go away when it dries out?", a: "Often they do. If you have fixed the wet spots and still see them every week, give us a call." },
    ],
    sources: [
      { name: "UF/IFAS: Ringlegged Earwig", url: uf("IN245") },
      { name: "UF/IFAS: Millipedes, Earwigs, and Others", url: uf("IG093") },
    ],
  },

  gophers: {
    title: "Gopher Control in Polk County, FL",
    description:
      "Sand mounds all over the lawn? Gopher control for a full year is $450, paid once. Serving Lake Wales, Babson Park, and all of Polk County. Call 863-533-1294.",
    photo: { src: pocketGopher, alt: "Brown pocket gopher coming out of a sandy burrow in a lawn", caption: "Pocket gopher. You will see the mounds long before you see one of these." },
    scene: { src: gopherMounds, alt: "Row of fresh sand mounds across a green Florida lawn", caption: "Fresh mounds in a line follow the tunnel underneath." },
    stats: [
      { value: "6 to 12", label: "mounds or more from a single burrow" },
      { value: "Hundreds of feet", label: "is how far one burrow can run" },
      { value: "2 feet", label: "is about as deep as the tunnels usually go" },
    ],
    kindsTitle: "Gopher, mole, or tortoise?",
    kinds: [
      { name: "Pocket gopher", text: "Piles of loose sand about a foot wide, with no open hole. It eats roots. Around here people also call it a sandy mounder or a salamander." },
      { name: "Mole", text: "Raised ridges that squish when you step on them, and few mounds. It eats grubs and worms and leaves the roots alone." },
      { name: "Gopher tortoise", text: "One wide open hole shaped like a half moon, with a sand apron in front. The tortoise and its burrow are protected by state law. Leave it alone." },
    ],
    problemTitle: "What a gopher does to a yard",
    problem: [
      "It eats roots from underneath, so plants wilt or tip over for no reason you can see. It will also chew through irrigation line and drip tubing.",
      "Gophers live alone except when they are raising young. Ten mounds may well be the work of one animal.",
      "The Ridge is ideal for them. From Lake Wales down through Babson Park the soil is deep sand that is easy to dig and drains fast. That is also why running a hose down the hole does nothing.",
    ],
    treatTitle: "How we handle gophers",
    treat: [
      "We make sure it is a gopher. If it is a tortoise burrow, we leave it alone and tell you so.",
      "We find the active tunnels by looking for the freshest mounds.",
      "We treat the active areas on your property.",
      "The price covers a full year. If new mounds show up, call us.",
    ],
    faqs: [
      { q: "Do those vibrating stakes work on gophers?", a: "They have not been shown to. The University of Florida says the same about repellents and flooding the tunnels." },
      { q: "When are gophers most active?", a: "They push up the most dirt in the cooler months, mainly spring and fall. They slow down in summer but they do not leave." },
      { q: "Should I knock the mounds down?", a: "Yes, rake them flat. Then any new mound tells you where the gopher is working now." },
      { q: "How do I protect new trees?", a: "Plant them in wire baskets. You can also bury hardware cloth at least 2 feet deep around a garden bed." },
    ],
    sources: [
      { name: "UF/IFAS Levy County: Sandy Mounders", url: "https://blogs.ifas.ufl.edu/levyco/2022/01/07/sandy-mounds-soil-2/" },
      { name: "University of Michigan Animal Diversity Web: Southeastern Pocket Gopher", url: "https://animaldiversity.org/accounts/Geomys_pinetis/" },
    ],
  },

  "specialty-bugs": {
    title: "Bee and Wasp Control, Polk County FL",
    description:
      "Bees, yellow jackets, silverfish, millipedes, and bugs you cannot name. Bee treatment $299, yellow jackets $399. All of Polk County. Call 863-533-1294.",
    photo: { src: yellowjacket, alt: "Yellow jacket at the entrance of an underground nest in sandy soil", caption: "Yellow jacket at a ground nest. If you see them going in and out of a hole, back away." },
    scene: { src: silverfish, alt: "Silverfish on the edge of an old book", caption: "Silverfish eat paper, glue, and starch." },
    stats: [
      { value: "2,000+", label: "yellow jackets can live in one underground nest" },
      { value: "4 years", label: "is how long a silverfish can live if it stays damp" },
      { value: "1 year", label: "is how long a silverfish can go without eating" },
    ],
    kindsTitle: "The odd ones we get asked about",
    kinds: [
      { name: "Yellow jackets", text: "Smooth, bright yellow and black. They nest in the ground, in walls, and in palm fronds. Each one can sting more than once, and they call for help when they do." },
      { name: "Honey bees", text: "Fuzzy and golden brown. A swarm hanging on a branch often moves on in a day or two. Bees going in and out of a wall or a roof have moved in." },
      { name: "Silverfish", text: "Flat, silver, and quick. They like humid closets, bathrooms, and boxes of old papers." },
      { name: "Millipedes", text: "They walk in by the dozens after heavy rain, when the ground gets too wet. Harmless, and they dry up and die inside within a day or two." },
    ],
    problemTitle: "Which ones can wait and which ones cannot",
    problem: [
      "Stinging insects near a door, a walkway, or where kids play should not wait. Yellow jackets feel a lawn mower through the ground and come out to meet it.",
      "Do not plug the hole of a nest in a wall. They will look for another way out, and that can be into the living room.",
      "Silverfish and millipedes are a nuisance. They mean it is damp somewhere, so a dehumidifier and a fixed leak do half the work.",
    ],
    treatTitle: "How it works when we do not know the bug yet",
    treat: [
      "Text us a photo. Get as close as you safely can, and put a coin next to it if it is dead.",
      "We tell you what it is and whether it needs treatment at all.",
      "For bees and yellow jackets, we look at where the nest is and how we can reach it, then confirm the price before we start.",
      "Keep kids and pets away from a nest until we have been there.",
    ],
    faqs: [
      { q: "How do I tell bees from yellow jackets?", a: "Bees are fuzzy and tan or brown. Yellow jackets are shiny, with hard bright yellow bands. If they are after your soda or your burger, they are yellow jackets." },
      { q: "I ran over a nest and got stung. What now?", a: "Walk away fast and get indoors. Leave the mower where it is. If anyone has trouble breathing, swelling in the face, or a lot of stings, call 911." },
      { q: "What is eating holes in my books and photos?", a: "Probably silverfish. Move the boxes off the floor, put the papers in plastic bins, and dry out the room." },
      { q: "Can I send a picture from my phone?", a: "Yes. Tap the text button on this page and attach the photo." },
    ],
    sources: [
      { name: "UF/IFAS Leon County: Watch Out for Stinging Insects", url: "https://blogs.ifas.ufl.edu/leonco/2026/09/18/watch-out-for-stinging-insects/" },
      { name: "UF/IFAS: Silverfish", url: uf("IN1211") },
      { name: "UF/IFAS: Millipedes, Earwigs, and Others", url: uf("IG093") },
    ],
  },
};

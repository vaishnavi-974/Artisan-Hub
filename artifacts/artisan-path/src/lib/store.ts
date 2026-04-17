
export type Skill = "Painting" | "Jewelry" | "Handloom" | "Pottery" | "Crafts";
export type Language =
  | "English"
  | "Hindi"
  | "Telugu"
  | "Tamil"
  | "Kannada"
  | "Marathi"
  | "Bengali"
  | "Urdu";

export interface ArtisanProfile {
  name: string;
  skill: Skill;
  location: string;
  availableForTeaching: boolean;
}

export interface AIAnalysis {
  descriptionOriginal: string;
  stepsOriginal: string[];
  improvementsOriginal: string[];
  suggestedPrice: number;
  demand: "Low" | "Medium" | "High";
}

export interface Product {
  id: string;
  title: string;
  imageBase64: string | null;
  price: number;
  category: Skill;
  aiAnalysis: AIAnalysis | null;
}

export interface AppState {
  mode: "user" | "artisan";
  language: Language;
  artisanProfile: ArtisanProfile;
  products: Product[];
}

const defaultProfile: ArtisanProfile = {
  name: "",
  skill: "Painting",
  location: "",
  availableForTeaching: false,
};

const PREDEFINED_PRODUCTS: Product[] = [
  {
    id: "pre-1",
    title: "Warli Painting",
    imageBase64: null,
    price: 3500,
    category: "Painting",
    aiAnalysis: {
      descriptionOriginal: "A captivating Warli tribal painting from Maharashtra featuring traditional geometric patterns depicting daily village life, harvests, and nature. Handcrafted on canvas using natural white pigments on a terracotta base, this ancient art form dates back over 2,500 years.",
      stepsOriginal: ["Prepare terracotta-colored canvas background with natural pigments", "Sketch basic geometric shapes: circles for heads, triangles for bodies", "Draw the central motif — the Chauk (ceremonial square)", "Add scenes of village life: farming, dancing, hunting", "Fill in patterns using dots and lines with white natural paint", "Apply a protective natural varnish for longevity"],
      improvementsOriginal: ["Create a series with seasonal themes for better collector appeal", "Add a story card explaining the tribal significance of each motif", "Consider framing in rustic bamboo frames", "Offer custom Warli portraits for premium pricing"],
      suggestedPrice: 4200,
      demand: "High",
    },
  },
  {
    id: "pre-2",
    title: "Madhubani Painting",
    imageBase64: null,
    price: 4500,
    category: "Painting",
    aiAnalysis: {
      descriptionOriginal: "An exquisite Madhubani painting from Bihar depicting mythological narratives of Lord Krishna and Radha surrounded by lotus flowers and peacocks. Made using natural dyes derived from turmeric, indigo, and flowers on handmade paper with fine bamboo brushes.",
      stepsOriginal: ["Prepare natural dyes from flowers, turmeric and indigo", "Sketch the main divine figures with bold black outlines", "Draw surrounding flora — lotus, peacock, fish (symbols of good luck)", "Fill colors systematically from lightest to darkest hues", "Add intricate pattern fills inside each figure", "Outline everything again with black for sharp contrast"],
      improvementsOriginal: ["Experiment with larger canvas sizes for premium pricing", "Create a series on festivals like Holi and Diwali", "Add QR codes linking to a video of the creation process", "Package with silk wrapping for gifting market"],
      suggestedPrice: 5800,
      demand: "High",
    },
  },
  {
    id: "pre-3",
    title: "Kundan Necklace",
    imageBase64: null,
    price: 8500,
    category: "Jewelry",
    aiAnalysis: {
      descriptionOriginal: "A magnificent Kundan necklace crafted in the royal Jaipur tradition, featuring 24k gold-plated settings with hand-cut glass stones and Meenakari enamel work on the reverse. Each stone is individually set using lac adhesive, a technique unchanged for centuries.",
      stepsOriginal: ["Design the pattern and create a wax mold for structure", "Prepare the gold-plated base framework (ghaat)", "Set each glass/gemstone using lac adhesive precisely", "Create Meenakari enamel patterns on the reverse side", "Polish and quality-check every stone setting", "Add finishing touches with gold wire detailing"],
      improvementsOriginal: ["Create matching earrings and maang tikka set for higher value", "Add a certificate of authenticity with each piece", "Offer customization service — name or initials in Meenakari", "Use natural precious stones for luxury tier pricing"],
      suggestedPrice: 11000,
      demand: "High",
    },
  },
  {
    id: "pre-4",
    title: "Silver Earrings",
    imageBase64: null,
    price: 1800,
    category: "Jewelry",
    aiAnalysis: {
      descriptionOriginal: "Handcrafted pure silver earrings inspired by traditional tribal jewelry from Rajasthan, featuring intricate filigree work and tiny dangling bells. Made using the age-old technique of twisting silver wire into delicate lacy patterns.",
      stepsOriginal: ["Draw and melt pure silver into fine wire using a drawplate", "Shape the wire into the base design using pliers", "Create filigree patterns by twisting and coiling thin wire", "Solder all components together carefully", "Add hook findings and small bell charms", "Polish to a bright mirror finish"],
      improvementsOriginal: ["Create a matched set with necklace and bangles", "Offer gold-plating option for premium customers", "Add oxidized finish variant for a vintage look", "Package in a branded box with care instructions"],
      suggestedPrice: 2400,
      demand: "Medium",
    },
  },
  {
    id: "pre-5",
    title: "Banarasi Saree",
    imageBase64: null,
    price: 12000,
    category: "Handloom",
    aiAnalysis: {
      descriptionOriginal: "A luxurious pure silk Banarasi saree from Varanasi woven with real zari (gold thread) in the traditional brocade technique. Features intricate floral and geometric patterns inspired by Mughal art, taking a master weaver over 2 weeks to complete.",
      stepsOriginal: ["Prepare and dye pure silk threads with vibrant natural colors", "Set up the Jacquard loom with punch card pattern", "Wind the gold zari weft thread carefully", "Begin weaving with alternating silk and zari threads", "Create the pallav (end piece) with the most intricate patterns", "Finish with hand-rolled borders and final quality inspection"],
      improvementsOriginal: ["Create a digital lookbook showcasing draping styles", "Offer blouse stitching service as an add-on", "Develop contemporary designs alongside traditional motifs", "Add a silk purity certificate for buyer confidence"],
      suggestedPrice: 16000,
      demand: "High",
    },
  },
  {
    id: "pre-6",
    title: "Cotton Dupatta",
    imageBase64: null,
    price: 1200,
    category: "Handloom",
    aiAnalysis: {
      descriptionOriginal: "A breezy handwoven cotton dupatta from Gujarat featuring block-printed floral patterns using natural indigo and madder dyes. Made on a traditional pit loom, this lightweight summer piece takes 3 days to weave and print by hand.",
      stepsOriginal: ["Prepare and wash cotton yarn to remove starch", "Set up the pit loom with the warp threads", "Weave the base fabric in plain or twill weave", "Prepare natural dye baths from indigo and madder root", "Carve wooden block stamps with floral motifs", "Apply block prints systematically on the woven fabric"],
      improvementsOriginal: ["Create coordinating sets with kurta fabric", "Add tassels and mirror embroidery for premium variant", "Develop summer and winter weight versions", "Sell in sets of three for gifting market"],
      suggestedPrice: 1800,
      demand: "Medium",
    },
  },
  {
    id: "pre-7",
    title: "Clay Pots Set",
    imageBase64: null,
    price: 950,
    category: "Pottery",
    aiAnalysis: {
      descriptionOriginal: "A handthrown set of terracotta water pots from Rajasthan, renowned for naturally cooling drinking water through the clay's porous walls. Made from red local clay rich in minerals, these pots are fired in a traditional wood-burning kiln.",
      stepsOriginal: ["Collect and wedge local red clay to remove air bubbles", "Center clay on the kick wheel and open the form", "Pull up the walls evenly to create the pot shape", "Refine the neck and rim with wet fingers", "Allow to dry slowly in shade for 3-4 days", "Fire in wood-burning kiln at 900°C for 8 hours"],
      improvementsOriginal: ["Add decorative slip painting for premium pricing", "Create gift sets with matching cups and saucers", "Offer personalized engraving service", "Develop indoor plant pots line for urban market"],
      suggestedPrice: 1400,
      demand: "Medium",
    },
  },
  {
    id: "pre-8",
    title: "Terracotta Vase",
    imageBase64: null,
    price: 1500,
    category: "Pottery",
    aiAnalysis: {
      descriptionOriginal: "A tall decorative terracotta vase from Khurja, Uttar Pradesh, hand-painted with cobalt blue floral motifs in the Indo-Portuguese style. Features a high-gloss glaze finish achieved through a double-firing process at high temperatures.",
      stepsOriginal: ["Throw the tall vase form on the potter's wheel", "Let it dry to leather-hard stage before trimming", "Apply white slip base coat evenly", "Paint cobalt blue floral designs with fine brush", "Bisque fire at 900°C to harden the clay body", "Apply clear gloss glaze and final fire at 1200°C"],
      improvementsOriginal: ["Create a matching planter and bowl collection", "Develop modern geometric designs alongside traditional florals", "Add food-safe glazed interior for flower vases", "Create limited edition signed artist collections"],
      suggestedPrice: 2200,
      demand: "High",
    },
  },
  {
    id: "pre-9",
    title: "Bamboo Basket",
    imageBase64: null,
    price: 650,
    category: "Crafts",
    aiAnalysis: {
      descriptionOriginal: "A beautifully woven bamboo basket from Assam, handcrafted using the traditional coiling technique with natural bamboo strips. Features a tight weave pattern that makes it both decorative and functional for storage, using locally harvested sustainable bamboo.",
      stepsOriginal: ["Harvest mature bamboo culms and split into thin strips", "Boil and sun-dry the strips to prevent mold", "Begin coiling the base with thick strips for stability", "Weave the sides using over-under pattern", "Shape and taper the opening as desired", "Apply natural lacquer for protection and shine"],
      improvementsOriginal: ["Add fabric lining for a premium gift basket variant", "Create a matching set — small, medium, large for storage", "Develop decorative versions with colored jute threading", "Market as eco-friendly sustainable home decor"],
      suggestedPrice: 950,
      demand: "Medium",
    },
  },
  {
    id: "pre-10",
    title: "Wooden Decor Piece",
    imageBase64: null,
    price: 2200,
    category: "Crafts",
    aiAnalysis: {
      descriptionOriginal: "An intricately carved wooden decorative piece from Saharanpur, UP, featuring traditional Mughal floral motifs hand-carved in sheesham (rosewood). Each piece takes 3-4 days of skilled carving work and is finished with natural beeswax for a warm lustre.",
      stepsOriginal: ["Select and season seasoned sheesham wood blocks", "Sketch the design directly onto the wood surface", "Use chisels and gouges to carve the main forms", "Refine details using fine carving tools and files", "Sand progressively from coarse to fine grit", "Apply natural beeswax polish and buff to finish"],
      improvementsOriginal: ["Create matching furniture hardware for interior design market", "Develop a miniature collection for corporate gifting", "Add LED lighting integration for premium wall panels", "Offer custom monogram carving for personalized gifts"],
      suggestedPrice: 3200,
      demand: "High",
    },
  },
];

const getInitialState = (): AppState => {
  try {
    const saved = localStorage.getItem("artisanPathState_v2");
    if (saved) {
      return JSON.parse(saved) as AppState;
    }
  } catch {
    // ignore
  }
  return {
    mode: "user",
    language: "English",
    artisanProfile: defaultProfile,
    products: PREDEFINED_PRODUCTS,
  };
};

let state: AppState = getInitialState();
const listeners: Array<() => void> = [];

export function getState(): AppState {
  return state;
}

export function setState(partial: Partial<AppState>) {
  state = { ...state, ...partial };
  try {
    localStorage.setItem("artisanPathState_v2", JSON.stringify(state));
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void) {
  listeners.push(listener);
  return () => {
    const idx = listeners.indexOf(listener);
    if (idx > -1) listeners.splice(idx, 1);
  };
}

export function addProduct(product: Product) {
  setState({ products: [...state.products, product] });
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

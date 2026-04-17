
import type { Skill, AIAnalysis } from "./store";

const descriptions: Record<Skill, string[]> = {
  Painting: [
    "A breathtaking hand-painted canvas that captures the vivid colors and rich cultural heritage of India. Each brushstroke tells a story of tradition and artistic mastery, using natural pigments sourced from local minerals and flora.",
    "An exquisite watercolor artwork depicting the serene landscapes of rural India. The delicate washes of color create an ethereal atmosphere that transports viewers to a timeless world of beauty and tranquility.",
  ],
  Jewelry: [
    "An intricately handcrafted piece of jewelry inspired by ancient Indian temple architecture. Made with sterling silver and adorned with semi-precious stones, each element is meticulously shaped by skilled artisan hands.",
    "A stunning necklace combining traditional Meenakari enamel work with contemporary design sensibilities. The vibrant peacock motifs celebrate India's rich wildlife heritage and centuries-old jewelry-making traditions.",
  ],
  Handloom: [
    "A luxurious handwoven textile created on a traditional pit loom using pure silk threads. The intricate geometric patterns are inspired by ancient temple friezes and reflect generations of weaving expertise.",
    "A beautiful hand-spun and handwoven fabric that embodies the essence of slow fashion. Using natural cotton and plant-based dyes, this piece celebrates sustainable craftsmanship and the timeless appeal of artisan textiles.",
  ],
  Pottery: [
    "A masterfully wheel-thrown ceramic vessel glazed with earth tones that reflect the landscape of its origin. The subtle textures and organic form make each piece a unique expression of the potter's connection to clay.",
    "A collection of hand-built terracotta pots featuring traditional decorative motifs from the region. The natural red clay body and intricate incised patterns showcase the authentic essence of Indian pottery traditions.",
  ],
  Crafts: [
    "A magnificent piece of handcraft that showcases traditional Indian folk art techniques passed down through generations. Every element is crafted with precision and love, making it both a functional object and a work of art.",
    "An extraordinary handmade creation that blends ancient crafting techniques with modern aesthetic sensibilities. The use of sustainable natural materials and traditional tools reflects a deep respect for both craft and environment.",
  ],
};

const steps: Record<Skill, string[][]> = {
  Painting: [
    [
      "Prepare the canvas surface with gesso primer",
      "Sketch the composition with light pencil marks",
      "Apply base colors using broad brush strokes",
      "Build up layers for depth and texture",
      "Add fine details and highlights",
      "Apply protective varnish coating",
    ],
  ],
  Jewelry: [
    [
      "Design the piece and create a sketch",
      "Cut and shape metal sheets to form",
      "Solder components together carefully",
      "File and smooth all edges",
      "Set gemstones with precision tools",
      "Polish to a brilliant shine",
    ],
  ],
  Handloom: [
    [
      "Prepare and dye the threads with natural colors",
      "Wind the warp threads on the loom",
      "Thread the heddles and reed carefully",
      "Begin the weaving process row by row",
      "Create patterns by alternating threads",
      "Finish and wash the completed textile",
    ],
  ],
  Pottery: [
    [
      "Wedge and prepare the clay body",
      "Center clay on the spinning wheel",
      "Open and shape the form",
      "Refine the walls and form",
      "Allow to dry to leather-hard stage",
      "Bisque fire, then glaze and final fire",
    ],
  ],
  Crafts: [
    [
      "Gather and prepare all natural materials",
      "Create the structural framework",
      "Begin applying decorative elements",
      "Add intricate details layer by layer",
      "Apply finishing treatments",
      "Quality check and final touches",
    ],
  ],
};

const improvements: Record<Skill, string[]> = {
  Painting: [
    "Use higher-quality archival pigments for longer color longevity",
    "Add texture medium for more tactile visual interest",
    "Consider framing with traditional Indian wood carvings",
    "Create a series of 3-5 related pieces for better marketability",
  ],
  Jewelry: [
    "Add a certificate of authenticity with each piece",
    "Consider using hypoallergenic metals for sensitive customers",
    "Create matching sets (necklace, earrings, bracelet) for higher value",
    "Use better packaging with story of the creation process",
  ],
  Handloom: [
    "Incorporate contemporary color palettes alongside traditional patterns",
    "Add care instructions with each piece in multiple languages",
    "Explore creating smaller home décor items from offcuts",
    "Document the weaving process for educational marketing content",
  ],
  Pottery: [
    "Experiment with salt or soda glazing for unique surface effects",
    "Create limited edition signed collections for collectors",
    "Add food-safe certification for functional ware",
    "Include the story of the clay's geographic origin",
  ],
  Crafts: [
    "Create a tutorial booklet to accompany each craft item",
    "Use eco-friendly and locally sourced materials exclusively",
    "Consider a subscription box with monthly craft kits",
    "Collaborate with fashion designers for product crossovers",
  ],
};

const priceSuggestions: Record<Skill, [number, number]> = {
  Painting: [2500, 8000],
  Jewelry: [1500, 5000],
  Handloom: [1200, 4500],
  Pottery: [800, 3000],
  Crafts: [600, 2500],
};

const demands: Array<"Low" | "Medium" | "High"> = ["Low", "Medium", "High"];

export function generateAIAnalysis(category: Skill, currentPrice: number): AIAnalysis {
  const descList = descriptions[category];
  const stepsList = steps[category];
  const improvList = improvements[category];
  const [minP, maxP] = priceSuggestions[category];
  const suggested = Math.max(
    currentPrice,
    minP + Math.floor(Math.random() * (maxP - minP))
  );

  return {
    descriptionOriginal: descList[Math.floor(Math.random() * descList.length)],
    stepsOriginal: stepsList[Math.floor(Math.random() * stepsList.length)],
    improvementsOriginal: improvList,
    suggestedPrice: suggested,
    demand: demands[Math.floor(Math.random() * demands.length)],
  };
}

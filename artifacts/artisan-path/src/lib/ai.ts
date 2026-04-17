
import type { Skill, AIAnalysis, Language } from "./store";

const descriptions: Record<Skill, string[]> = {
  Painting: [
    "A breathtaking hand-painted canvas capturing the vivid colors and rich cultural heritage of India. Each brushstroke tells a story of tradition and artistic mastery, using natural pigments sourced from local minerals and flora.",
    "An exquisite watercolor artwork depicting the serene landscapes of rural India. Delicate washes of color create an ethereal atmosphere that transports viewers to a timeless world of beauty and tranquility.",
  ],
  Jewelry: [
    "An intricately handcrafted piece of jewelry inspired by ancient Indian temple architecture. Made with sterling silver and adorned with semi-precious stones, each element is meticulously shaped by skilled artisan hands.",
    "A stunning necklace combining traditional Meenakari enamel work with contemporary design sensibilities. Vibrant peacock motifs celebrate India's rich wildlife heritage and centuries-old jewelry-making traditions.",
  ],
  Handloom: [
    "A luxurious handwoven textile created on a traditional pit loom using pure silk threads. Intricate geometric patterns inspired by ancient temple friezes reflect generations of weaving expertise.",
    "A beautiful hand-spun and handwoven fabric embodying the essence of slow fashion. Using natural cotton and plant-based dyes, this piece celebrates sustainable craftsmanship and timeless artisan textiles.",
  ],
  Pottery: [
    "A masterfully wheel-thrown ceramic vessel glazed with earth tones reflecting the landscape of its origin. Subtle textures and organic form make each piece a unique expression of the potter's connection to clay.",
    "A collection of hand-built terracotta pots featuring traditional decorative motifs. The natural red clay body and intricate incised patterns showcase the authentic essence of Indian pottery traditions.",
  ],
  Crafts: [
    "A magnificent piece of handcraft showcasing traditional Indian folk art techniques passed down through generations. Every element is crafted with precision and love, making it both a functional object and a work of art.",
    "An extraordinary handmade creation blending ancient crafting techniques with modern aesthetic sensibilities. The use of sustainable natural materials reflects a deep respect for both craft and environment.",
  ],
};

const steps: Record<Skill, string[]> = {
  Painting: ["Prepare the canvas surface with gesso primer", "Sketch the composition with light pencil marks", "Apply base colors using broad brush strokes", "Build up layers for depth and texture", "Add fine details and highlights", "Apply protective varnish coating"],
  Jewelry: ["Design the piece and create a sketch", "Cut and shape metal sheets to form", "Solder components together carefully", "File and smooth all edges", "Set gemstones with precision tools", "Polish to a brilliant shine"],
  Handloom: ["Prepare and dye the threads with natural colors", "Wind the warp threads on the loom", "Thread the heddles and reed carefully", "Begin the weaving process row by row", "Create patterns by alternating threads", "Finish and wash the completed textile"],
  Pottery: ["Wedge and prepare the clay body", "Center clay on the spinning wheel", "Open and shape the form", "Refine the walls and form", "Allow to dry to leather-hard stage", "Bisque fire, then glaze and final fire"],
  Crafts: ["Gather and prepare all natural materials", "Create the structural framework", "Begin applying decorative elements", "Add intricate details layer by layer", "Apply finishing treatments", "Quality check and final touches"],
};

const improvements: Record<Skill, string[]> = {
  Painting: ["Use higher-quality archival pigments for longer color longevity", "Add texture medium for more tactile visual interest", "Consider framing with traditional Indian wood carvings", "Create a series of 3-5 related pieces for better marketability"],
  Jewelry: ["Add a certificate of authenticity with each piece", "Consider using hypoallergenic metals for sensitive customers", "Create matching sets (necklace, earrings, bracelet) for higher value", "Use better packaging with story of the creation process"],
  Handloom: ["Incorporate contemporary color palettes alongside traditional patterns", "Add care instructions with each piece in multiple languages", "Explore creating smaller home décor items from offcuts", "Document the weaving process for educational marketing content"],
  Pottery: ["Experiment with salt or soda glazing for unique surface effects", "Create limited edition signed collections for collectors", "Add food-safe certification for functional ware", "Include the story of the clay's geographic origin"],
  Crafts: ["Create a tutorial booklet to accompany each craft item", "Use eco-friendly and locally sourced materials exclusively", "Consider a subscription box with monthly craft kits", "Collaborate with fashion designers for product crossovers"],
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
  const improvList = improvements[category];
  const [minP, maxP] = priceSuggestions[category];
  const suggested = Math.max(currentPrice, minP + Math.floor(Math.random() * (maxP - minP)));

  return {
    descriptionOriginal: descList[Math.floor(Math.random() * descList.length)],
    stepsOriginal: steps[category],
    improvementsOriginal: improvList,
    suggestedPrice: suggested,
    demand: demands[Math.floor(Math.random() * demands.length)],
  };
}

// Translated AI content per language for rendering
const translatedDescriptions: Partial<Record<Language, Partial<Record<Skill, string>>>> = {
  Hindi: {
    Painting: "एक मनमोहक हाथ से चित्रित कैनवास जो भारतीय संस्कृति की जीवंत विरासत को दर्शाता है। प्रत्येक ब्रशस्ट्रोक परंपरा और कलात्मक कौशल की कहानी बताता है।",
    Jewelry: "मंदिर वास्तुकला से प्रेरित एक उत्कृष्ट हस्तनिर्मित आभूषण। चांदी और अर्ध-कीमती पत्थरों से बना, यह कुशल कारीगरों के हाथों से तैयार किया गया है।",
    Handloom: "परंपरागत करघे पर शुद्ध रेशम धागों से बुना गया एक शानदार हस्तनिर्मित वस्त्र। जटिल ज्यामितीय पैटर्न पीढ़ियों की बुनाई विशेषज्ञता को दर्शाते हैं।",
    Pottery: "प्राकृतिक रंगों से सजी एक उत्कृष्ट मिट्टी की कलाकृति। सूक्ष्म बनावट और जैविक रूप प्रत्येक टुकड़े को कुम्हार की कला का अनूठा प्रतीक बनाते हैं।",
    Crafts: "पारंपरिक भारतीय लोक कला तकनीकों का एक शानदार उदाहरण। प्रत्येक तत्व सटीकता और प्रेम के साथ तैयार किया गया है।",
  },
  Telugu: {
    Painting: "భారతీయ సంస్కృతి యొక్క రంగుల వారసత్వాన్ని చిత్రించే ఒక అద్భుతమైన చేత్తో చిత్రించిన కాన్వాస్. ప్రతి బ్రష్‌స్ట్రోక్ సంప్రదాయం మరియు కళాత్మక నైపుణ్యం యొక్క కథను చెప్తుంది.",
    Jewelry: "ప్రాచీన భారతీయ దేవాలయ వాస్తుకళ నుండి ప్రేరణ పొందిన అద్భుతమైన చేతితో చేసిన ఆభరణం. వెండి మరియు రత్నాలతో చేయబడింది.",
    Handloom: "సంప్రదాయ మగ్గంపై స్వచ్ఛమైన పట్టు దారాలతో నేయబడిన విలాసవంతమైన వస్త్రం. జటిలమైన నమూనాలు తరాల నేత నైపుణ్యాన్ని ప్రతిబింబిస్తాయి.",
    Pottery: "మట్టి పాత్రల కళలో నిష్ణాతుల చేతుల్లో తయారైన అద్భుతమైన కుండ. సూక్ష్మమైన ఆకృతి కుమ్మరి కళను ప్రతిబింబిస్తుంది.",
    Crafts: "తరతరాలుగా అందించబడిన సంప్రదాయ భారతీయ జానపద కళా నైపుణ్యాలను ప్రదర్శించే ఒక అద్భుతమైన హస్తకళ.",
  },
  Tamil: {
    Painting: "இந்திய கலாச்சாரத்தின் வண்ண பாரம்பரியத்தை படம் பிடிக்கும் ஒரு அற்புதமான கையால் வரைந்த காகிதம். ஒவ்வொரு붓 வரிசையும் பாரம்பரியம் மற்றும் கலை திறனின் கதையை சொல்கிறது.",
    Jewelry: "பழைய இந்திய கோவில் கட்டிடக்கலையில் இருந்து உத்வேகம் பெற்ற அற்புதமான கைவினைப்பொருள் நகை. வெள்ளி மற்றும் கற்களால் செய்யப்பட்டது.",
    Handloom: "பாரம்பரிய தறியில் தூய பட்டு நூல்களால் நெய்யப்பட்ட ஆடம்பரமான துணி. சிக்கலான வடிவங்கள் தலைமுறைகளின் நெசவு திறனை பிரதிபலிக்கின்றன.",
    Pottery: "மண் பாத்திரக் கலையில் திறமையான கைகளால் உருவாக்கப்பட்ட அழகான பாண்டம். நுண்ணிய அமைப்பு குயவரின் கலையை வெளிப்படுத்துகிறது.",
    Crafts: "தலைமுறைகளாக கடத்தப்பட்ட பாரம்பரிய இந்திய கிராமிய கலை நுட்பங்களை வெளிப்படுத்தும் ஒரு அற்புதமான கைவினை.",
  },
};

const translatedSteps: Partial<Record<Language, Partial<Record<Skill, string[]>>>> = {
  Hindi: {
    Painting: ["गेसो प्राइमर से कैनवास तैयार करें", "हल्के पेंसिल से रचना का स्केच बनाएं", "चौड़े ब्रश से बेस रंग लगाएं", "गहराई के लिए परतें बनाएं", "बारीक विवरण और हाइलाइट जोड़ें", "सुरक्षात्मक वार्निश लगाएं"],
    Jewelry: ["गहने का डिजाइन बनाएं और स्केच करें", "धातु की चादरें काटें और आकार दें", "घटकों को सावधानी से मिलाएं", "सभी किनारों को रेत से चिकना करें", "सटीक उपकरणों से रत्न जड़ें", "चमकदार पॉलिश करें"],
    Handloom: ["प्राकृतिक रंगों से धागे तैयार करें और रंगें", "करघे पर ताने के धागे लपेटें", "हेडल्स और रीड को ध्यान से थ्रेड करें", "पंक्ति दर पंक्ति बुनाई शुरू करें", "धागों को बदलकर पैटर्न बनाएं", "बुनी हुई वस्त्र को धोएं और फिनिश करें"],
    Pottery: ["मिट्टी को पच्चर करें और तैयार करें", "चक्र पर मिट्टी केंद्रित करें", "आकार खोलें और बनाएं", "दीवारों और रूप को परिष्कृत करें", "चमड़े की तरह कड़ा होने तक सुखाएं", "बिस्क फायर करें, फिर ग्लेज़ और फाइनल फायर"],
    Crafts: ["सभी प्राकृतिक सामग्री इकट्ठा और तैयार करें", "संरचनात्मक ढांचा बनाएं", "सजावटी तत्व जोड़ना शुरू करें", "परत दर परत जटिल विवरण जोड़ें", "फिनिशिंग ट्रीटमेंट लागू करें", "गुणवत्ता जांच और अंतिम स्पर्श"],
  },
};

export function getTranslatedDescription(ai: AIAnalysis, category: Skill, lang: Language): string {
  if (lang === "English") return ai.descriptionOriginal;
  const translated = translatedDescriptions[lang]?.[category];
  return translated || ai.descriptionOriginal;
}

export function getTranslatedSteps(ai: AIAnalysis, category: Skill, lang: Language): string[] {
  if (lang === "English") return ai.stepsOriginal;
  const translated = translatedSteps[lang]?.[category];
  return translated || ai.stepsOriginal;
}

export function getTranslatedImprovements(ai: AIAnalysis, _category: Skill, lang: Language): string[] {
  if (lang === "English") return ai.improvementsOriginal;
  // For other languages, improvements stay in English unless translations are provided
  return ai.improvementsOriginal;
}

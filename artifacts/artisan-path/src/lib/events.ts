
import type { Skill } from "./store";

export interface CraftEvent {
  id: string;
  name: string;
  category: Skill;
  location: string;
  date: string;
  availableSpots: number;
  participatingArtisansCount: number;
  description: string;
}

export const CRAFT_EVENTS: CraftEvent[] = [
  { id: "e1", name: "Jaipur Craft Mela 2026", category: "Painting", location: "Jaipur", date: "May 15, 2026", availableSpots: 120, participatingArtisansCount: 45, description: "Annual craft fair showcasing Rajasthani folk art and painting traditions." },
  { id: "e2", name: "Mumbai Art & Craft Exhibition", category: "Crafts", location: "Mumbai", date: "May 22, 2026", availableSpots: 200, participatingArtisansCount: 30, description: "Contemporary crafts blending tradition with modern design sensibilities." },
  { id: "e3", name: "Varanasi Weaver's Festival", category: "Handloom", location: "Varanasi", date: "June 1, 2026", availableSpots: 80, participatingArtisansCount: 60, description: "Celebrating the art of Banarasi silk weaving with live loom demonstrations." },
  { id: "e4", name: "Kolkata Pottery Workshop", category: "Pottery", location: "Kolkata", date: "June 10, 2026", availableSpots: 50, participatingArtisansCount: 15, description: "Hands-on pottery workshop led by master potters from West Bengal." },
  { id: "e5", name: "Delhi Jewelry Showcase", category: "Jewelry", location: "Delhi", date: "June 18, 2026", availableSpots: 150, participatingArtisansCount: 40, description: "Exclusive exhibition of traditional Kundan, Meenakari and silver jewelry." },
  { id: "e6", name: "Bangalore Craft Bazaar", category: "Crafts", location: "Bangalore", date: "June 25, 2026", availableSpots: 300, participatingArtisansCount: 75, description: "South India's largest craft bazaar with artisans from 5 states." },
  { id: "e7", name: "Hyderabad Bidri Workshop", category: "Crafts", location: "Hyderabad", date: "July 3, 2026", availableSpots: 40, participatingArtisansCount: 12, description: "Learn the ancient Bidri metal craft tradition of Hyderabad." },
  { id: "e8", name: "Chennai Silk Weaving Fair", category: "Handloom", location: "Chennai", date: "July 10, 2026", availableSpots: 90, participatingArtisansCount: 35, description: "Showcase of Kanchipuram silk and Chettinad cotton weaving traditions." },
  { id: "e9", name: "Pune Terracotta Festival", category: "Pottery", location: "Pune", date: "July 18, 2026", availableSpots: 70, participatingArtisansCount: 20, description: "Traditional terracotta art and contemporary ceramic showcase." },
  { id: "e10", name: "Lucknow Chikankari Expo", category: "Handloom", location: "Lucknow", date: "July 25, 2026", availableSpots: 180, participatingArtisansCount: 55, description: "Celebrating Lucknow's famous Chikankari hand embroidery tradition." },
  { id: "e11", name: "Ahmedabad Patola Exhibition", category: "Handloom", location: "Ahmedabad", date: "August 5, 2026", availableSpots: 60, participatingArtisansCount: 18, description: "Rare double ikat Patola silk weaving demonstration and sale." },
  { id: "e12", name: "Jodhpur Blue Pottery Fair", category: "Pottery", location: "Jodhpur", date: "August 12, 2026", availableSpots: 100, participatingArtisansCount: 28, description: "Showcasing Jodhpur's signature blue and white glazed pottery tradition." },
  { id: "e13", name: "Kolkata Madhubani Workshop", category: "Painting", location: "Kolkata", date: "August 20, 2026", availableSpots: 45, participatingArtisansCount: 14, description: "Learn Madhubani painting from Bihar's master artists." },
  { id: "e14", name: "Jaipur Jewelry Festival", category: "Jewelry", location: "Jaipur", date: "September 1, 2026", availableSpots: 250, participatingArtisansCount: 80, description: "India's premier jewelry festival featuring gemstones and traditional gold work." },
  { id: "e15", name: "Mumbai Bamboo Craft Expo", category: "Crafts", location: "Mumbai", date: "September 8, 2026", availableSpots: 130, participatingArtisansCount: 22, description: "Sustainable bamboo craft showcase from artisans across Northeast India." },
];

export const ARTISAN_EVENTS = [
  { id: "a1", name: "India Craft Export Fair 2026", location: "Delhi", date: "May 20, 2026", description: "Connect with international buyers and exporters. Great opportunity for artisans.", spots: 50, prize: "₹50,000 best craft award" },
  { id: "a2", name: "E-Commerce for Artisans Seminar", location: "Bangalore", date: "May 28, 2026", description: "Learn to sell your crafts online with Meesho, Craftsvilla, and Amazon Karigar.", spots: 100, prize: "Free website setup" },
  { id: "a3", name: "Master Artisan Recognition Awards", location: "Delhi", date: "June 5, 2026", description: "Annual national awards celebrating excellence in traditional Indian crafts.", spots: 200, prize: "₹1 Lakh + National recognition" },
  { id: "a4", name: "Handcraft Business Bootcamp", location: "Mumbai", date: "June 15, 2026", description: "Learn pricing, branding, photography and marketing for handcrafted products.", spots: 75, prize: "Free branding kit" },
  { id: "a5", name: "GI Tag Application Workshop", location: "Jaipur", date: "June 22, 2026", description: "Get Geographical Indication tag for your craft to protect and promote authenticity.", spots: 40, prize: "Free GI registration assistance" },
  { id: "a6", name: "Craft Design Innovation Camp", location: "Hyderabad", date: "July 5, 2026", description: "Two-day intensive camp to modernize craft designs while preserving tradition.", spots: 60, prize: "Design mentorship from NIFT" },
];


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

const getInitialState = (): AppState => {
  try {
    const saved = localStorage.getItem("artisanPathState");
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
    products: [],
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
    localStorage.setItem("artisanPathState", JSON.stringify(state));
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

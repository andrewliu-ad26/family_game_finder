export type Setting = "indoor" | "outdoor";
export type GameCategory =
  | "active"
  | "quiet"
  | "creative"
  | "educational"
  | "teamwork"
  | "party";
export type Level = "low" | "medium" | "high";
export type EquipmentLevel = "none" | "household" | "special";
export type AccessibilityTag = "seated" | "low-mobility" | "low-noise" | "visual-simple";

export type GameVariation = {
  title: string;
  description: string;
};

export type Game = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  minPlayers: number;
  maxPlayers: number | null;
  minAge: number;
  maxAge: number | null;
  mixedAgeSuitability: Level;
  durationMinutes: { min: number; max: number };
  settings: Setting[];
  categories: GameCategory[];
  playStyle: "cooperative" | "competitive" | "either";
  activityLevel: Level;
  noiseLevel: "quiet" | "moderate" | "loud";
  messLevel: "none" | Level;
  spaceRequired: "small" | "medium" | "large";
  preparationMinutes: number;
  equipment: string[];
  equipmentLevel: EquipmentLevel;
  accessibilityTags: AccessibilityTag[];
  setup: string[];
  instructions: string[];
  rules: string[];
  ending: string;
  safetyNotes: string[];
  variations: GameVariation[];
  searchKeywords: string[];
  editorialStatus: "published";
  reviewedAt: string;
  quality: number;
};

export type SearchCriteria = {
  players: number;
  minAge: number;
  maxAge: number;
  setting: Setting | "either";
  category?: GameCategory;
  maxDuration?: number;
  equipmentLevel?: EquipmentLevel;
  activityLevel?: Level;
  space?: "small" | "medium" | "large";
  playStyle?: "cooperative" | "competitive";
  accessibility?: AccessibilityTag;
};

export type Recommendation = {
  game: Game;
  score: number;
  reasons: string[];
  relaxed: string[];
};

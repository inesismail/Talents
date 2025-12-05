// Skill type
export interface Skill {
  id?: string;
  name: string;
  level: number; // 1-5 scale
}

// Language type
export interface Language {
  id?: string;
  name: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
}

// Project type
export interface Project {
  id?: string;
  title: string;
  description: string;
  link?: string;
  image_url?: string;
}

// Profile type (main)
export interface Profile {
  id: string;
  user_id?: string;
  fullname: string;
  bio?: string;
  avatar_url?: string;
  skills: Skill[];
  passions: string[]; // e.g., ["AI", "Design", "Web"]
  languages: Language[];
  projects: Project[];
  talent_verified: boolean;
  created_at?: string;
  updated_at?: string;
}

// Connection request type
export interface Connection {
  id: string;
  sender_id: string;
  receiver_id: string;
  status: "pending" | "accepted" | "rejected";
  message?: string;
  created_at?: string;
  updated_at?: string;
}

// Auth user type
export interface AuthUser {
  id: string;
  email: string;
  user_metadata?: Record<string, any>;
}

// Search filters type
export interface SearchFilters {
  skills?: string[];
  passions?: string[];
  languages?: string[];
  searchTerm?: string;
  talentVerifiedOnly?: boolean;
}

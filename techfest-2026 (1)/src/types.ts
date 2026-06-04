export interface TechEvent {
  id: string;
  title: string;
  category: "competition" | "workshop" | "exhibition" | "lecture";
  subcategory: string;
  description: string;
  longDescription: string;
  date: string;
  time: string;
  venue: string;
  prizePool?: string;
  image: string;
  registrationOpen: boolean;
  registrationsCount: number;
  timelineStep?: string;
  isLive?: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: "apparel" | "accessory" | "gear";
  sizes?: string[];
  rating: number;
  reviewsCount: number;
  image: string;
  stock: number;
}

export interface CartItem {
  id: string; // unique cart item ID
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  tier: "Title Sponsor" | "Co-Sponsor" | "Technical Partner" | "Media Partner";
  description: string;
  website: string;
}

export interface ContactPerson {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  image: string;
}

export interface EventRegistration {
  eventId: string;
  name: string;
  email: string;
  college: string;
  phone: string;
  registeredAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export interface UserSession {
  username: string;
  email: string;
  role: string;
  level: number;
  joinedAt: string;
}


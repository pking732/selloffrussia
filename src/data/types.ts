export interface Service {
  id: number;
  title: string;
  description: string;
  price: string;
  features: string[];
  icon?: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  category: string;
  image?: string;
  link?: string;
}

export interface Review {
  id: number;
  name: string;
  company?: string;
  text: string;
  rating: number;
  date?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message?: string;
  service?: string;
}

export interface Advantage {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  images?: [string];
  description: string;
  category: string;
}

export interface Furniture {
  id: number;
  name: string;
  image?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  author: string;
  date: string;
  avatar?: string;
}

export interface FAQItem {
  id: number
  question: string
  answer: string
  isOpen: boolean
}

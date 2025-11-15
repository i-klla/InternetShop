export interface Product {
  id: number;
  name: string;
  originalPrice: number;
  discountedPrice: number;
  image?: string;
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

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  materials: string | null;
  story: string | null;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  startingPrice: number;
  imageUrl: string | null;
  createdAt: string;
}
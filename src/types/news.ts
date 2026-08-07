export interface NewsItem {
  id: string;
  title: string;
  summary?: string;
  image: string;
  category: string;
  author?: string;
  publishedAt: string;
  isLive?: boolean;
  readTime?: string;
  slug: string;
  content?: string;
  subCategory?: string;
  link?: string; // RSS haberinin orijinal URL'si
}

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  publishedAt: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  color?: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  image: string;
  photographer?: string;
  slug: string;
}

export interface InfographicItem {
  id: string;
  title: string;
  image: string;
  description?: string;
  slug: string;
}

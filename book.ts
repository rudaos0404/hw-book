// src/models/book.ts

export interface Book {
  id: number;
  title: string;
  author: string;
  description?: string;
  thumbnailUrl?: string;
  category?: string;
  price?: number;
  publishedAt?: string;
}

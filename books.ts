// src/api/books.ts
import { apiClient } from "./client";
import { Book } from "../models/book";

export interface GetBooksParams {
  page?: number;
  size?: number;
}

export interface GetBooksResponse {
  items: Book[];
  totalCount: number;
}

export const booksApi = {
  async getBooks(params?: GetBooksParams): Promise<GetBooksResponse> {
    const { data } = await apiClient.get<GetBooksResponse>("/books", {
      params,
    });
    return data;
  },
};

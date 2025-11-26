// src/pages/BookListPage.tsx
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Title from "../components/common/Title";
import Button from "../components/common/Button";
import BookItem from "../components/books/BookItem";
import { Book } from "../models/book";
import { booksApi } from "../api/books";

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  gap: 8px;
`;

const SearchInput = styled.input`
  flex: 1;
  padding: 8px 10px;
  border-radius: 9999px;
  border: 1px solid #d1d5db;
  font-size: 14px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
`;

const StateText = styled.p`
  text-align: center;
  color: #6b7280;
  margin-top: 40px;
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;
`;

const BookListPage: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [keyword, setKeyword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 간단한 페이지네이션 예시
  const [page, setPage] = useState(1);
  const size = 12;
  const [totalCount, setTotalCount] = useState(0);

  const totalPages = Math.max(1, Math.ceil(totalCount / size));

  const fetchBooks = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const res = await booksApi.getBooks({ page, size });
      setBooks(res.items);
      setTotalCount(res.totalCount);
    } catch (e) {
      setError("도서 목록을 불러오지 못했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [page]);

  const filteredBooks = books.filter((book) => {
    if (!keyword.trim()) return true;
    const lower = keyword.toLowerCase();
    return (
      book.title.toLowerCase().includes(lower) ||
      book.author.toLowerCase().includes(lower)
    );
  });

  return (
    <div>
      <Title size="lg">도서 목록</Title>

      <HeaderRow>
        <SearchInput
          placeholder="도서명 또는 작가명으로 검색"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setKeyword("");
            fetchBooks();
          }}
        >
          새로고침
        </Button>
      </HeaderRow>

      {isLoading && <StateText>도서 목록을 불러오는 중입니다...</StateText>}
      {error && !isLoading && <StateText>{error}</StateText>}
      {!isLoading && !error && filteredBooks.length === 0 && (
        <StateText>조건에 맞는 도서가 없습니다.</StateText>
      )}

      {!isLoading && !error && filteredBooks.length > 0 && (
        <>
          <Grid>
            {filteredBooks.map((book) => (
              <BookItem key={book.id} book={book} />
            ))}
          </Grid>

          <Pagination>
            <Button
              size="sm"
              variant="outline"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              이전
            </Button>
            <span style={{ alignSelf: "center", fontSize: 13 }}>
              {page} / {totalPages}
            </span>
            <Button
              size="sm"
              variant="outline"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              다음
            </Button>
          </Pagination>
        </>
      )}
    </div>
  );
};

export default BookListPage;

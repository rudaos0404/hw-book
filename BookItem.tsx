// src/components/books/BookItem.tsx
import React from "react";
import styled from "styled-components";
import { Book } from "../../models/book";
import Button from "../common/Button";

interface BookItemProps {
  book: Book;
}

const Card = styled.article`
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background-color: #ffffff;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
  overflow: hidden;
`;

const Thumbnail = styled.div<{ $src?: string }>`
  width: 100%;
  padding-top: 140px; /* 5:7 비율 박스 */
  background-color: #e5e7eb;
  background-image: ${({ $src }) => ($src ? `url(${$src})` : "none")};
  background-size: cover;
  background-position: center;
`;

const Content = styled.div`
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Title = styled.h3`
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
`;

const Author = styled.p`
  font-size: 13px;
  color: #6b7280;
`;

const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
`;

const Category = styled.span`
  font-size: 12px;
  color: #9ca3af;
`;

const Price = styled.span`
  font-size: 14px;
  font-weight: 600;
`;

const Actions = styled.div`
  margin-top: 8px;
`;

const BookItem: React.FC<BookItemProps> = ({ book }) => {
  return (
    <Card>
      <Thumbnail $src={book.thumbnailUrl} />
      <Content>
        <Title>{book.title}</Title>
        <Author>{book.author}</Author>

        <Meta>
          <Category>{book.category ?? "기타"}</Category>
          {book.price != null && <Price>{book.price.toLocaleString()}원</Price>}
        </Meta>

        <Actions>
          <Button variant="outline" size="sm" fullWidth>
            자세히 보기
          </Button>
        </Actions>
      </Content>
    </Card>
  );
};

export default BookItem;

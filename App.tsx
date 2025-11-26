// src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import SignupPage from "./pages/SignupPage";
import BookListPage from "./pages/BookListPage";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/books" element={<BookListPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;

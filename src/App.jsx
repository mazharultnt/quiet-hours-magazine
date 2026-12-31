import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Articles from "./pages/Articles.jsx";
import Article from "./pages/Article.jsx";
import Category from "./pages/Category.jsx";
import Author from "./pages/Author.jsx";
import Tag from "./pages/Tag.jsx";
import ReadingList from "./pages/ReadingList.jsx";
import Placeholder from "./pages/Placeholder.jsx";
import NotFound from "./pages/NotFound.jsx";

// সব রুট (পেজের ঠিকানা) এক জায়গায়
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="articles" element={<Articles />} />
        <Route path="article/:slug" element={<Article />} />
        <Route path="category/:id" element={<Category />} />
        <Route path="author/:id" element={<Author />} />
        <Route path="tag/:slug" element={<Tag />} />
        <Route path="reading-list" element={<ReadingList />} />
        <Route path="about" element={<Placeholder title="About" />} />
        <Route path="contact" element={<Placeholder title="Contact" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

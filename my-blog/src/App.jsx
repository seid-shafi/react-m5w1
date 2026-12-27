import { Routes, Route } from "react-router";
import SiteLayout from "./routes/SiteLayout.jsx";
import HomePage from "./routes/HomePage.jsx";
import PostsIndex from "./routes/PostsIndex.jsx";
import PostDetail from "./routes/PostDetail.jsx";
import AboutPage from "./routes/AboutPage.jsx";
import CheckoutPage from "./routes/CheckoutPage.jsx";
import NotFound from "./routes/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="posts" element={<PostsIndex />} />
        <Route path="posts/:slug" element={<PostDetail />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
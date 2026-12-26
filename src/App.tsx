import { Route, Routes } from "react-router-dom";
import { audiences, staticPages } from "./data/content";
import Layout from "./layouts/Layout";
import ArticleDetail from "./pages/ArticleDetail";
import AudiencePage from "./pages/AudiencePage";
import Contact from "./pages/Contact";
import ContentPage from "./pages/ContentPage";
import ExpertDetail from "./pages/ExpertDetail";
import Experts from "./pages/Experts";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import Insights from "./pages/Insights";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import Dashboard from "./pages/admin/Dashboard";
import Blog, { BlogList } from "./pages/admin/Blog";
import BlogPostEditor from "./pages/admin/BlogPostEditor";
import Careers from "./pages/admin/Careers";
import Contacts from "./pages/admin/Contacts";
import AdminLayout from "./layouts/AdminLayout";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {audiences.map((a) => <Route key={a.path} path={a.path} element={<AudiencePage audience={a} />} />)}
        <Route path="insights" element={<Insights />} />
        <Route path="insights/:slug" element={<ArticleDetail />} />
        <Route path="experts" element={<Experts />} />
        <Route path="experts/:slug" element={<ExpertDetail />} />
        <Route path="contact" element={<Contact />} />
        {Object.entries(staticPages).map(([path, page]) => (
          <Route key={path} path={path} element={<ContentPage page={page} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="login" element={<Login />} />
      <Route path="forgot-password" element={<ForgotPassword />} />
      <Route path="register" element={<Register></Register>} />
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="blog" element={<Blog />}>
          <Route index element={<BlogList />} />
          <Route path="new" element={<BlogPostEditor />} />
          <Route path=":slug/edit" element={<BlogPostEditor />} />
        </Route>
        <Route path="careers" element={<Careers />} />
        <Route path="contacts" element={<Contacts />} />
      </Route>
    </Routes>
  );
}

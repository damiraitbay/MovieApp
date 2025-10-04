// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Articles from "./pages/Articles";
import ArticleDetails from "./pages/ArticleDetails";
import './App.css';

export default function App() {
  const [isAuth, setIsAuth] = useState(false);

  return (
    <Router>
      <InnerApp isAuth={isAuth} setIsAuth={setIsAuth} />
    </Router>
  );
}

function InnerApp({ isAuth, setIsAuth }) {
  const location = useLocation();

  return (
    <Layout isAuth={isAuth} setIsAuth={setIsAuth}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isAuth={isAuth}>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute isAuth={isAuth}>
                <Profile />
              </ProtectedRoute>
            }
          />
        <Route path="/articles" element={<Articles />} />
<Route path="/articles/:id" element={<ArticleDetails />} />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}

import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import SiteHeader from "../components/SiteHeader";
import LandingPage from "../pages/LandingPage";
import Login from "../pages/Login";
import Accounts from "../pages/Accounts";
import Categories from "../pages/Categories";
import Transactions from "../pages/Transactions";
import NotFound from "../pages/NotFound";
import { useEffect } from "react";
import Protected from "./Protected";
import Dashboard from "../pages/Dashboard";

function ScrollToHash() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [hash]);
  return null;
}

function Layout() {
  return (
    <>
      <SiteHeader />
      <ScrollToHash />
      <Outlet />
    </>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />

          <Route element={<Protected />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/transactions" element={<Transactions />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

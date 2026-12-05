import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BottomBar from "./components/BottomBar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Offers from "./pages/Offers";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Basket from "./pages/Basket";
import Feedback from "./pages/Feedback";
import { BasketProvider } from "./context/BasketContext";
import { LangProvider } from "./context/LangContext";
import { FeaturesProvider } from "./context/FeaturesContext";

// Admin screens are only for the owner, so customers never download them.
const AdminLogin = lazy(() => import("./admin/AdminLogin"));
const Dashboard = lazy(() => import("./admin/Dashboard"));

function PublicLayout({ children }) { return <><Navbar/>{children}<Footer/><BottomBar/></>; }
export default function App() {
  return <LangProvider><FeaturesProvider><BasketProvider><Suspense fallback={null}><Routes>
    <Route path="/" element={<PublicLayout><Home/></PublicLayout>}/>
    <Route path="/about" element={<PublicLayout><About/></PublicLayout>}/>
    <Route path="/products" element={<PublicLayout><Products/></PublicLayout>}/>
    <Route path="/offers" element={<PublicLayout><Offers/></PublicLayout>}/>
    <Route path="/basket" element={<PublicLayout><Basket/></PublicLayout>}/>
    <Route path="/feedback" element={<PublicLayout><Feedback/></PublicLayout>}/>
    <Route path="/contact" element={<PublicLayout><Contact/></PublicLayout>}/>
    <Route path="/admin/login" element={<AdminLogin/>}/>
    <Route path="/admin" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
    <Route path="*" element={<PublicLayout><NotFound/></PublicLayout>}/>
  </Routes></Suspense></BasketProvider></FeaturesProvider></LangProvider>;
}

import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AuthPage from "../AuthPage/AuthPage";
import NavbarPage from "../Header/NavbarPage";
import AboutSection from "./Home";
import ProductShowcase from "./ShopPage";
import ProductSection from "../Product/Production";
import Footer from "../Footer/FooterPage";

const Main = () => {
  return (
        <Router>
          <div className="main-app">

          <NavbarPage />
          <ProductShowcase />
           <Routes>

 <Route path="/auth" element={<AuthPage />} />
           </Routes>
           <AboutSection />
<ProductSection />
           <Footer />
          </div>
        </Router>
    

);
};

export default Main;
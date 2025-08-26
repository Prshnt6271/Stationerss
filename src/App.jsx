// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Book from './components/Book';
import AppGate from './components/AppGate';
import Home from './pages/Home';
import ContactUs from './pages/ContactUs';
import AboutUs from './pages/AboutUs';
import BrandsPage from './pages/BrandsPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Toys from "./pages/Toys";
import OfficeSupply from "./pages/OfficeSupply";
import SchoolStationary from "./pages/SchoolStationary";
import Decoration from "./pages/Decoration";
import Pencil_Animation from './components/pencil';
import MainLayout from './components/MainLayout';

// Gate component: if first time, go to /pencil, else show Home
function IntroGate() {
  const hasSeenIntro =
    typeof window !== 'undefined' &&
    sessionStorage.getItem('introSeen') === 'true'; 
  return hasSeenIntro ? <Home /> : <Navigate to="/pencil" replace />;
}

export default function App() {
  return (
    <Router>
      <div className="font-sans antialiased text-gray-800 bg-gray-50 min-h-screen flex-col">
        <Routes>
          {/* Routes WITHOUT the header/footer */}
          <Route path="/pencil" element={<Pencil_Animation />} />
          <Route path="/book" element={<Book />} />
         <Route element={<AppGate />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<IntroGate />} />
            <Route path="/ContactUs" element={<ContactUs />} />
            <Route path="/AboutUs" element={<AboutUs />} />
            <Route path="/brands" element={<BrandsPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/toys" element={<Toys />} />
            <Route path="/office-supply" element={<OfficeSupply />} />
            <Route path="/school-stationary" element={<SchoolStationary />} />
            <Route path="/decoration" element={<Decoration />} />
          </Route>
          </Route>
        </Routes>
      </div>
    </Router>
  );
}
import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { BrokerageAssistant } from './components/BrokerageAssistant.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { BlogPage } from './pages/BlogPage.tsx';
import { BoatDetailPage } from './pages/BoatDetailPage.tsx';
import { BuyerConciergePage } from './pages/BuyerConciergePage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { FinancingPage } from './pages/FinancingPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { ListingsPage } from './pages/ListingsPage.tsx';
import { SellerRepresentationPage } from './pages/SellerRepresentationPage.tsx';
import { ValuationPage } from './pages/ValuationPage.tsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#111827]">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/listings" element={<ListingsPage />} />
            <Route path="/listings/:slug" element={<BoatDetailPage />} />
            <Route
              path="/seller-representation"
              element={<SellerRepresentationPage mode="representation" />}
            />
            <Route
              path="/sell-your-boat"
              element={<SellerRepresentationPage mode="sell-your-boat" />}
            />
            <Route path="/buyer-concierge" element={<BuyerConciergePage />} />
            <Route path="/valuation" element={<ValuationPage />} />
            <Route path="/financing" element={<FinancingPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <BrokerageAssistant />
      </div>
    </BrowserRouter>
  );
}

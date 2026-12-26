import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { SiteContentProvider } from './context/SiteContentContext';
import { ScrollToTop } from './components/common/ScrollToTop';
import { BrandPreloader } from './components/common/BrandPreloader';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import CodingStaffing from './pages/CodingStaffing';
import WhoWeServe from './pages/WhoWeServe';
import Consultation from './pages/Consultation';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';
import AdminDashboard from './pages/admin/AdminDashboard';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <SiteContentProvider>
          <BrowserRouter>
            {!preloaderDone && <BrandPreloader onComplete={() => setPreloaderDone(true)} />}
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/medical-coding-staffing" element={<CodingStaffing />} />
              <Route path="/services/:slug" element={<ServiceDetails />} />
              <Route path="/who-we-serve" element={<WhoWeServe />} />
              <Route path="/consultation" element={<Consultation />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </SiteContentProvider>
      </AuthProvider>
    </MotionConfig>
  );
}

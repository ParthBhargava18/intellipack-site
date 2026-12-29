import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFab from './components/WhatsAppFab';
import OrderFormModal from './components/OrderFormModal';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const [modalState, setModalState] = useState({
    isOpen: false,
    requestType: 'order',
    selectedItem: '',
  });

  function openModal({ requestType = 'order', selectedItem = '' } = {}) {
    setModalState({ isOpen: true, requestType, selectedItem });
  }

  function closeModal() {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Header onOpenModal={openModal} />

      <main key={pathname} className="page-transition" style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage onOpenModal={openModal} />} />
          <Route path="/products" element={<ProductsPage onOpenModal={openModal} />} />
          <Route
            path="/products/:slug"
            element={<ProductDetailPage onOpenModal={openModal} />}
          />
          <Route path="/services" element={<ServicesPage onOpenModal={openModal} />} />
          <Route
            path="/services/:slug"
            element={<ServiceDetailPage onOpenModal={openModal} />}
          />
          <Route path="/about-us" element={<AboutPage onOpenModal={openModal} />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="*" element={<HomePage onOpenModal={openModal} />} />
        </Routes>
      </main>

      <Footer />
      <WhatsAppFab />
      <OrderFormModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        requestType={modalState.requestType}
        selectedItem={modalState.selectedItem}
      />
    </div>
  );
}

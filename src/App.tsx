import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';

export const App: React.FC = () => {
  const [wishlistFilterTrigger, setWishlistFilterTrigger] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <ScrollProgressBar />
          <Navbar
            onOpenWishlistFilter={() => setWishlistFilterTrigger((n) => n + 1)}
          />
          <Routes>
            <Route
              path="/"
              element={<HomePage wishlistFilterTrigger={wishlistFilterTrigger} />}
            />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route
              path="*"
              element={<HomePage wishlistFilterTrigger={wishlistFilterTrigger} />}
            />
          </Routes>
          <Toast />
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
};

export default App;

// src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';

// Sayfa Bileşenleri
import HomePage from './pages/HomePage';
import RestaurantsPage from './pages/RestaurantsPage';
import PlacesPage from './pages/PlacesPage'; 
import ShoppingPage from './pages/ShoppingPage';
import HealthPage from './pages/HealthPage';
// 💡 NOT: Sizin isimlendirmenize göre:
import SingleListingPage from './pages/ListingDetailPage'; // <--- ListingDetailPage.jsx'i bu isimle import ediyoruz

import Footer from './components/Footer';
import ChatBot from './components/Chatbot'; 

const App = () => {
    return (
        <LanguageProvider>
            <Router>
                <Navbar />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<HomePage />} /> 
                        
                        {/* Kategori Sayfaları */}
                        <Route path="/restaurants" element={<RestaurantsPage />} />
                        <Route path="/places" element={<PlacesPage />} />
                        <Route path="/shopping" element={<ShoppingPage />} />
                        <Route path="/health" element={<HealthPage />} />
                        
                        {/* 🟢 KRİTİK DÜZELTME: Rota parametresi :id yerine :slug olmalı */}
                        {/* ListingCard'dan gelen URL: /places/dilek-yarimadasi */}
                        {/* useFetchListingDetail'da yakalanan değişkenler: category ve slug */}
                        <Route 
                            path="/:category/:slug" // 🚨 Düzeltme: :id -> :slug
                            element={<SingleListingPage />} 
                        /> 

                    </Routes>
                </main>
                <Footer />

                {/* 💬 ChatBot sabit konumda her sayfada görünsün */}
                <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1000 }}>
                    <ChatBot />
                </div>
            </Router>
        </LanguageProvider>
    );
};

export default App;
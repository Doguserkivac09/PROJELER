// src/pages/HomePage.jsx

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { Utensils, Map, ShoppingBag, HeartPulse } from 'lucide-react';

// YENİ IMPORT'LAR
import FeaturedPlaces from '../components/FeaturedPlaces'; 
import FeaturedRestaurants from '../components/FeaturedRestaurants'; 
import FeaturedShopping from '../components/FeaturedShopping'; // <-- YENİ EKLENDİ
import FeaturedHealth from '../components/FeaturedHealth';     // <-- YENİ EKLENDİ

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2670&auto=format&fit=crop"; // Deniz & sahil temalı

const HomePage = () => {
  const { translate } = useLanguage();

  const categories = [
    { key: 'restaurants', icon: Utensils, path: '/restaurants' },
    { key: 'places', icon: Map, path: '/places' },
    { key: 'shopping', icon: ShoppingBag, path: '/shopping' },
    { key: 'health', icon: HeartPulse, path: '/health' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50">

      {/* 🌅 HERO ALANI */}
      <header
        className="relative h-[65vh] md:h-[75vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${HERO_IMAGE_URL})` }}
      >
        {/* Mavi-beyaz overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 via-sky-700/50 to-transparent"></div>

        {/* Yazılar */}
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
            {translate('home.heroTitle') || "Ege'nin Kalbini Keşfet"}
          </h1>
          <p className="text-xl md:text-2xl font-light mb-8 max-w-2xl mx-auto text-blue-100">
            {translate('home.heroSubtitle') || "Kuşadası’nın eşsiz tat, tarih ve doğa durakları burada!"}
          </p>
          <Link
            to="/restaurants"
            className="inline-block bg-gradient-to-r from-sky-500 to-blue-600 hover:from-blue-600 hover:to-sky-400 text-white font-semibold py-3 px-8 rounded-xl shadow-md transition-transform duration-300 hover:scale-105"
          >
            {translate('home.exploreButton') || "Hemen Keşfet"}
          </Link>
        </div>
      </header>

      {/* 🏝️ KATEGORİLER */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-500">
          {translate('home.categoriesTitle') || "Ana Kategorilerimiz"}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {categories.map((category) => (
            <Link
              key={category.key}
              to={category.path}
              className="relative bg-white/90 backdrop-blur-sm border border-blue-100 rounded-2xl p-8 flex flex-col items-center text-center shadow-xl hover:shadow-[0_0_25px_rgba(56,189,248,0.3)] transition-all hover:scale-[1.05]"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-500 mb-4">
                <category.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {translate(`navbar.${category.key}`)}
              </h3>
              <p className="text-gray-600 text-sm">
                {translate(`home.category.${category.key}Description`) || "Detaylı bilgiler için tıklayın."}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 🗺️ Öne Çıkan Gezilecek Yerler */}
      <FeaturedPlaces /> 

      {/* 🍽️ Yüksek Puanlı Restoranlar */}
      <FeaturedRestaurants /> 

      {/* 🛍️ Öne Çıkan Alışveriş Noktaları */}
      <FeaturedShopping /> {/* <-- YENİ EKLENDİ */}

      {/* 🏥 Yakınındaki Sağlık Hizmetleri */}
      <FeaturedHealth />   {/* <-- YENİ EKLENDİ */}

      {/* 💬 HAKKIMIZDA */}
      <section className="relative py-20 bg-gradient-to-r from-sky-50 via-white to-blue-50 border-t border-blue-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-500 mb-4">
            {translate('home.aboutTitle') || "Kuşadası Rehberi Hakkında"}
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
            {translate('home.aboutText') ||
              "Kuşadası Rehberi, Ege'nin büyüsünü keşfetmen için hazırlandı. En iyi restoranlar, gezilecek yerler, alışveriş noktaları ve sağlık merkezleri tek bir yerde."}
          </p>
        </div>
      </section>

      {/* ⚓ FOOTER */}
      <footer className="bg-gradient-to-r from-sky-700 via-blue-700 to-sky-800 text-white text-center py-6 shadow-[0_-4px_25px_rgba(56,189,248,0.3)]">
        <p className="text-sm opacity-90">© 2025 Kuşadası Rehberi — Tüm Hakları Saklıdır.</p>
      </footer>
    </div>
  );
};

export default HomePage;
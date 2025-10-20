import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { Link } from "react-router-dom";
import { Utensils, Map, ShoppingBag, HeartPulse } from "lucide-react";
import FeaturedPlaces from "../components/FeaturedPlaces";
import FeaturedRestaurants from "../components/FeaturedRestaurants";
import FeaturedShopping from "../components/FeaturedShopping";
import FeaturedHealth from "../components/FeaturedHealth";

// Hero görselini daha canlı ve premium yapalım
const HERO_IMAGE_URL = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2670&auto=format&fit=crop";

const HomePage = () => {
  const { translate, lang } = useLanguage();

  const categories = [
    { key: "restaurants", icon: Utensils, path: "/restaurants" },
    { key: "places", icon: Map, path: "/places" },
    { key: "shopping", icon: ShoppingBag, path: "/shopping" },
    { key: "health", icon: HeartPulse, path: "/health" },
  ];

  // Ana sayfa grid kartları için gradient ve ikon stilleri
  const categoryGradients = [
    "from-teal-400 to-cyan-500",
    "from-blue-400 to-indigo-500",
    "from-emerald-400 to-teal-500",
    "from-pink-400 to-rose-500"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50">
      {/* HERO */}
      <header
        className="relative h-[75vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${HERO_IMAGE_URL})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 via-sky-700/60 to-transparent"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
            {translate("home.heroTitle") || (lang === "tr"
              ? "Kuşadası Maceranı Şimdi Başlat"
              : "Start Your Kuşadası Adventure Now")}
          </h1>
          <p className="text-xl md:text-2xl font-light mb-8 max-w-2xl mx-auto text-blue-100">
            {translate("home.heroSubtitle") ||
              (lang === "tr"
                ? "Yeme, İçme, Gezme ve Daha Fazlası İçin Kapsamlı Rehberiniz."
                : "Your comprehensive guide for dining, sightseeing, shopping, and more.")}
          </p>
          <Link
            to="/restaurants"
            className="inline-block bg-gradient-to-r from-sky-500 to-blue-600 hover:from-blue-600 hover:to-sky-400 text-white font-semibold py-3 px-8 rounded-xl shadow-xl transition-transform duration-300 scale-100 hover:scale-105"
          >
            {translate("home.exploreButton") || (lang === "tr" ? "Hemen Keşfet" : "Explore Now")}
          </Link>
        </div>
      </header>
      {/* KATEGORİLER */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-500">
          {translate("home.categoriesTitle") || (lang === "tr" ? "Ana Kategorilerimiz" : "Our Main Categories")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {categories.map((category, idx) => (
            <Link
              key={category.key}
              to={category.path}
              className={`relative bg-white/90 backdrop-blur-sm border border-blue-100 rounded-2xl p-8 flex flex-col items-center text-center shadow-xl hover:shadow-[0_0_25px_rgba(56,189,248,0.3)] transition hover:scale-105`}
            >
              {/* Gradientli ikon alanı */}
              <div className={`w-16 h-16 flex items-center justify-center rounded-full mb-4 bg-gradient-to-br ${categoryGradients[idx % categoryGradients.length]}`}>
                <category.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {translate(`navbar.${category.key}`)}
              </h3>
              <p className="text-gray-600 text-sm">
                {translate(`home.category.${category.key}Description`) ||
                  (lang === "tr"
                    ? "Detaylı bilgiler için tıklayın."
                    : "Click for more details.")}
              </p>
            </Link>
          ))}
        </div>
      </section>
      {/* Featured Sections */}
      <FeaturedPlaces />
      <FeaturedRestaurants />
      <FeaturedShopping />
      <FeaturedHealth />
      {/* Hakkımızda */}
      <section className="relative py-20 bg-gradient-to-r from-sky-50 via-white to-blue-50 border-t border-blue-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-500 mb-4">
            {translate("home.aboutTitle") || (lang === "tr" ? "Tripora Kimdir?" : "About Tripora")}
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
            {translate("home.aboutText") ||
              (lang === "tr"
                ? "Tripora, tatilinizin her anını planlamanız için yerel uzmanlar tarafından hazırlanmıştır. En iyi deneyimler burada!"
                : "Tripora is prepared by local experts to plan every moment of your vacation. The best experiences are here!")}
          </p>
          {/* Sosyal medya ikonları */}
          <div className="flex gap-5 justify-center mt-8">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-pink-500">
              <i className="fab fa-instagram text-2xl"></i>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-500">
              <i className="fab fa-facebook text-2xl"></i>
            </a>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-gradient-to-r from-sky-700 via-blue-700 to-sky-800 text-white text-center py-6 shadow-[0_-4px_25px_rgba(56,189,248,0.3)]">
        <p className="text-sm opacity-90">© 2025 Tripora — Tüm Hakları Saklıdır.</p>
      </footer>
    </div>
  );
};

export default HomePage;
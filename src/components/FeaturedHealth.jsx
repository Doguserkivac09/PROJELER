import React from "react";
import useFetchListings from "../hooks/useFetchListings";
import ListingCard from "./ListingCard";
import { useLanguage } from "../contexts/LanguageContext";
import { HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedHealth = () => {
  const { translate, lang } = useLanguage();
  const { data: healthList, loading, error } = useFetchListings("health");

  if (loading)
    return <div className="text-center py-4 text-cyan-600">{translate("loading") || "Yükleniyor..."}</div>;
  if (error) return <div className="text-center py-4 text-red-600">Hata: Veriler çekilemedi.</div>;

  const featuredHealth = [...healthList].sort((a, b) => b.rating - a.rating).slice(0, 3);

  if (featuredHealth.length === 0) return null;

  return (
    <section className="py-20 bg-gradient-to-r from-white via-sky-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-500 flex items-center justify-center mb-4">
            <HeartPulse className="w-8 h-8 mr-3 text-sky-600" />
            {translate("home.featuredHealthTitle") || "Yakınındaki Sağlık Hizmetleri"}
          </h2>
          <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto mt-2">
            {translate("home.featuredHealthSubtitle") || "Nöbetçi eczaneler, hastaneler ve klinikler."}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-blue-600 mx-auto mt-4 rounded-full"></div>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredHealth.map((item, index) => (
            <ListingCard key={item.id || index} item={item} smallMode={false} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/health"
            className="inline-flex items-center text-lg font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105
              bg-gradient-to-r from-sky-600 to-blue-700 text-white shadow-xl shadow-sky-300/50 hover:shadow-blue-400/70"
          >
            {translate("home.allHealthButton") || "Tüm Sağlık Hizmetleri"}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedHealth;
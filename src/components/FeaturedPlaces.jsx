import React from "react";
import useFetchListings from "../hooks/useFetchListings";
import ListingCard from "./ListingCard";
import { useLanguage } from "../contexts/LanguageContext";
import { Compass } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedPlaces = () => {
  const { translate, lang } = useLanguage();
  const { data: placesList, loading, error } = useFetchListings("places");

  if (loading)
    return <div className="text-center py-4 text-cyan-600">{translate("loading") || "Yükleniyor..."}</div>;
  if (error) return <div className="text-center py-4 text-red-600">Hata: Veriler çekilemedi.</div>;

  const featuredPlaces = [...placesList].sort((a, b) => b.rating - a.rating).slice(0, 3);

  if (featuredPlaces.length === 0) return null;

  return (
    <section className="py-16 bg-gradient-to-r from-blue-50/60 via-white to-cyan-50 border-t border-b border-blue-100/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 flex items-center justify-center mb-4">
            <Compass className="w-8 h-8 mr-3 text-cyan-600" />
            {translate("home.featuredPlacesTitle") || "Kuşadası'nın Öne Çıkan Noktaları"}
          </h2>
          <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto mt-2">
            {translate("home.featuredPlacesSubtitle") || "Ziyaretçilerin en çok tercih ettiği noktalar."}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-teal-500 mx-auto mt-4 rounded-full"></div>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredPlaces.map((place, index) => (
            <ListingCard key={place.id || index} item={place} smallMode={false} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/places"
            className="inline-flex items-center text-lg font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105
              bg-gradient-to-r from-cyan-600 to-teal-700 text-white shadow-lg shadow-cyan-300/50 hover:shadow-cyan-400/70"
          >
            {translate("home.allPlacesButton") || "Tüm Gezilecek Yerler"}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPlaces;
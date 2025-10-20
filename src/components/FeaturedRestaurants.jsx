import React from "react";
import useFetchListings from "../hooks/useFetchListings";
import ListingCard from "./ListingCard";
import { useLanguage } from "../contexts/LanguageContext";
import { Utensils } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedRestaurants = () => {
  const { translate, lang } = useLanguage();
  const { data: restaurantList, loading, error } = useFetchListings("restaurants");

  if (loading)
    return <div className="text-center py-4 text-cyan-600">{translate("loading") || "Yükleniyor..."}</div>;
  if (error) return <div className="text-center py-4 text-red-600">Hata: Veriler çekilemedi.</div>;

  const featuredRestaurants = [...restaurantList]
    .sort((a, b) => (a.premium && !b.premium ? -1 : !a.premium && b.premium ? 1 : b.rating - a.rating))
    .slice(0, 3);

  if (featuredRestaurants.length === 0) return null;

  return (
    <section className="py-20 bg-gradient-to-r from-white via-sky-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-500 flex items-center justify-center mb-4">
            <Utensils className="w-8 h-8 mr-3 text-sky-600" />
            {translate("home.featuredRestaurantsTitle") || "Öne Çıkan Restoranlar"}
          </h2>
          <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto mt-2">
            {translate("home.featuredRestaurantsSubtitle") || "En popüler ve yüksek puanlı restoranlar."}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-blue-600 mx-auto mt-4 rounded-full"></div>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredRestaurants.map((restaurant, index) => (
            <ListingCard key={restaurant.id || index} item={restaurant} smallMode={false} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/restaurants"
            className="inline-flex items-center text-lg font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105
              bg-gradient-to-r from-sky-600 to-blue-700 text-white shadow-xl shadow-sky-300/50 hover:shadow-blue-400/70"
          >
            {translate("home.allRestaurantsButton") || "Tüm Restoranlar"}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRestaurants;
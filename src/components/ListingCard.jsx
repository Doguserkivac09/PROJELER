import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Star, Phone, Globe, Tag, HeartPulse } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

// Premium Tripora card: daha büyük görsel, gradient badge, eksik görselde özel placeholder, canlı animasyonlar
const handleActionClick = (e, type, value) => {
  e.stopPropagation();
  e.preventDefault();
  if (type === "phone" && value) {
    window.location.href = `tel:${value.replace(/ /g, "")}`;
  } else if (type === "website" && value) {
    window.open(value, "_blank");
  }
};

const ListingCard = ({ item, smallMode = false }) => {
  if (!item || !item.slug || !item.category) {
    console.error("ListingCard: Eksik 'slug' veya 'category' verisi. Detay:", { item, slug: item?.slug, category: item?.category });
    return null;
  }
  const { lang, translate } = useLanguage();
  const slug = item.slug;
  const categoryPath = item.category;
  const listingLink = `/${categoryPath}/${slug}`;
  const getValueByLang = (field) => {
    if (!item || !item[field]) return translate("noInfo") || "Bilgi Yok";
    if (typeof item[field] === "object" && item[field] !== null) {
      return item[field][lang] || item[field]["tr"] || translate("noTranslation") || "Çeviri Eksik";
    }
    return item[field];
  };
  const name = getValueByLang("name");
  const description = getValueByLang("description");
  const categoryDisplay = translate(`categories.${item.category}`) || getValueByLang("category");
  const address = item.address || translate("noAddress") || "Adres Bilgisi Yok";
  const contact = item.contact;
  const website = item.website;

  // Görsel ve placeholder
  const imageUrl = item.imageUrl || "https://placehold.co/600x400/ccc/fff?text=Resim+Yok";
  const cardClasses = smallMode
    ? "bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:scale-[1.02] overflow-hidden border border-gray-100 flex flex-col h-full"
    : "bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition duration-500 transform hover:scale-[1.01] overflow-hidden border-2 border-transparent hover:border-cyan-400";
  const maxDescLength = smallMode ? 100 : 150;
  const truncatedDescription =
    (description || "").length > maxDescLength
      ? (description || "").substring(0, maxDescLength) + "..."
      : description;
  const isHealthCategory = item.category === "health";
  const Icon = isHealthCategory ? HeartPulse : Tag;

  return (
    <Link to={listingLink} className="block h-full group" aria-label={name}>
      <div className={`${cardClasses} h-full`}>
        {/* Görsel alan: büyük, canlı ve gradientli */}
        <div className={`relative ${smallMode ? "h-40" : "h-56"} w-full bg-gray-200 overflow-hidden`}>
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {item.premium && (
            <div className="absolute top-3 right-3 flex items-center gap-1 bg-gradient-to-r from-teal-400 to-cyan-500 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-lg border border-white/30 overflow-hidden group transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <Star className="w-3.5 h-3.5 text-yellow-200 fill-yellow-200 drop-shadow-sm z-10" />
              <span className="tracking-wider z-10 drop-shadow">
                {translate("card.featured") || "ÖNE ÇIKAN"}
              </span>
            </div>
          )}
          {/* Puan badge */}
          <div className="absolute bottom-0 left-0 bg-amber-400/95 text-gray-900 text-sm font-bold px-3 py-1 rounded-tr-xl flex items-center shadow-xl">
            <Star className="w-4 h-4 mr-1 fill-current text-yellow-800" />
            {item.rating ? item.rating.toFixed(1) : "N/A"}
          </div>
        </div>
        {/* Bilgi alanı */}
        <div className={`p-5 flex flex-col ${smallMode ? "flex-grow" : ""}`}>
          <div className="flex justify-between items-start mb-2">
            <h3 className={`font-bold text-blue-950 leading-snug ${smallMode ? "text-lg" : "text-xl"}`}>{name}</h3>
          </div>
          <div className="flex items-center text-sm text-cyan-600 font-bold mb-3">
            <Icon className="w-4 h-4 mr-1 text-cyan-500" />
            {categoryDisplay}
          </div>
          <p className={`text-gray-600 mb-4 ${smallMode ? "text-sm" : "text-base"}`}>{truncatedDescription}</p>
          <div className={`space-y-2 ${smallMode ? "text-xs" : "text-sm"} mt-auto pt-3 border-t border-gray-100`}>
            <div className="flex items-center text-gray-500">
              <MapPin className="w-4 h-4 mr-2 flex-shrink-0 text-red-400" />
              <span>{address}</span>
            </div>
            {contact && (
              <div className="flex items-center text-gray-500 hover:text-cyan-600 cursor-pointer" onClick={(e) => handleActionClick(e, "phone", contact)}>
                <Phone className="w-4 h-4 mr-2 flex-shrink-0 text-green-500" />
                <span>{contact}</span>
              </div>
            )}
            {website && (
              <div className="flex items-center text-gray-500 hover:text-cyan-600 cursor-pointer" onClick={(e) => handleActionClick(e, "website", website)}>
                <Globe className="w-4 h-4 mr-2 flex-shrink-0 text-blue-500" />
                <span>{translate("website") || "Web Sitesi"}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ListingCard;
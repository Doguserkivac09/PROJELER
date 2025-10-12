import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin, Star, Phone, Globe, Tag, HeartPulse, Clock,
  Sparkles, Camera, CalendarDays, Bookmark, ExternalLink
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import useFetchListingDetail from "../hooks/useFetchListingDetail";
import MapComponent from "../components/MapComponent";
import ImageGallery from "../components/ImageGallery";

const CATEGORY_THEMES = {
  restaurants: {
    badge: "bg-cyan-50 text-cyan-700",
    icon: <Star className="w-7 h-7 text-amber-500" />,
    emoji: "🍽️"
  },
  // diğerleri aynı şekilde...
};

const categoryListNames = {
  restaurants: { tr: "Tüm Restoranlar", en: "All Restaurants", link: "/restaurants" },
  places: { tr: "Tüm Gezilecek Yerler", en: "All Places", link: "/places" },
  shopping: { tr: "Tüm Alışveriş Noktaları", en: "All Shopping", link: "/shopping" },
  health: { tr: "Tüm Sağlık Hizmetleri", en: "All Health Services", link: "/health" },
};

const CATEGORY_NAMES = {
  restaurants: { tr: "Restoran", en: "Restaurant" },
  // diğerleri aynı şekilde...
};

const ListingDetailPage = () => {
  const { category, slug } = useParams();
  const { lang, translate } = useLanguage();
  const { data: item, loading, error } = useFetchListingDetail(category, slug);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const getValueByLang = (field) => {
    if (!item || !item[field]) return translate("noInfo") || "Bilgi Yok";
    if (typeof item[field] === "object" && item[field] !== null) {
      return item[field][lang] || item[field]["tr"] || translate("noTranslation") || "Çeviri Eksik";
    }
    return item[field];
  };

  if (loading) return (<div className="flex flex-col items-center justify-center min-h-[60vh]">...</div>);
  if (error) return (<div className="container mx-auto py-20 text-center text-red-600">...</div>);
  if (!item) return (<div className="container mx-auto py-20 text-center text-gray-700">...</div>);

  const theme = CATEGORY_THEMES[category] || CATEGORY_THEMES.restaurants;
  const name = getValueByLang("name");
  const description = getValueByLang("description");
  const address = item.address || translate("noAddress") || "Adres bilgisi yok.";
  const contact = item.contact;
  const website = item.website;
  const entryFee = item.details?.entryFee ? getValueByLang("details.entryFee") : null;
  const tags = item.details?.tags || [];
  const photos = item.photos || [];
  const premium = item.premium;
  const reservationLink = item.reservationLink;
  const mainImage = item.imageUrl || "https://placehold.co/800x600/ccc/fff?text=Resim+Yok";
  const features = item.features || [];
  const hoursTable = item.hoursTable || null;
  const reviewsCount = item.reviewsCount || 0;
  const rating = item.rating ? item.rating.toFixed(1) : "N/A";
  const categoryName = CATEGORY_NAMES[category]?.[lang] || category;

  // TripAdvisor tarzı selam
  const greetings = {
    restaurants: `${theme.emoji} ${translate("greeting.restaurants") || "Afiyet olsun! Kuşadası'nın lezzetlerini keşfetmeye devam et!"}`,
    // diğerleri...
  };

  // Yan görseller için
  const galleryImages = [mainImage, ...photos];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-100">
      {/* Geri Dön */}
      <div className="mb-6 text-sm text-cyan-700 flex items-center gap-2">
        <Link
          to={categoryListNames[category]?.link || "/"}
          className="text-cyan-700 hover:text-cyan-900 font-semibold flex items-center gap-2 px-3 py-1 rounded bg-cyan-50 hover:bg-cyan-100 transition"
        >
          <span className="text-lg">←</span>
          {categoryListNames[category]?.[lang] || "Geri Dön"}
        </Link>
      </div>
      {/* Başlık alanı */}
      <div className="mb-6 flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 flex items-center gap-3">
            {theme.icon}
            {name}
            {premium && (
              <span className="px-3 py-1 bg-gradient-to-r from-teal-500 to-cyan-400 text-white text-xs font-bold rounded-full shadow animate-pulse ml-2">
                {translate("card.featured") || "ÖNE ÇIKAN"}
              </span>
            )}
          </h1>
          <div className="flex items-center text-lg font-bold text-amber-500 bg-amber-50 rounded-full px-3 py-1 shadow">
            <Star className="w-5 h-5 mr-2 fill-current" />
            {rating}
          </div>
          <span className={`inline-flex items-center px-3 py-1 rounded-full font-semibold ml-2 ${theme.badge}`}>
            {categoryName}
          </span>
          <span className="inline-flex items-center px-2 py-1 rounded-full text-gray-600 text-sm ml-2 bg-gray-50">
            {reviewsCount} {translate("reviews") || "Yorum"}
          </span>
        </div>
        <div className="text-md font-semibold mb-2 text-cyan-700">
          {greetings[category] || "Kuşadası'nda yeni bir keşfe hazırsın! 🌞"}
        </div>
      </div>
      {/* Ana görsel ve yan büyük grid */}
      <div className="flex flex-col md:flex-row gap-8 mb-8 items-start justify-center">
        {/* Büyük ana görsel */}
        <img
          src={mainImage}
          alt={name}
          className="rounded-3xl shadow-2xl w-[520px] h-[350px] object-cover border border-cyan-100 cursor-pointer hover:scale-105 transition"
          onClick={() => { setSelectedIndex(0); setGalleryOpen(true); }}
        />
        {/* Yan büyük görseller (photos) */}
        {photos.length > 0 && (
          <div className="flex flex-col gap-5">
            {photos.slice(0, 4).map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Galeri ${i + 1}`}
                className={`w-[170px] h-[110px] object-cover rounded-2xl border border-gray-200 shadow cursor-pointer hover:scale-110 transition`}
                onClick={() => { setSelectedIndex(i + 1); setGalleryOpen(true); }}
              />
            ))}
          </div>
        )}
      </div>
      {/* Galeri lightbox açılır */}
      {galleryOpen && (
        <div className="fixed inset-0 z-50">
          <ImageGallery images={galleryImages} initialIndex={selectedIndex} onClose={() => setGalleryOpen(false)} />
        </div>
      )}
      {/* PREMIUM GALERİ */}
      {galleryImages.length > 0 && (
        <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8">
          <h2 className="text-lg font-bold text-cyan-700 mb-4 border-b pb-2 flex items-center gap-2">
            <Camera className="w-5 h-5 text-sky-500" /> {translate("gallery") || (lang === "tr" ? "Galeri" : "Gallery")}
          </h2>
          <ImageGallery images={galleryImages} />
        </section>
      )}
      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Sol Ana Alan */}
        <div className="lg:col-span-2 space-y-7">
          {/* Özellikler ve çalışma saatleri yan yana veya üst üste gelmeli */}
          {(features.length > 0 || hoursTable) && (
            <div className="flex flex-col md:flex-row gap-4">
              {features.length > 0 && (
                <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex-1">
                  <h2 className="text-md font-bold text-cyan-700 mb-3 flex items-center gap-2">
                    <Tag className="w-5 h-5 text-teal-400" /> {translate("features") || "Özellikler"}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {features.map((tag, i) => (
                      <span key={i} className="bg-cyan-100 text-cyan-700 text-sm font-medium px-3 py-1 rounded-full border border-cyan-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </section>
              )}
              {hoursTable && (
                <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex-1">
                  <h2 className="text-md font-bold text-cyan-700 mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-yellow-400" /> {translate("workingHours") || "Çalışma Saatleri"}
                  </h2>
                  <ul className="space-y-1">
                    {Object.entries(hoursTable).map(([day, time], i) => (
                      <li key={i} className="flex justify-between items-center py-1">
                        <span className="font-medium text-gray-700">{day}</span>
                        <span className="text-gray-600">{time}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}
          {/* Açıklama */}
          <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-lg font-bold text-cyan-700 mb-4 border-b pb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" /> {translate("description") || "Açıklama"}
            </h2>
            <p className="text-gray-700 whitespace-pre-wrap text-md">{description}</p>
          </section>
          {/* İletişim ve Bilgiler */}
          <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-lg font-bold text-cyan-700 mb-4 border-b pb-2 flex items-center gap-2">
              <Phone className="w-5 h-5 text-green-500" /> {translate("contactDetails") || "İletişim Bilgileri"}
            </h2>
            <div className="space-y-4 text-gray-700 text-[16px]">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-3 flex-shrink-0 text-red-500" />
                <span>{address}</span>
              </div>
              {contact && (
                <a
                  href={`tel:${contact.replace(/ /g, "")}`}
                  className="flex items-center hover:text-green-600 transition font-bold"
                >
                  <Phone className="w-5 h-5 mr-3 flex-shrink-0 text-green-500" />
                  <span>{contact}</span>
                </a>
              )}
              {website && (
                <a
                  href={website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center hover:text-blue-600 transition font-bold"
                >
                  <Globe className="w-5 h-5 mr-3 flex-shrink-0 text-blue-500" />
                  <span>{translate("visitWebsite") || "Web Sitesini Ziyaret Et"}</span>
                </a>
              )}
              {/* Rezervasyon Butonu */}
              {reservationLink && (
                <a
                  href={reservationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block bg-gradient-to-r from-pink-500 to-cyan-600 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
                >
                  <CalendarDays className="inline-block mr-2" />
                  {translate("card.reserve") || "Hemen Rezervasyon Yap"}
                </a>
              )}
              {!reservationLink && (
                <span className="inline-block bg-gray-100 text-gray-600 px-5 py-2 rounded-full font-bold mt-2">
                  {translate("card.noReserve") || "Rezervasyon gerekmiyor"}
                </span>
              )}
            </div>
          </section>
        </div>
        {/* Sağ Harita ve Kaydet kutusu */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          {/* Harita */}
          <section className="sticky top-4">
            <div className="bg-white p-2 rounded-xl shadow-2xl border border-gray-200 mb-6">
              <div className="h-[280px] rounded-2xl overflow-hidden shadow-inner">
                {item.latitude && item.longitude && (
                  <MapComponent
                    listings={[item]}
                    initialCenter={[item.latitude, item.longitude]}
                    zoom={14}
                  />
                )}
              </div>
            </div>
            {item.latitude && item.longitude && (
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${item.latitude},${item.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-bold rounded-full shadow-lg hover:scale-105 transition"
              >
                <ExternalLink className="inline-block mr-2" />
                {translate("getDirections") || "Yol Tarifi Al"}
              </a>
            )}
          </section>
          {/* Sosyal kutu: Galeri/yorum/favori */}
          <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col items-center">
            <h3 className="text-md font-bold text-cyan-700 mb-3">
              {translate("restaurantActions") || "Restoran Sosyal Alanları"}
            </h3>
            <div className="mb-5 w-full flex flex-col gap-2">
              <button className="inline-flex items-center w-full justify-center bg-gradient-to-r from-sky-400 to-teal-400 text-white font-semibold px-4 py-2 rounded-full shadow hover:scale-105 transition">
                <Camera className="w-5 h-5 mr-2" />
                {translate("gallery") || "Galeriye Göz At"}
              </button>
              <button className="inline-flex items-center w-full justify-center bg-gradient-to-r from-blue-400 to-cyan-500 text-white font-semibold px-4 py-2 rounded-full shadow hover:scale-105 transition">
                <Star className="w-5 h-5 mr-2" />
                {translate("reviews") || "Yorumları Gör"}
              </button>
              <button className="inline-flex items-center w-full justify-center bg-gradient-to-r from-emerald-400 to-green-400 text-white font-semibold px-4 py-2 rounded-full shadow hover:scale-105 transition">
                <Bookmark className="w-5 h-5 mr-2" />
                {translate("save") || "Kaydet"}
              </button>
            </div>
          </section>
        </div>
      </div>
      {/* Eğlenceli Dipnot */}
      <div className="mt-16 text-center text-base font-bold text-teal-700">
        {greetings[category] || "Kuşadası'nın keyfini çıkar! 😊"}
      </div>
    </div>
  );
};
export default ListingDetailPage;
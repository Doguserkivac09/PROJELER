import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { MOCK_LISTINGS } from "../data/mockData";
import { useLanguage } from "../contexts/LanguageContext";
import { MapPin, Phone, Clock, DollarSign, Calendar, Globe, Star, Tag, X } from "lucide-react";

const ActionButtons = ({ listing, translate }) => {
  const { contact, website, category, details } = listing;
  return (
    <div className="flex flex-col space-y-3 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        {translate("listing_action") || "İşlem ve Rezervasyon"}
      </h3>
      {contact && (
        <a
          href={`tel:${contact.replace(/\s/g, "")}`}
          className="flex items-center justify-center bg-sky-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-sky-700"
        >
          <Phone className="w-5 h-5 mr-3" />
          {translate("contact") || "Hemen Ara"} ({contact})
        </a>
      )}
      {website && (
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center bg-gray-200 text-gray-800 font-semibold py-3 px-4 rounded-lg hover:bg-gray-300"
        >
          <Globe className="w-5 h-5 mr-3" />
          {translate("website") || "Web Sitesi"}
        </a>
      )}
      {category === "restaurants" && details.reservation && (
        <button className="flex items-center justify-center bg-orange-500 text-white font-semibold py-3 px-4 rounded-lg hover:bg-orange-600">
          <Calendar className="w-5 h-5 mr-3" />
          {translate("card.reserve") || "Hemen Rezervasyon Yap"}
        </button>
      )}
      {category === "places" && details.entryFee && (
        <button className="flex items-center justify-center bg-emerald-500 text-white font-semibold py-3 px-4 rounded-lg hover:bg-emerald-600">
          <Calendar className="w-5 h-5 mr-3" />
          {translate("card.bookTour") || "Tur/Bilet Satın Al"}
        </button>
      )}
    </div>
  );
};

const InfoBox = ({ listing, translate }) => {
  const { details, price, category } = listing;
  const lang = translate("lang");
  const renderPrice = (p) => (p && category === "restaurants" ? Array(p).fill("₺").join("") : null);
  const getReservationText = (isRequired) =>
    isRequired === true
      ? translate("card.reserve") || "Gerekli"
      : isRequired === false
      ? translate("card.noReserve") || "Gerekmiyor"
      : translate("loading") || "Bilinmiyor";
  const getEntryFeeText = (fee) =>
    !fee ? translate("card.free") || "ÜCRETSİZ" : fee[lang] || fee.tr;

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        {translate("listing_key_info") || "Önemli Bilgiler"}
      </h3>
      <ul className="space-y-3">
        <InfoItem
          icon={Clock}
          label={translate("hours") || "Çalışma Saatleri"}
          value={details.hours ? details.hours[lang] || details.hours.tr : translate("loading") || "Bilinmiyor"}
          color="text-teal-600"
        />
        {category === "restaurants" && price !== undefined && (
          <InfoItem icon={DollarSign} label={translate("priceRange") || "Fiyat Aralığı"} value={renderPrice(price)} color="text-green-600" />
        )}
        {category === "places" && (
          <InfoItem icon={DollarSign} label={translate("card.entryFee") || "Giriş Ücreti"} value={getEntryFeeText(details.entryFee)} color={details.entryFee ? "text-yellow-600" : "text-green-500"} />
        )}
        {details.reservation !== undefined && (
          <InfoItem icon={Calendar} label="Rezervasyon" value={getReservationText(details.reservation)} color={details.reservation ? "text-red-500" : "text-green-500"} />
        )}
      </ul>
    </div>
  );
};

const InfoItem = ({ icon: Icon, label, value, color }) => (
  <li className="flex justify-between items-center py-1 border-b border-gray-100 last:border-b-0">
    <span className="flex items-center text-gray-600 font-medium">
      <Icon className={`w-5 h-5 mr-3 ${color}`} />
      {label}
    </span>
    <span className="font-semibold text-gray-800 text-right">{value}</span>
  </li>
);

const SingleListingPage = () => {
  const { category, id } = useParams();
  const navigate = useNavigate();
  const { translate } = useLanguage();
  const listing = MOCK_LISTINGS.find((item) => item.slug === id && item.category === category);
  const lang = translate("lang");

  useEffect(() => {
    if (!listing) {
      const timer = setTimeout(() => {
        navigate("/", { replace: true });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [listing, navigate]);

  if (!listing) {
    return (
      <div className="text-center py-20 min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <X className="w-16 h-16 text-red-500 mb-4" />
        <h1 className="text-3xl font-bold text-red-600 mb-2">404 - {translate("loading") || "Hata"}</h1>
        <p className="text-xl text-gray-700">
          {translate("loading") || "Detay sayfası bulunamadı veya rota yanlış."}
        </p>
        <p className="text-gray-500 mt-2">3 saniye içinde ana sayfaya yönlendiriliyorsunuz...</p>
        <Link to="/" className="mt-5 text-sky-600 font-semibold hover:underline">
          Hemen Ana Sayfaya Dön
        </Link>
      </div>
    );
  }

  const { name, imageUrl, description, address, rating, details, premium } = listing;
  const pageTitle = name[lang] || name.tr;
  const pageDescription = description[lang] || description.tr;

  return (
    <div className="min-h-screen bg-gray-50 pt-10 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="relative bg-white rounded-3xl overflow-hidden shadow-2xl mb-10 border-t-8 border-sky-500">
          <div className="h-80 md:h-96 w-full bg-cover bg-center" style={{ backgroundImage: `url(${imageUrl})` }}>
            <div className="w-full h-full bg-black/40 flex items-end p-8">
              <div className="text-white">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-2 leading-tight drop-shadow-lg">
                  {pageTitle}
                </h1>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center text-xl font-bold bg-yellow-500 px-3 py-1 rounded-full shadow-lg">
                    <Star className="w-5 h-5 mr-1 text-white fill-white" />
                    {rating}
                  </div>
                  <span className="text-lg font-medium text-gray-200 drop-shadow">
                    ({details.reviews || 0} {translate("reviews") || "Yorum"})
                  </span>
                  {premium && (
                    <span className="text-sm font-semibold bg-red-600 px-3 py-1 rounded-full shadow-lg">
                      {translate("card.featured") || "ÖNE ÇIKAN"}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
                {translate("listing_description") || "Detaylı Açıklama"}
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{pageDescription}</p>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
                {translate("listing_tags") || "Etiketler"}
              </h2>
              <div className="flex flex-wrap gap-2">
                {details.tags &&
                  details.tags.map((tag, index) => (
                    <span key={index} className="flex items-center bg-sky-100 text-sky-800 text-sm font-medium px-3 py-1 rounded-full">
                      <Tag className="w-4 h-4 mr-1" />
                      {tag}
                    </span>
                  ))}
              </div>
            </div>
            {details.photos && details.photos.length > 0 && (
              <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
                  {translate("listing_photos") || "Fotoğraf Galerisi"}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {details.photos.map((photoUrl, index) => (
                    <img
                      key={index}
                      src={photoUrl}
                      alt={`${pageTitle} fotoğrafı ${index + 1}`}
                      className="w-full h-40 object-cover rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          <aside className="lg:col-span-1 space-y-8">
            <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">{translate("address") || "Adres"}</h3>
              <div className="flex items-center text-gray-700">
                <MapPin className="w-5 h-5 mr-3 text-red-500 flex-shrink-0" />
                <span>{address}</span>
              </div>
              <button className="w-full mt-4 bg-teal-500 text-white font-semibold py-2 rounded-lg hover:bg-teal-600">
                {translate("restaurants.mapButton") || "Haritada Görüntüle"}
              </button>
            </div>
            <InfoBox listing={listing} translate={translate} />
            <ActionButtons listing={listing} translate={translate} />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default SingleListingPage;
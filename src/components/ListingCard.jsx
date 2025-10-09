// src/components/ListingCard.jsx

import React from 'react';
import { Link } from 'react-router-dom'; 
import { MapPin, Star, Phone, Globe, Tag, HeartPulse } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext'; 

// Web sitesi veya telefon ikonuna tıklandığında ilgili eylemi gerçekleştirir.
const handleActionClick = (e, type, value) => {
    // Kartın ana Link'ini (detay sayfasına gidişi) durdur
    e.stopPropagation(); 
    // Tarayıcıya yayılmasını durdur (buble up)
    e.preventDefault(); 
    
    // İlgili eylemi yap
    if (type === 'phone' && value) {
        window.location.href = `tel:${value.replace(/ /g, '')}`;
    } else if (type === 'website' && value) {
        window.open(value, '_blank');
    }
};

const ListingCard = ({ item, smallMode = false }) => {
    // Güvenlik Kontrolü
    if (!item || !item.slug || !item.category) {
        console.error(
            "ListingCard: Eksik 'slug' veya 'category' verisi. Detay:", 
            { item: item, slug: item?.slug, category: item?.category }
        );
        return null;
    }
    
    const { lang, translate } = useLanguage(); 

    const slug = item.slug;
    
    // 🟢 OPTİMİZASYON: Firebase'deki kategori adını direkt kullanıyoruz (örn: 'places', 'restaurants')
    const categoryPath = item.category; 
    
    // Detay sayfası URL'si: /category/slug
    const listingLink = `/${categoryPath}/${slug}`;


    const getValueByLang = (field) => {
        if (!item || !item[field]) return "Bilgi Yok";
        if (typeof item[field] === 'object' && item[field] !== null) {
            return item[field][lang] || item[field]['tr'] || "Çeviri Eksik";
        }
        return item[field];
    };
    
    const name = getValueByLang('name');
    const description = getValueByLang('description');
    const categoryDisplay = translate(`categories.${item.category}`) || getValueByLang('category');
    const address = item.address || "Adres Bilgisi Yok";
    const contact = item.contact;
    const website = item.website;

    const cardClasses = smallMode 
        ? "bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:scale-[1.02] overflow-hidden border border-gray-100 flex flex-col h-full"
        : "bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition duration-500 transform hover:scale-[1.01] overflow-hidden border-2 border-transparent hover:border-cyan-400";
    
    const maxDescLength = smallMode ? 100 : 150;
    const truncatedDescription = (description || '').length > maxDescLength 
        ? (description || '').substring(0, maxDescLength) + '...' 
        : description;
    
    const isHealthCategory = item.category === 'health';
    const Icon = isHealthCategory ? HeartPulse : Tag;


    return (
        // Kartın Tamamını Link ile Sarmala
        <Link to={listingLink} className="block h-full group"> 
            <div className={`${cardClasses} h-full`}>
                {/* ... Resim ve Başlık Alanı (Değişiklik Yok) ... */}
                <div className={`relative ${smallMode ? 'h-40' : 'h-56'} w-full bg-gray-200 overflow-hidden`}>
                    <img 
                        src={item.imageUrl || "https://placehold.co/600x400/ccc/fff?text=Resim+Yok"}
                        alt={name}
                        className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                    {item.premium && (
                        <div className="absolute top-3 right-3 flex items-center gap-1 bg-gradient-to-r from-teal-400 to-cyan-500 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-lg border border-white/30 overflow-hidden group transform rotate-3 hover:rotate-0 transition-transform duration-300">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-700 ease-out"></div>
                            <Star className="w-3.5 h-3.5 text-yellow-200 fill-yellow-200 drop-shadow-sm z-10" />
                            <span className="tracking-wider z-10 drop-shadow">{translate('card.featured') || "ÖNE ÇIKAN"}</span>
                        </div>
                    )}
                    <div className="absolute bottom-0 left-0 bg-amber-400/95 text-gray-900 text-sm font-bold px-3 py-1 rounded-tr-xl flex items-center shadow-xl">
                        <Star className="w-4 h-4 mr-1 fill-current text-yellow-800" />
                        {item.rating ? item.rating.toFixed(1) : 'N/A'}
                    </div>
                </div>

                {/* İçerik Alanı */}
                <div className={`p-5 flex flex-col ${smallMode ? 'flex-grow' : ''}`}>
                    <div className="flex justify-between items-start mb-2">
                        <h3 className={`font-bold text-blue-950 leading-snug ${smallMode ? 'text-lg' : 'text-xl'}`}>
                            {name}
                        </h3>
                    </div>
                    
                    <div className="flex items-center text-sm text-cyan-600 font-bold mb-3">
                        <Icon className="w-4 h-4 mr-1 text-cyan-500" />
                        {categoryDisplay}
                    </div>
                    
                    <p className={`text-gray-600 mb-4 ${smallMode ? 'text-sm' : 'text-base'}`}>
                        {truncatedDescription}
                    </p>

                    {/* Detaylar */}
                    <div className={`space-y-2 ${smallMode ? 'text-xs' : 'text-sm'} mt-auto pt-3 border-t border-gray-100`}>
                        <div className="flex items-center text-gray-500">
                            <MapPin className="w-4 h-4 mr-2 flex-shrink-0 text-red-400" />
                            <span>{address}</span>
                        </div>
                        
                        {/* TELEFON LİNKİ */}
                        {contact && (
                            <div 
                                className="flex items-center text-gray-500 hover:text-cyan-600 cursor-pointer"
                                onClick={(e) => handleActionClick(e, 'phone', contact)} 
                            >
                                <Phone className="w-4 h-4 mr-2 flex-shrink-0 text-green-500" />
                                <span>{contact}</span>
                            </div>
                        )}
                        
                        {/* WEB SİTESİ LİNKİ */}
                        {website && (
                            <div 
                                className="flex items-center text-gray-500 hover:text-cyan-600 cursor-pointer"
                                onClick={(e) => handleActionClick(e, 'website', website)} 
                            >
                                <Globe className="w-4 h-4 mr-2 flex-shrink-0 text-blue-500" />
                                <span>{translate('website') || "Web Sitesi"}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ListingCard;
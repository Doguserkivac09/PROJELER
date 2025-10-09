// src/pages/ListingDetailPage.jsx

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Star, Phone, Globe, Tag, HeartPulse, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

import useFetchListingDetail from '../hooks/useFetchListingDetail'; 
import MapComponent from '../components/MapComponent';
// 🟢 DÜZELTME 1: Eksik olan ImageGallery import'u yorum satırı yapıldı
// import ImageGallery from '../components/ImageGallery'; 

const ListingDetailPage = () => {
    const { category, slug } = useParams(); 
    const { lang, translate } = useLanguage();

    const { 
        data: item, 
        loading, 
        error 
    } = useFetchListingDetail(category, slug);

    // ... (getValueByLang fonksiyonu ve Loading/Error/NotFound durumları aynı kalacak) ...

    const getValueByLang = (field) => {
        if (!item || !item[field]) return translate('noInfo') || "Bilgi Yok";
        if (typeof item[field] === 'object' && item[field] !== null) {
            return item[field][lang] || item[field]['tr'] || (translate('noTranslation') || "Çeviri Eksik");
        }
        return item[field];
    };

    if (loading) {
        return (
            <div className="container mx-auto py-20 text-center text-xl text-cyan-600">
                {translate('loadingDetail') || "Detaylar Yükleniyor..."}
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto py-20 text-center text-red-600">
                {translate('errorFetching') || "Hata oluştu:"} {error}
            </div>
        );
    }

    if (!item) {
        return (
            <div className="container mx-auto py-20 text-center text-gray-700">
                <h2 className="text-3xl font-bold mb-4">{translate('notFoundTitle') || "Sayfa Bulunamadı"}</h2>
                <p className="text-lg mb-6">{translate('notFoundMessage') || "Aradığınız içerik mevcut değil veya kaldırılmış."}</p>
                <Link to="/" className="text-cyan-600 hover:text-cyan-800 font-semibold">
                    {translate('goHome') || "Ana Sayfaya Geri Dön"}
                </Link>
            </div>
        );
    }
    
    const name = getValueByLang('name');
    const description = getValueByLang('description');
    const address = item.address || (translate('noAddress') || "Adres bilgisi yok.");
    const contact = item.contact;
    const website = item.website;
    const workingHours = item.hours ? getValueByLang('hours') : null;
    const categoryDisplay = translate(`categories.${category}`) || category;
    const Icon = category === 'health' ? HeartPulse : Tag;

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen bg-gray-50">
            {/* Breadcrumb / Geri Butonu */}
            <div className="mb-6 text-sm text-gray-500">
                <Link to={`/${category}`} className="hover:text-cyan-600">
                    ← {categoryDisplay} {translate('list') || "Listesine Geri Dön"}
                </Link>
            </div>

            {/* Başlık ve Görsel Alanı */}
            <header className="bg-white p-6 md:p-10 rounded-3xl shadow-2xl mb-10 border-t-4 border-cyan-500">
                <div className="flex justify-between items-start mb-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 leading-tight pr-4">
                        {name}
                    </h1>
                    <div className="flex items-center text-3xl font-bold text-amber-500 bg-amber-50 rounded-full p-3 shadow-inner">
                        <Star className="w-6 h-6 mr-2 fill-current" />
                        {item.rating ? item.rating.toFixed(1) : 'N/A'}
                    </div>
                </div>

                <div className="flex items-center text-md text-gray-600 mb-6">
                    <Icon className="w-5 h-5 mr-2 text-cyan-500" />
                    <span className="font-semibold">{categoryDisplay}</span>
                    {item.premium && (
                        <span className="ml-4 px-3 py-1 bg-teal-500 text-white text-xs font-bold rounded-full">
                            {translate('card.featured') || "ÖNE ÇIKAN"}
                        </span>
                    )}
                </div>
            </header>

            {/* Ana İçerik ve Harita Bölümü */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                
                {/* Sol Sütun: Açıklama ve İletişim */}
                <div className="lg:col-span-2 space-y-8">
                    
                    {/* Açıklama */}
                    <section className="bg-white p-6 rounded-3xl shadow-lg">
                        <h2 className="text-2xl font-bold text-blue-950 mb-4 border-b pb-2">
                            {translate('description') || "Açıklama"}
                        </h2>
                        <p className="text-gray-700 whitespace-pre-wrap">
                            {description}
                        </p>
                    </section>
                    
                    {/* İletişim ve Detaylar */}
                    <section className="bg-white p-6 rounded-3xl shadow-lg">
                        <h2 className="text-2xl font-bold text-blue-950 mb-4 border-b pb-2">
                            {translate('contactDetails') || "İletişim ve Bilgiler"}
                        </h2>
                        <div className="space-y-4 text-gray-700">
                            <div className="flex items-center text-lg">
                                <MapPin className="w-5 h-5 mr-3 flex-shrink-0 text-red-500" />
                                <span>{address}</span>
                            </div>
                            {workingHours && (
                                <div className="flex items-center text-lg">
                                    <Clock className="w-5 h-5 mr-3 flex-shrink-0 text-yellow-600" />
                                    <span>{workingHours}</span>
                                </div>
                            )}
                            {contact && (
                                <a href={`tel:${contact.replace(/ /g, '')}`} className="flex items-center text-lg hover:text-green-600 transition">
                                    <Phone className="w-5 h-5 mr-3 flex-shrink-0 text-green-500" />
                                    <span>{contact}</span>
                                </a>
                            )}
                            {website && (
                                <a href={website} target="_blank" rel="noopener noreferrer" className="flex items-center text-lg hover:text-blue-600 transition">
                                    <Globe className="w-5 h-5 mr-3 flex-shrink-0 text-blue-500" />
                                    <span>{translate('visitWebsite') || "Web Sitesini Ziyaret Et"}</span>
                                </a>
                            )}
                        </div>
                    </section>
                    
                    {/* Resim Galerisi (Eğer varsa) */}
                    {item.images && item.images.length > 0 && (
                        <section className="bg-white p-6 rounded-3xl shadow-lg">
                            <h2 className="text-2xl font-bold text-blue-950 mb-4 border-b pb-2">
                                {translate('gallery') || "Galeri"}
                            </h2>
                            {/* 🟢 DÜZELTME 1: ImageGallery kullanımı yorum satırı yapıldı */}
                            {/* <ImageGallery images={item.images} /> */}
                        </section>
                    )}
                </div>

                {/* Sağ Sütun: Harita */}
                <div className="lg:col-span-1">
                    <section className="sticky top-4">
                        <div className="bg-white p-2 rounded-3xl shadow-2xl border border-gray-200">
                            <div className="h-[300px] rounded-2xl overflow-hidden shadow-inner">
                                {/* Haritada sadece bu tekil öğeyi göster */}
                                {item.latitude && item.longitude && (
                                    <MapComponent 
                                        listings={[item]} 
                                        initialCenter={[item.latitude, item.longitude]}
                                        zoom={14}
                                    />
                                )}
                            </div>
                        </div>
                        
                        {/* Harita altı aksiyon butonu (Opsiyonel) */}
                        <a 
                            // 🟢 DÜZELTME 2: Yol tarifi URL'i düzeltildi
                            href={`https://www.google.com/maps/dir/?api=1&destination=${item.latitude},${item.longitude}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="mt-4 block w-full text-center py-3 bg-cyan-600 text-white font-bold rounded-full shadow-lg hover:bg-cyan-700 transition"
                        >
                            {translate('getDirections') || "Yol Tarifi Al"}
                        </a>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default ListingDetailPage;
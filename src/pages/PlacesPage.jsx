// src/pages/PlacesPage.jsx

import React, { useState, useMemo } from 'react'; // useMemo eklendi
import ListingCard from '../components/ListingCard';
import MapComponent from "../components/MapComponent";
import FilterBar from '../components/FilterBar'; // 🚨 YENİ: FilterBar eklendi
import { useLanguage } from '../contexts/LanguageContext';
import useFetchListings from "../hooks/useFetchListings"; 

// Harita simülasyon ikonları (Aynı bırakıldı)
const IconMap = () => <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>;
const IconClose = () => <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>;


const PlacesPage = () => {
    const { translate } = useLanguage();
    const [isMapVisible, setIsMapVisible] = useState(false); 
    // 🚨 YENİ: Filtre state'i eklendi
    const [filters, setFilters] = useState({});

    const { data: allPlaces, loading, error } = useFetchListings('places');
    console.log("Firebase'den Gelen Veri:", allPlaces);
    // 🚨 YENİ: Filtreleme ve Sıralama Mantığı
    const filteredData = useMemo(() => {
        let temp = [...allPlaces];
        
        // 1. Arama Terimi Filtresi
        if (filters.term) {
            const termLower = filters.term.toLowerCase();
            temp = temp.filter(item => 
                item.name.tr.toLowerCase().includes(termLower) ||
                item.description.tr.toLowerCase().includes(termLower)
            );
        }

        // 2. Puan Filtresi
        if (filters.rating) {
            temp = temp.filter(item => item.rating >= parseFloat(filters.rating));
        }

        // 3. Yer Tipi Filtresi (FilterBar'dan 'category' olarak geliyor)
        if (filters.category) {
            // Mock data'da places için 'type' alanı kullandık.
            temp = temp.filter(item => item.type === filters.category); 
        }

        // 4. Sıralama (Premium ve puana göre)
        temp.sort((a, b) => {
            if (a.premium && !b.premium) return -1;
            if (!a.premium && b.premium) return 1;
            return b.rating - a.rating; 
        });

        return temp;
    }, [allPlaces, filters]);
    
    // Filtre değiştiğinde çağrılır
    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    };


    if (loading) {
        return <div className="text-center py-20 text-xl text-cyan-600">Yükleniyor...</div>;
    }
    if (error) {
        return <div className="text-center py-20 text-xl text-red-600">{error}</div>;
    }
    // Veri yüklenmiş ancak boşsa, kullanıcıya bilgi ver.
    if (!loading && allPlaces.length === 0) {
         return <div className="text-center py-20 text-xl text-gray-600">{translate('places.noData') || "Henüz gezilecek yer verisi bulunmamaktadır."}</div>;
    }
    
    // Filtrelenmiş veri boşsa mesaj göster
    const noResults = filteredData.length === 0 && !loading;

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
            
            {/* BAŞLIK ALANI */}
            <header className="text-center mb-12">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-950 tracking-tight mb-3">
                    {translate("pageTitles.places") || "Kuşadası Gezilecek Yerler"}
                </h1>
                <p className="text-lg sm:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
                    {translate("places.subtitle") || "Kuşadası ve çevresindeki tarihi ve doğal güzellikleri harita üzerinde kolayca keşfedin."}
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-teal-500 mx-auto mt-4 rounded-full"></div>
            </header>

            {/* HARİTA BUTONU VE KONTROL ALANI */}
            <div className="mb-10 flex justify-center">
                <button
                    onClick={() => setIsMapVisible(!isMapVisible)}
                    className={`
                        flex items-center text-lg font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105
                        text-white shadow-xl
                        ${
                            isMapVisible 
                                ? 'bg-gradient-to-r from-red-500 to-pink-500 shadow-red-300/50 hover:shadow-red-400/70' 
                                : 'bg-gradient-to-r from-cyan-500 to-teal-500 shadow-cyan-300/50 hover:shadow-cyan-400/70'
                        }
                    `}
                >
                    <IconMap />
                    {isMapVisible ? translate('map.close') || 'Haritayı Kapat' : translate('map.view') || 'Haritada Görüntüle'}
                    {isMapVisible && <IconClose />}
                </button>
            </div>

            {/* HARİTA ALANI */}
            {isMapVisible && (
                <div className="mb-10 p-2 bg-white/70 backdrop-blur-sm rounded-3xl shadow-2xl border border-cyan-100">
                    <div className="h-[400px] rounded-2xl overflow-hidden">
                        <MapComponent data={filteredData} /> 
                    </div>
                </div>
            )}

            {/* 🚨 YENİ: FİLTRE ÇUBUĞU ENTEGRASYONU */}
            <FilterBar type="places" onFilterChange={handleFilterChange} />

            {/* GEZİLECEK YERLER LİSTESİ */}
            <main>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {noResults ? (
                        <p className="col-span-full text-center text-gray-500 text-lg py-10">
                            {translate('listings.noResults') || "Aradığınız kriterlere uygun sonuç bulunamadı."}
                        </p>
                    ) : (
                        filteredData.map((item, index) => (
                            <ListingCard 
                                key={item.slug || index} 
                                item={item} 
                                smallMode={true}
                            />
                        ))
                    )}
                </div>
            </main>
            
        </div>
    );
};

export default PlacesPage;
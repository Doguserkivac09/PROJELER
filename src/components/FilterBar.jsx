// src/components/FilterBar.jsx

import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star, DollarSign, Utensils, Filter, Tag, HeartPulse } from 'lucide-react'; 
import { useLanguage } from '../contexts/LanguageContext';

const FilterBar = ({ onFilterChange, type }) => {
    const { translate } = useLanguage();
    const [searchTerm, setSearchTerm] = useState('');
    const [rating, setRating] = useState('');
    const [mainCategory, setMainCategory] = useState('');
    const [price, setPrice] = useState(''); 

    let filterOptions = { mainOptions: [] };

    useEffect(() => {
        // ... (Filtreleri sıfırlama kısmı aynı kaldı)
        setSearchTerm('');
        setRating('');
        setMainCategory('');
        setPrice('');
    }, [type]);

    // Filtre seçeneklerini type'a göre ayarla (Aynı kaldı)
    if (type === 'restaurants') {
        filterOptions = {
            mainFilterIcon: Utensils,
            mainFilterTitle: translate('filter.cuisine') || "Mutfak", // 🚨 DÜZELTİLDİ
            mainOptions: [
                { value: 'deniz', label: translate('cuisine.seafood') || 'Deniz Ürünleri' },
                { value: 'turk', label: translate('cuisine.turkish') || 'Türk Mutfağı' },
                { value: 'italyan', label: translate('cuisine.italian') || 'İtalyan' },
                { value: 'fastfood', label: translate('cuisine.fastfood') || 'Fast Food' },
            ]
        };
    } else if (type === 'places') {
        filterOptions = {
            mainFilterIcon: MapPin,
            mainFilterTitle: translate('filter.placeType') || "Yer Tipi", // 🚨 DÜZELTİLDİ
            mainOptions: [
                { value: 'tarihi', label: translate('placeType.historical') || 'Tarihi' },
                { value: 'doga', label: translate('placeType.nature') || 'Doğal Güzellik' },
                { value: 'eglence', label: translate('placeType.entertainment') || 'Eğlence' },
            ]
        };
    } else if (type === 'shopping') { 
        filterOptions = {
            mainFilterIcon: Tag,
            mainFilterTitle: translate('filter.shopType') || "Mağaza Tipi", // 🚨 DÜZELTİLDİ
            mainOptions: [
                { value: 'giyim', label: translate('shopType.clothing') || 'Giyim' },
                { value: 'hediyelik', label: translate('shopType.gift') || 'Hediyelik' },
                { value: 'yoresel', label: translate('shopType.local') || 'Yöresel Ürün' },
            ]
        };
    } else if (type === 'health') { 
        filterOptions = {
            mainFilterIcon: HeartPulse,
            mainFilterTitle: translate('filter.healthType') || "Hizmet Tipi", // 🚨 DÜZELTİLDİ
            mainOptions: [
                { value: 'hastane', label: translate('healthType.hospital') || 'Hastane/Klinik' },
                { value: 'eczane', label: translate('healthType.pharmacy') || 'Eczane' },
                { value: 'optik', label: translate('healthType.optic') || 'Optik' },
            ]
        };
    }
    
    // ... (handleSearchChange, handleRatingChange vb. fonksiyonlar aynı kaldı)

    const triggerFilterChange = (newFilters) => {
        const updatedFilters = {
            term: searchTerm,
            rating: rating,
            category: mainCategory,
            price: price,
            ...newFilters
        };
        onFilterChange(updatedFilters);
    };

    const handleSearchChange = (e) => {
        const newTerm = e.target.value;
        setSearchTerm(newTerm);
        triggerFilterChange({ term: newTerm });
    };

    const handleRatingChange = (e) => {
        const newRating = e.target.value;
        setRating(newRating);
        triggerFilterChange({ rating: newRating });
    };

    const handleMainFilterChange = (e) => {
        const newValue = e.target.value;
        setMainCategory(newValue);
        triggerFilterChange({ category: newValue });
    };

    const handlePriceChange = (e) => {
        const newPrice = e.target.value;
        setPrice(newPrice);
        triggerFilterChange({ price: newPrice });
    };

    const clearFilters = () => {
        setSearchTerm('');
        setRating('');
        setMainCategory('');
        setPrice('');
        triggerFilterChange({ term: '', rating: '', category: '', price: '' });
    };


    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-xl border-t-4 border-sky-500 mb-10">
            {/* Arama Çubuğu */}
            <div className="mb-6">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        // 🚨 DÜZELTİLDİ: Genel anahtar kullanıldı
                        placeholder={translate('filter.searchPlaceholder') || "Listede Ara..."} 
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="w-full py-3 pl-12 pr-4 text-lg border border-gray-300 rounded-xl focus:ring-sky-500 focus:border-sky-500 transition-all duration-300 shadow-sm"
                    />
                </div>
            </div>

            {/* Filtre Seçenekleri */}
            {/* 🚨 DÜZELTİLDİ: Restoranlar dışındaki sayfalarda 3 filtre (Ana Filtre, Puan, Temizle) gösterecek şekilde grid optimize edildi */}
            <div className={`grid grid-cols-2 gap-4 ${type === 'restaurants' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                
                {/* Ana Filtre (Kategori/Tip) */}
                <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                        {filterOptions.mainFilterIcon && (
                            <filterOptions.mainFilterIcon className="w-4 h-4 mr-1 text-sky-500" />
                        )}
                        {filterOptions.mainFilterTitle || "Kategori"}
                    </label>
                    <select
                        value={mainCategory}
                        onChange={handleMainFilterChange}
                        className="w-full py-2.5 px-3 border border-gray-300 rounded-lg shadow-sm focus:ring-sky-500 focus:border-sky-500 transition-all"
                    >
                        <option value="">{translate('filter.all') || "Tümü"}</option>
                        {filterOptions.mainOptions.map(option => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Puanlama Filtresi */}
                <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                        <Star className="w-4 h-4 mr-1 text-yellow-500" />
                        {translate('filter.rating') || "Puanlama"}
                    </label>
                    <select
                        value={rating}
                        onChange={handleRatingChange}
                        className="w-full py-2.5 px-3 border border-gray-300 rounded-lg shadow-sm focus:ring-sky-500 focus:border-sky-500 transition-all"
                    >
                        <option value="">{translate('filter.all') || "Tümü"}</option>
                        <option value="4.5">4.5+</option>
                        <option value="4.0">4.0+</option>
                        <option value="3.5">3.5+</option>
                    </select>
                </div>

                {/* Fiyat Aralığı Filtresi (Sadece Restoranlar için) */}
                {type === 'restaurants' && ( // Sadece restaurants ise göster
                    <div>
                        <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                            <DollarSign className="w-4 h-4 mr-1 text-green-500" />
                            {translate('filter.priceRange') || "Fiyat Aralığı"}
                        </label>
                        <select
                            value={price}
                            onChange={handlePriceChange}
                            className="w-full py-2.5 px-3 border border-gray-300 rounded-lg shadow-sm focus:ring-sky-500 focus:border-sky-500 transition-all"
                        >
                            <option value="">{translate('filter.all') || "Tümü"}</option>
                            <option value="1">₺ ({translate('price.cheap') || "Ucuz"})</option>
                            <option value="2">₺₺ ({translate('price.medium') || "Orta"})</option>
                            <option value="3">₺₺₺ ({translate('price.expensive') || "Pahalı"})</option>
                        </select>
                    </div>
                )}
                
                {/* Filtreyi Temizle Butonu */}
                {/* Restoranlar sayfası için, 4. sütun olarak yerleştirildi */}
                <div className={`${type !== 'restaurants' ? 'col-span-2 sm:col-span-2 lg:col-span-1' : 'flex items-end'}`}>
                    <button
                        onClick={clearFilters}
                        className="w-full py-2.5 bg-gray-200 text-gray-700 font-semibold rounded-lg shadow-md hover:bg-gray-300 transition-colors flex items-center justify-center"
                    >
                        <Filter className="w-4 h-4 mr-2" />
                        {translate('filter.clear') || "Temizle"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterBar;
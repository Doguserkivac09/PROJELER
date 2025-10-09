// src/localization/i18n.js

export const defaultLang = 'tr'; 

export const translations = {
    // İngilizce Çeviriler (EN)
    en: {
        // NAVIGASYON (Navbar.jsx)
        navbar: {
            home: "Home",
            restaurants: "Restaurants",
            places: "Places to Visit",
            shopping: "Shopping",
            health: "Health Services",
            language: "Language",
        },

        // SAYFA BAŞLIKLARI
        pageTitles: {
            restaurants: "Kuşadası Best Restaurants",
            places: "Kuşadası Places to Visit",
            shopping: "Kuşadası Shopping Guide",
            health: "Kuşadası Health Services",
        },
        
        // KART VE BUTON METİNLERİ
        card: {
            reserve: "Book Now",
            noReserve: "Reservation Not Required",
            featured: "FEATURED",
            bookTour: "Book Tour / Buy Ticket",
            entryFee: "Entry Fee:",
            free: "FREE",
        },

        // FİLTRE ANAHTARLARI (FilterBar.jsx uyumlu)
        filter: { 
            searchPlaceholder: "Search by Name or Description...",
            rating: "Rating (Minimum)",
            priceRange: "Price Range",
            all: "All",
            clear: "Clear Filters",
            
            cuisine: "Cuisine Type",
            placeType: "Place Type",
            shopType: "Shop Type",
            healthType: "Service Type"
        },
        
        // FİLTRE SEÇENEKLERİ
        cuisine: {
            seafood: "Seafood",
            turkish: "Turkish Cuisine",
            italian: "Italian",
            fastfood: "Fast Food"
        },
        placeType: {
            historical: "Historical",
            nature: "Natural Beauty",
            entertainment: "Entertainment"
        },
        shopType: {
            clothing: "Clothing",
            gift: "Souvenir/Gift",
            local: "Local Product"
        },
        healthType: {
            hospital: "Hospital/Clinic",
            pharmacy: "Pharmacy",
            optic: "Optics"
        },
        price: {
            cheap: "Cheap",
            medium: "Medium",
            expensive: "Expensive"
        },
        listings: {
            noResults: "No results found matching your criteria.",
            noData: "No listing data found yet."
        },
        map: {
            close: "Close Map",
            view: "View on Map"
        },


        // DİĞER GENEL ANAHTARLAR
        loading: "Loading...",
        contact: "Call Now",
        website: "Website",
        hours: "Hours",
        address: "Address",
        reviews: "User Reviews",
        no_reviews_yet: "No reviews yet. Be the first to leave one!",
        listing_photos: "Photo Gallery",
        listing_description: "Detailed Description",
        listing_key_info: "Key Information",
        listing_tags: "Tags",
        listing_action: "Action & Booking",

        // ANA SAYFA (HomePage.jsx)
        home: {
            heroTitle: 'Start Your Kuşadası Adventure Now',
            heroSubtitle: 'Your comprehensive guide for dining, sightseeing, shopping, and more.',
            exploreButton: 'Explore Now',
            categoriesTitle: 'Our Main Categories',
            aboutTitle: 'About Kuşadası Guide',
            aboutText: 'Kuşadası Guide is prepared by local experts to plan every moment of your vacation. The best experiences are here!',
            category: {
                restaurantsDescription: 'Discover the most delicious and popular spots for Aegean cuisine.',
                placesDescription: 'Don\'t miss the historical and natural beauties of Kuşadası.',
                shoppingDescription: 'A pleasant day in popular malls and local bazaars.',
                healthDescription: 'Pharmacies and medical services nearby.',
            },
            featuredPlacesTitle: "Kuşadası's Must-See Spots",
            featuredPlacesSubtitle: "Historical and natural beauties most preferred by visitors.",
            allPlacesButton: "Explore All Places",
            featuredRestaurantsTitle: "Highly Rated Restaurants",
            featuredRestaurantsSubtitle: "Taste the most popular flavors of the Aegean region.",
            allRestaurantsButton: "View All Restaurants",
            featuredShoppingTitle: "Top Shopping Destinations",
            featuredShoppingSubtitle: "The most popular bazaars, markets, and malls.",
            allShoppingButton: "View All Shopping Guide",
            featuredHealthTitle: "Nearby Health Services",
            featuredHealthSubtitle: "Hospitals, clinics, and on-duty pharmacies.",
            allHealthButton: "View All Health Services",
        },

        // FOOTER (Footer.jsx)
        footer: {
            description: 'The most comprehensive guide for travel, dining, shopping, and health in Kuşadası.',
            explore: 'Explore',
            company: 'Company',
            about: 'About Us',
            contact: 'Contact',
            privacy: 'Privacy Policy',
            terms: 'Terms of Use',
            address: 'Kuşadası, Aydın, Turkey',
            copyrightText: 'All rights reserved.',
        },
        
        // SAYFA ÖZELİ ANAHTARLAR (Sadece başlık ve butonlar kaldı)
        restaurants: {
            title: 'Kuşadası Restaurant Guide',
            noResults: 'No results found for your criteria.',
            mapButton: 'View on Map', 
        },
        places: {
            mapButton: 'View on Map', 
        },
        shopping: {
            title: 'Kuşadası Shopping Guide',
            mapButton: 'View on Map', 
        },
        health: {
            title: 'Kuşadası Health Services',
            mapButton: 'View on Map', 
        },
    },

    // Türkçe Çeviriler (TR)
    tr: {
        // NAVIGASYON (Navbar.jsx)
        navbar: {
            home: "Anasayfa",
            restaurants: "Restoranlar",
            places: "Gezilecek Yerler",
            shopping: "Alışveriş", 
            health: "Sağlık Hizmetleri",
            language: "Dil",
        },
        
        // SAYFA BAŞLIKLARI
        pageTitles: {
            restaurants: "Kuşadası En İyi Restoranlar",
            places: "Kuşadası Gezilecek Yerler",
            shopping: "Kuşadası Alışveriş Rehberi",
            health: "Kuşadası Sağlık Hizmetleri",
        },

        // KART VE BUTON METİNLERİ
        card: {
            reserve: "Hemen Rezervasyon Yap",
            noReserve: "Rezervasyon Gerekmiyor",
            featured: "ÖNE ÇIKAN",
            bookTour: "Tur/Bilet Satın Al",
            entryFee: "Giriş Ücreti:",
            free: "ÜCRETSİZ",
        },
        
        // FİLTRE ANAHTARLARI (FilterBar.jsx uyumlu)
        filter: { 
            searchPlaceholder: "İsim veya Açıklamada Ara...", // DÜZELTİLDİ
            rating: "Puanlama (Minimum)", // DÜZELTİLDİ
            priceRange: "Fiyat Aralığı", // DÜZELTİLDİ
            all: "Tümü", 
            clear: "Temizle", 
            
            cuisine: "Mutfak Tipi", // Restoranlar için
            placeType: "Yer Tipi", // Gezilecek Yerler için
            shopType: "Mağaza Tipi", // Alışveriş için
            healthType: "Hizmet Tipi" // Sağlık için
        },
        
        // FİLTRE SEÇENEKLERİ
        cuisine: {
            seafood: "Deniz Ürünleri",
            turkish: "Türk Mutfağı",
            italian: "İtalyan",
            fastfood: "Fast Food"
        },
        placeType: {
            historical: "Tarihi",
            nature: "Doğal Güzellik",
            entertainment: "Eğlence"
        },
        shopType: {
            clothing: "Giyim",
            gift: "Hediyelik",
            local: "Yöresel Ürün"
        },
        healthType: {
            hospital: "Hastane/Klinik",
            pharmacy: "Eczane",
            optic: "Optik"
        },
        price: {
            cheap: "Ucuz",
            medium: "Orta",
            expensive: "Pahalı"
        },
        listings: {
            noResults: "Aradığınız kriterlere uygun sonuç bulunamadı.",
            noData: "Henüz listeleme verisi bulunmamaktadır."
        },
        map: {
            close: "Haritayı Kapat",
            view: "Haritada Görüntüle"
        },

        // DİĞER GENEL ANAHTARLAR
        loading: "Yükleniyor...",
        contact: "Hemen Ara",
        website: "Web Sitesi",
        hours: "Çalışma Saatleri",
        address: "Adres",
        reviews: "Kullanıcı Yorumları",
        no_reviews_yet: "Henüz yorum yok. İlk yorumu siz yapın!",
        listing_photos: "Fotoğraf Galerisi",
        listing_description: "Detaylı Açıklama",
        listing_key_info: "Önemli Bilgiler",
        listing_tags: "Etiketler",
        listing_action: "İşlem ve Rezervasyon",
        
        // ANA SAYFA (HomePage.jsx)
        home: {
            heroTitle: 'Kuşadası Maceranı Şimdi Başlat',
            heroSubtitle: 'Yeme, İçme, Gezme ve Daha Fazlası İçin Kapsamlı Rehberiniz.',
            exploreButton: 'Hemen Keşfet',
            categoriesTitle: 'Ana Kategorilerimiz',
            aboutTitle: 'Kuşadası Rehberi Kimdir?',
            aboutText: 'Kuşadası Rehberi, tatilinizin her anını planlamanız için yerel uzmanlar tarafından hazırlanmıştır. En iyi deneyimler burada!',
            category: {
                restaurantsDescription: 'Ege mutfağının en lezzetli ve popüler mekanlarını keşfet.',
                placesDescription: 'Kuşadası\'nın tarihi ve doğal güzelliklerini kaçırma.',
                shoppingDescription: 'Popüler AVM ve yerel çarşılarda keyifli bir gün.',
                healthDescription: 'Yakındaki eczaneler ve tıbbi hizmetler.',
            },
            featuredPlacesTitle: "Kuşadası'nın Öne Çıkan Noktaları",
            featuredPlacesSubtitle: "Ziyaretçilerin en çok tercih ettiği tarihi ve doğal güzellikler.",
            allPlacesButton: "Tüm Gezilecek Yerleri Keşfet",
            featuredRestaurantsTitle: "Yüksek Puanlı Restoranlar",
            featuredRestaurantsSubtitle: "Ege bölgesinin en popüler lezzetlerini tat.",
            allRestaurantsButton: "Tüm Restoranları Gör",
            featuredShoppingTitle: "Öne Çıkan Alışveriş Noktaları",
            featuredShoppingSubtitle: "En popüler çarşı, pazar ve AVM'ler.",
            allShoppingButton: "Tüm Alışveriş Rehberi",
            featuredHealthTitle: "Yakınındaki Sağlık Hizmetleri",
            featuredHealthSubtitle: "Hastaneler, klinikler ve nöbetçi eczaneler.",
            allHealthButton: "Tüm Sağlık Hizmetleri",
        },

        // FOOTER (Footer.jsx)
        footer: {
            description: 'Kuşadası\'nın en kapsamlı gezi, yeme-içme, alışveriş ve sağlık rehberi.',
            explore: 'Keşfet',
            company: 'Şirket',
            about: 'Hakkımızda',
            contact: 'İletişim',
            privacy: 'Gizlilik Politikası',
            terms: 'Kullanım Şartları',
            address: 'Kuşadası, Aydın, Türkiye',
            copyrightText: 'Tüm hakları saklıdır.',
        },
        
        // SAYFA ÖZELİ ANAHTARLAR (Sadece başlık ve butonlar kaldı)
        restaurants: {
            title: 'Kuşadası Restoran Rehberi',
            noResults: 'Aradığınız kriterlere uygun sonuç bulunamadı.',
            mapButton: 'Haritada Görüntüle', 
        },
        places: {
            mapButton: 'Haritada Görüntüle', 
        },
        shopping: {
            title: 'Kuşadası Alışveriş Rehberi',
            mapButton: 'Haritada Görüntüle', 
        },
        health: {
            title: 'Kuşadası Sağlık Hizmetleri',
            mapButton: 'Haritada Görüntüle', 
        },
    }
};
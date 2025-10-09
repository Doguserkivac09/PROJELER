const RESTAURANTS_DATA = [
  {
    id: 1,
    name: "Kuşadası Deniz Ürünleri",
    category: "Restoran",
    cuisine: "Deniz Ürünleri, Akdeniz",
    description: "Taze deniz ürünleri ve muhteşem gün batımı manzarası.",
    rating: 4.8,
    // **Harita ve Konum için Hayati Bilgiler**
    latitude: 37.8548, // Enlem
    longitude: 27.2628, // Boylam
    
    // **İletişim ve Gelir Modeli için Bilgiler**
    address: "Kordon Caddesi No:10, Kuşadası",
    phone: "+90 5XX XXX XX 01",
    reservationLink: "https://partnerrezervasyon.com/kusadasi-deniz", // Burası Komisyon bağlantınız olacak!
    premium: true, // Listede üstte yer alsın mı?
    tags: ["Lüks", "Manzaralı", "Rezervasyon Gerekli"],
    imageUrl: "/images/deniz-urunleri.jpg",
  },
  {
    id: 2,
    name: "Tarihi Köfteci",
    category: "Restoran",
    cuisine: "Türk Mutfağı, Köfte",
    description: "Kuşadası'nın en eski ve popüler köftecisi. Hızlı ve lezzetli.",
    rating: 4.5,
    latitude: 37.8570,
    longitude: 27.2580,
    address: "Ana Çarşı No:5",
    phone: "+90 5XX XXX XX 02",
    reservationLink: null, // Rezervasyon sistemi yoksa null bırakılır
    premium: false,
    tags: ["Ekonomik", "Yerel Lezzet", "Aile"],
    imageUrl: "/images/kofteci.jpg",
  }
];

export default RESTAURANTS_DATA;
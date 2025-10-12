export const MOCK_LISTINGS = [
  {
    category: "restaurants",
    slug: "kazm-usta",
    name: { tr: "Kazım Usta", en: "Kazim Usta" },
    description: { tr: "Meşhur kebapçı.", en: "Famous kebab restaurant." },
    address: "İstanbul, Kadıköy",
    contact: "+90 555 123 45 67",
    website: "https://kazimusta.com",
    imageUrl: "https://placehold.co/600x400/ff9800/fff?text=Kazım+Usta",
    rating: 4.8,
    premium: true,
    details: {
      hours: { tr: "09:00 - 23:00", en: "09:00 AM - 11:00 PM" },
      tags: ["kebap", "lahmacun", "geleneksel"],
      reservation: true,
      reviews: 142,
      photos: [
        "https://placehold.co/600x400/ef5350/fff?text=Kebap",
        "https://placehold.co/600x400/fff176/222?text=Restoran+İçi"
      ]
    }
  },
  {
    category: "places",
    slug: "galata-kulesi",
    name: { tr: "Galata Kulesi", en: "Galata Tower" },
    description: { tr: "İstanbul'un simgesi tarihi kule.", en: "Historic tower and symbol of Istanbul." },
    address: "Beyoğlu, İstanbul",
    contact: "",
    website: "https://galatakulesi.com",
    imageUrl: "https://placehold.co/600x400/2196f3/fff?text=Galata+Kulesi",
    rating: 4.5,
    premium: false,
    details: {
      hours: { tr: "08:30 - 23:00", en: "08:30 AM - 11:00 PM" },
      tags: ["tarihi", "manzara"],
      entryFee: { tr: "150 TL", en: "150 TRY" },
      reviews: 320,
      photos: [
        "https://placehold.co/600x400/00bcd4/fff?text=Galata+Kulesi+1",
        "https://placehold.co/600x400/ab47bc/fff?text=Galata+Kulesi+2"
      ]
    }
  },
  {
    category: "health",
    slug: "acibadem-hastanesi",
    name: { tr: "Acıbadem Hastanesi", en: "Acibadem Hospital" },
    description: { tr: "Özel hastane, saç ekim ve estetik.", en: "Private hospital, hair transplant and aesthetics." },
    address: "Kadıköy, İstanbul",
    contact: "+90 555 987 65 43",
    website: "https://acibadem.com",
    imageUrl: "https://placehold.co/600x400/43a047/fff?text=Acıbadem+Hastanesi",
    rating: 4.9,
    premium: true,
    details: {
      hours: { tr: "24 Saat Açık", en: "Open 24 hours" },
      tags: ["saç ekim", "estetik", "özel"],
      reservation: false,
      reviews: 58,
      photos: [
        "https://placehold.co/600x400/43a047/fff?text=Hastane",
        "https://placehold.co/600x400/ff7043/fff?text=Estetik"
      ]
    }
  }
];

export const featuredRestaurants = MOCK_LISTINGS.filter(i => i.category === "restaurants");
export const featuredPlaces = MOCK_LISTINGS.filter(i => i.category === "places");
export const featuredShopping = [];
export const featuredHealth = MOCK_LISTINGS.filter(i => i.category === "health");
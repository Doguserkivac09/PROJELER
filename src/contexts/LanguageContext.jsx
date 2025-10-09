import React, { createContext, useState, useContext } from 'react';
import { translations, defaultLang } from '../localization/i18n';

// 1. Context'i oluştur
const LanguageContext = createContext();

// 2. Özel Hook (Kolay kullanım için)
export const useLanguage = () => useContext(LanguageContext);

// 3. Context Sağlayıcısı (Provider)
export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(defaultLang);



  // Çeviri fonksiyonu
  const translate = (keyPath) => {
    // Örn: keyPath = "navbar.restaurants"
    const keys = keyPath.split('.');
    let value = translations[lang];

    for (const key of keys) {
      if (!value || !value[key]) return keyPath; // Çeviri yoksa keyPath'i döndür
      value = value[key];
    }
    return value;
  };
  
  // Dili değiştirme fonksiyonu
  const changeLanguage = (newLang) => {
    if (translations[newLang]) {
      setLang(newLang);
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, translate }}>
      {children}
    </LanguageContext.Provider>
  );
};
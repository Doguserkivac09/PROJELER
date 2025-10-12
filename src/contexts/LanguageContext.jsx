import React, { createContext, useState, useContext } from "react";
import { translations, defaultLang } from "../localization/i18n";

// 1. Context oluşturuluyor
const LanguageContext = createContext();

// 2. Hook: Kolay erişim için
export const useLanguage = () => useContext(LanguageContext);

// 3. Provider: Uygulamayı saran context
export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(defaultLang);

  // Çeviri fonksiyonu. Eksik/boş durumlarda fallback ile çalışır.
  const translate = (keyPath) => {
    if (!keyPath) return ""; // Anahtar yoksa boş döndür
    const keys = keyPath.split(".");
    let value = translations?.[lang];
    for (const key of keys) {
      if (!value || typeof value !== "object" || !(key in value)) return keyPath;
      value = value[key];
    }
    // Son değer string mi? değilse yine anahtarı döndür
    return typeof value === "string" ? value : keyPath;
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
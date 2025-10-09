import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
// İkonlar için basit bir paket kullanalım (örn: Lucide-React'ten örnekler)
import { MapPin, Mail, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
    const { translate } = useLanguage();

    const currentYear = new Date().getFullYear();

    // Footer linkleri ve kategoriler
    const footerSections = [
        {
            titleKey: 'footer.explore',
            links: [
                { key: 'navbar.restaurants', path: '/restaurants' },
                { key: 'navbar.places', path: '/places' },
                { key: 'navbar.shopping', path: '/shopping' },
                { key: 'navbar.health', path: '/health' },
            ],
        },
        {
            titleKey: 'footer.company',
            links: [
                { key: 'footer.about', path: '/about' },
                { key: 'footer.contact', path: '/contact' },
                { key: 'footer.privacy', path: '/privacy' },
                { key: 'footer.terms', path: '/terms' },
            ],
        },
    ];

    return (
        <footer className="bg-gray-900 text-white mt-12 pt-12 border-t border-indigo-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pb-10">

                    {/* 1. Şirket Bilgisi ve Logo */}
                    <div className="md:col-span-2 space-y-4">
                        <h4 className="text-2xl font-bold text-indigo-400">
                            KUŞADASI REHBERİ
                        </h4>
                        <p className="text-gray-400 text-sm">
                            {translate('footer.description')} 
                            {/* Örn: Kuşadası'nın en kapsamlı gezi, yeme-içme, alışveriş ve sağlık rehberi. */}
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-indigo-400 transition duration-150">
                                <Instagram size={24} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-indigo-400 transition duration-150">
                                <Facebook size={24} />
                            </a>
                        </div>
                    </div>

                    {/* 2. Navigasyon Linkleri */}
                    {footerSections.map(section => (
                        <div key={section.titleKey}>
                            <h5 className="text-lg font-semibold mb-4 text-white border-b border-indigo-500 pb-1">
                                {translate(section.titleKey)}
                            </h5>
                            <ul className="space-y-2">
                                {section.links.map(link => (
                                    <li key={link.key}>
                                        <a 
                                            href={link.path} 
                                            className="text-gray-400 hover:text-indigo-300 text-sm transition duration-150"
                                        >
                                            {translate(link.key)}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* 3. İletişim */}
                    <div>
                        <h5 className="text-lg font-semibold mb-4 text-white border-b border-indigo-500 pb-1">
                            {translate('footer.contact')}
                        </h5>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li className="flex items-center">
                                <MapPin size={18} className="mr-3 flex-shrink-0 text-indigo-400" />
                                <span>{translate('footer.address')}</span>
                            </li>
                            <li className="flex items-center">
                                <Mail size={18} className="mr-3 flex-shrink-0 text-indigo-400" />
                                <span>info@kusadasirehberi.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Telif Hakkı (Copyright) */}
                <div className="border-t border-gray-800 py-6 text-center text-gray-500 text-sm">
                    &copy; {currentYear} {translate('footer.copyrightText')}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
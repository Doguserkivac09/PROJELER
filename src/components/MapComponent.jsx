// src/components/MapComponent.jsx
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'; 
// Çoklu Dil desteği için useLanguage hook'unu dahil ediyoruz
import { useLanguage } from '../contexts/LanguageContext'; 

// Leaflet'in varsayılan ikonunu düzeltme (React-Leaflet için yaygın bir gereksinim)
// Bu kısım genellikle dosyanın en üstünde, diğer import'lardan sonra kalır.
import L from 'leaflet';
delete L.Icon.Default.prototype._geticonUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});


// Bileşen artık haritada gösterilecek veriyi (data) prop olarak alıyor
const MapComponent = ({ data }) => {
  // Çoklu dil hook'unu kullanıma alıyoruz
  const { translate } = useLanguage(); 
  
  // Kuşadası merkez koordinatları (Harita buraya odaklanacak)
  const KUŞADASI_CENTER = [37.8579, 27.2625]; 
  const ZOOM_LEVEL = 13; 

  return (
    <MapContainer 
      center={KUŞADASI_CENTER} 
      zoom={ZOOM_LEVEL} 
      style={{ height: '500px', width: '100%' }}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Verideki her bir işletme için bir Marker oluşturuyoruz */}
      {/* data dizisi hem var mı hem de içinde eleman var mı kontrol ediyoruz */}
      {data && data.map((item) => (
        // latitude ve longitude kontrolü önemlidir
        (item.latitude && item.longitude) && (
          <Marker 
            key={item.id} 
            position={[item.latitude, item.longitude]}
          >
            <Popup>
              <div className="font-bold">{item.name}</div>
              <div className="text-sm text-gray-600 mb-2">{item.description}</div>
              
              {/* Rezervasyon Butonu ve Çevirisi */}
              {item.reservationLink ? (
                <a 
                  href={item.reservationLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-500 hover:underline mt-1 block font-medium"
                >
                  {/* card.reserve anahtarı kullanılarak çeviri yapıldı */}
                  {translate('card.reserve')}
                </a>
              ) : (
                <div className="text-gray-500 text-xs">
                  {/* card.noReserve anahtarı kullanılarak çeviri yapıldı */}
                  {translate('card.noReserve')}
                </div>
              )}
            </Popup>
          </Marker>
        )
      ))}
    </MapContainer>
  );
};

export default MapComponent;
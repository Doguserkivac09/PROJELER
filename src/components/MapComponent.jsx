import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLanguage } from "../contexts/LanguageContext";
import L from "leaflet";

// Leaflet marker ikon düzeltmesi
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

const MapComponent = ({ listings }) => {
  const { translate } = useLanguage();
  const CENTER = [37.8579, 27.2625];
  const ZOOM = 13;

  return (
    <MapContainer center={CENTER} zoom={ZOOM} style={{ height: "500px", width: "100%" }} scrollWheelZoom={false}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {Array.isArray(listings) &&
        listings.map((item, idx) =>
          item.latitude && item.longitude ? (
            <Marker key={item.id || idx} position={[item.latitude, item.longitude]}>
              <Popup>
                <div className="font-bold">{item.name?.tr || item.name}</div>
                <div className="text-sm text-gray-600 mb-2">{item.description?.tr || item.description}</div>
                {item.reservationLink ? (
                  <a
                    href={item.reservationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline mt-1 block font-medium"
                  >
                    {translate("card.reserve") || "Rezervasyon"}
                  </a>
                ) : (
                  <div className="text-gray-500 text-xs">
                    {translate("card.noReserve") || "Rezervasyon gerekmiyor."}
                  </div>
                )}
              </Popup>
            </Marker>
          ) : null
        )}
    </MapContainer>
  );
};

export default MapComponent;
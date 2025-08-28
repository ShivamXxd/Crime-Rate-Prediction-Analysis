import { MapContainer, TileLayer, CircleMarker, Popup, useMap, GeoJSON } from "react-leaflet";
import { useEffect, useState } from "react";
import { useCrimeType } from "../context/CrimeTypeContext";
import { useSearchInput } from "../context/SearchInputContext";

function CrimeMap({ data }) {
  const { crimeType } = useCrimeType();
  const { searchInput, zoomTrigger, searchTrigger } = useSearchInput();
  const typeKey = crimeType.toUpperCase();
  const [zoomDistrict, setZoomDistrict] = useState(null);

  const MapUpdater = ({ district }) => {
    const map = useMap();

    useEffect(() => {
      if (!district) return;
      const long = district.longitude;
      const lat = district.latitude;
      map.setView([lat, long], 7);
    }, []);

    return null;
  };

  useEffect(() => {
    if (!searchInput) return;
    const district = data.find((d) => d.DISTRICT.toLowerCase() === searchInput.toLowerCase());
    if (district) setZoomDistrict(district);
    else {
      setZoomDistrict("");
      return;
    }
  }, [zoomTrigger, searchTrigger]);

  const values = data.map((d) => d[typeKey] || 0).sort((a, b) => a - b);

  const getPercentile = (value) => {
    const idx = values.findIndex((v) => v >= value);
    if (idx === -1) return 100;
    return (idx / values.length) * 100;
  };

  const getColor = (value) => {
    const perc = getPercentile(value);
    if (perc <= 20) return "green";
    if (perc <= 40) return "yellowgreen";
    if (perc <= 60) return "yellow";
    if (perc <= 80) return "orange";
    if (perc <= 90) return "red";
    return "darkred";
  };

  const getRadius = (value) => {
    const minRadius = 5;
    const maxRadius = 12;
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    if (maxVal === minVal) return minRadius;
    return ((value - minVal) / (maxVal - minVal)) * (maxRadius - minRadius) + minRadius;
  };

  return (
    <div style={{ height: "580px", width: "1100px" }}>
      <MapContainer center={[20.5937, 78.9629]} zoom={5} minZoom={5} maxZoom={10} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
        {searchTrigger && <MapUpdater district={zoomDistrict} />}

        {data.map((district, idx) => (
          <CircleMarker
            key={idx}
            center={[district.latitude, district.longitude]}
            pathOptions={{
              color: getColor(district[typeKey]),
              fillColor: getColor(district[typeKey]),
              fillOpacity: 0.6,
            }}
            radius={getRadius(district[typeKey])}>
            <Popup>
              <strong>
                {district.DISTRICT}, {district["STATE/UT"]}
              </strong>
              <br />
              {typeKey}: {district[typeKey]}
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}

export default CrimeMap;

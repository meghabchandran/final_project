import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { LocateFixed, Loader2, MapPin } from "lucide-react";

const pin = L.divIcon({
  className: "",
  html: '<div style="width:22px;height:22px;border-radius:50%;background:#dc2626;border:4px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.4)"></div>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

function Recenter({ position }) {
  const map = useMap();
  useEffect(() => {
    map.setView(position, 17);
  }, [map, position]);
  return null;
}

export default function LocationPicker({ onChange }) {
  const [position, setPosition] = useState(null);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const locate = () => {
    if (!navigator.geolocation) {
      setError("This browser can't share your location.");
      return;
    }
    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPosition([coords.latitude, coords.longitude]);
        setLoading(false);
      },
      () => {
        setError("Couldn't get your location. Allow location access and try again.");
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Fetch the location as soon as the report form opens
  useEffect(() => {
    locate();
  }, []);

  // Turn the pin position into an address
  useEffect(() => {
    if (!position) return;
    const [latitude, longitude] = position;
    const controller = new AbortController();

    const send = (text) => {
      setAddress(text);
      onChange?.({ latitude, longitude, address: text });
    };
    const fallback = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
    send(fallback);

    fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
      { signal: controller.signal }
    )
      .then((response) => response.json())
      .then((data) => send(data.display_name || fallback))
      .catch(() => {});

    return () => controller.abort();
  }, [position]);

  return (
    <div className="space-y-3">
      <button type="button" onClick={locate} disabled={loading} className="soft-button w-full">
        {loading ? <Loader2 size={18} className="animate-spin" /> : <LocateFixed size={18} />}
        {loading ? "Finding you..." : position ? "Update my location" : "Use my current location"}
      </button>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {position && (
        <>
          <div className="relative z-0 h-64 overflow-hidden rounded-xl border border-pale-sky-200">
            <MapContainer center={position} zoom={17} className="h-full w-full">
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Recenter position={position} />
              <Marker
                position={position}
                icon={pin}
                draggable
                eventHandlers={{
                  dragend: (event) => {
                    const { lat, lng } = event.target.getLatLng();
                    setPosition([lat, lng]);
                  },
                }}
              />
            </MapContainer>
          </div>

          <p className="flex items-start gap-2 text-sm text-slate-600">
            <MapPin size={17} className="mt-0.5 shrink-0 text-red-600" />
            {address}
          </p>
          <p className="text-xs text-slate-400">Drag the pin if it isn't exactly right.</p>
        </>
      )}
    </div>
  );
}
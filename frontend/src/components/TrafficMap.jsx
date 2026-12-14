
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'

// Fix default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

function TrafficMap() {
  const trafficLocations = [
    {
      name: 'Kochi - MG Road',
      position: [9.9816, 76.2999],
      status: 'Heavy Traffic',
    },
    {
      name: 'Edappally Junction',
      position: [10.0261, 76.3080],
      status: 'Moderate Traffic',
    },
    {
      name: 'Vyttila Junction',
      position: [9.9674, 76.3188],
      status: 'Heavy Traffic',
    },
    {
      name: 'Kaloor Junction',
      position: [9.9955, 76.2910],
      status: 'Free Flow',
    },
  ]

  return (
    <div style={{ width: '100%', height: '450px', position: 'relative', zIndex: 0 }}>
     <MapContainer
  center={[9.9816, 76.2999]}
  zoom={12}
  scrollWheelZoom={true}
  style={{ height: '450px', width: '100%' }}
>
       <TileLayer
             attribution='&copy; OpenStreetMap contributors'
             url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
             maxZoom={19}
      />

        {trafficLocations.map((location, index) => (
          <Marker key={index} position={location.position}>
            <Popup>
              <strong>{location.name}</strong>
              <br />
              Traffic Status: {location.status}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default TrafficMap

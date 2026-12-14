
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import { MapPin, Radio } from 'lucide-react'

function TrafficMap() {
  const trafficLocations = [
    {
      name: 'Kochi - MG Road',
      position: [9.9816, 76.2999],
      status: 'Heavy Traffic',
      color: '#dc2626',
    },
    {
      name: 'Edappally Junction',
      position: [10.0261, 76.3080],
      status: 'Moderate Traffic',
      color: '#eab308',
    },
    {
      name: 'Vyttila Junction',
      position: [9.9674, 76.3188],
      status: 'Heavy Traffic',
      color: '#dc2626',
    },
    {
      name: 'Kaloor Junction',
      position: [9.9955, 76.2910],
      status: 'Free Flow',
      color: '#16a34a',
    },
  ]

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-pale-sky-200 bg-white shadow-sm">

      {/* Map Information Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 md:px-5 py-4 bg-white border-b border-pale-sky-100">

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pale-sky-100 text-pale-sky-700 flex items-center justify-center">
            <MapPin size={21} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-pale-sky-950">
              Kochi Traffic Network
            </h3>
            <p className="text-xs text-pale-sky-500 mt-1">
              Monitoring 4 important junctions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-green-50 border border-green-100 rounded-lg px-3 py-2 w-fit">
          <Radio size={15} className="text-green-600" />
          <span className="text-xs font-semibold text-green-700">
            Monitoring View
          </span>
        </div>

      </div>

      {/* Map */}
      <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[450px] z-0">

        <MapContainer
          center={[9.9816, 76.2999]}
          zoom={12}
          scrollWheelZoom={true}
          className="w-full h-full"
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />

          {trafficLocations.map((location) => (
            <CircleMarker
              key={location.name}
              center={location.position}
              radius={10}
              pathOptions={{
                color: '#ffffff',
                weight: 3,
                fillColor: location.color,
                fillOpacity: 1,
              }}
            >
              <Popup>
                <div style={{ minWidth: '150px', padding: '4px' }}>
                  <strong style={{ color: '#0e1825', fontSize: '14px' }}>
                    {location.name}
                  </strong>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                    marginTop: '9px',
                    fontSize: '12px',
                  }}>
                    <span style={{
                      width: '9px',
                      height: '9px',
                      borderRadius: '50%',
                      backgroundColor: location.color,
                      display: 'inline-block',
                    }} />

                    <span style={{ color: location.color, fontWeight: 600 }}>
                      {location.status}
                    </span>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>

      </div>

      {/* Map Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 md:px-5 py-4 bg-pale-sky-50 border-t border-pale-sky-100">

        <div className="flex flex-wrap items-center gap-4">

          <span className="flex items-center gap-2 text-xs font-medium text-pale-sky-700">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
            Free Flow
          </span>

          <span className="flex items-center gap-2 text-xs font-medium text-pale-sky-700">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            Moderate
          </span>

          <span className="flex items-center gap-2 text-xs font-medium text-pale-sky-700">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
            Heavy
          </span>

        </div>

        <span className="text-[10px] text-pale-sky-400">
          OpenStreetMap · Sample traffic data
        </span>

      </div>
    </div>
  )
}

export default TrafficMap

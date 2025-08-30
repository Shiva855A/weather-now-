
import React from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'

export default function MapView({place}){
  if(!place) return null
  const center = [place.lat, place.lon]
  return (
    <div className="rounded-3xl overflow-hidden border border-slate-700 shadow-soft">
      <MapContainer center={center} zoom={9} style={{height:'300px', width:'100%'}} scrollWheelZoom={false}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors" />
        <CircleMarker center={center} radius={8}>
          <Popup>{place.name}{place.admin1?`, ${place.admin1}`:''}, {place.country}</Popup>
        </CircleMarker>
      </MapContainer>
    </div>
  )
}

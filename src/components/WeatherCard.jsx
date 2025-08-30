
import React from 'react'
import { WEATHER_CODE } from '../lib/api'

function windDir(deg){
  const dirs = ['N','NE','E','SE','S','SW','W','NW']
  return dirs[Math.round(deg/45) % 8]
}

export default function WeatherCard({place, data}){
  if(!data?.current) return null
  const c = data.current
  const wc = WEATHER_CODE[c.weather_code] || {label:'—', emoji:'❔'}
  return (
    <div className="rounded-3xl bg-slate-900/60 border border-slate-700 p-6 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">{place.name}{place.admin1?`, ${place.admin1}`:''}</h2>
          <p className="text-slate-400 text-sm">{place.country}</p>
        </div>
        <div className="text-5xl">{wc.emoji}</div>
      </div>
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
        <Stat label="Temp" value={`${c.temperature_2m}°C`} />
        <Stat label="Feels" value={`${c.apparent_temperature}°C`} />
        <Stat label="Humidity" value={`${c.relative_humidity_2m}%`} />
        <Stat label="Wind" value={`${c.wind_speed_10m} km/h ${windDir(c.wind_direction_10m)}`} />
      </div>
      <div className="mt-3 text-slate-300">{wc.label}</div>
    </div>
  )
}

function Stat({label, value}){
  return (
    <div className="rounded-2xl bg-slate-800/60 border border-slate-700 p-3">
      <div className="text-slate-400">{label}</div>
      <div className="text-lg">{value}</div>
    </div>
  )
}


import React, { useMemo } from 'react'

// Minimal SVG sparkline for next 24 hours
export default function HourlyChart({hourly}){
  if(!hourly?.time) return null
  const hours = hourly.time.slice(0,24)
  const temps = hourly.temperature_2m.slice(0,24)
  const precip = hourly.precipitation_probability?.slice(0,24) || []

  const [minT, maxT] = [Math.min(...temps), Math.max(...temps)]
  const points = temps.map((t,i)=>{
    const x = (i/(temps.length-1))*100
    const y = 100 - ((t - minT)/(maxT - minT || 1))*100
    return `${x},${y}`
  }).join(' ')

  return (
    <div className="rounded-3xl bg-slate-900/60 border border-slate-700 p-4 shadow-soft">
      <div className="mb-2 text-sm text-slate-300">Next 24 hours</div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <svg viewBox="0 0 100 100" className="w-full h-28">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              points={points}
            />
          </svg>
          <div className="mt-1 text-xs text-slate-400">
            Temp range {minT.toFixed(0)}°–{maxT.toFixed(0)}°C
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-400 mb-1">Precipitation probability</div>
          <div className="flex items-end gap-1 h-24">
            {precip.slice(0,24).map((p,i)=>(
              <div key={i} className="bg-slate-400/60 w-1.5 rounded-t" style={{height:`${(p||0)}%`}} title={`${p||0}%`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

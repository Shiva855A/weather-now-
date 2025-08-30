
import React, { useState, useEffect, useMemo } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import HourlyChart from './components/HourlyChart'
import MapView from './components/MapView'
import { fetchWeather } from './lib/api'

const BG = {
  day: 'from-indigo-500 via-sky-500 to-emerald-500',
  night: 'from-slate-800 via-slate-900 to-black'
}

export default function App(){
  const [place, setPlace] = useState(null)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(()=>{
    if(!place) return
    (async()=>{
      try{
        setLoading(true); setError(null); setData(null)
        const d = await fetchWeather({lat: place.lat, lon: place.lon})
        setData(d)
      }catch(e){
        setError(e.message)
      }finally{
        setLoading(false)
      }
    })()
  },[place])

  const isDay = data?.current?.is_day === 1

  return (
    <div className={
      `min-h-screen weather-gradient bg-gradient-to-br ${isDay?BG.day:BG.night}`
    }>
      <div className="mx-auto max-w-6xl p-4 sm:p-8">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl sm:text-3xl font-bold">Weather Now Pro</h1>
          <a className="text-sm text-slate-200/90 hover:underline" href="https://open-meteo.com/" target="_blank" rel="noreferrer">Powered by Open‑Meteo</a>
        </header>

        <div className="mt-6 grid gap-6 md:grid-cols-[320px,1fr]">
          {/* Sidebar */}
          <aside className="space-y-4">
            <SearchBar onSelect={setPlace} />
            <div className="rounded-2xl bg-slate-900/60 border border-slate-700 p-4 text-sm text-slate-300">
              <p className="font-medium mb-1">How to use</p>
              <ol className="list-decimal ml-4 space-y-1">
                <li>Search a city.</li>
                <li>Select from suggestions.</li>
                <li>See current weather + next 24h chart.</li>
              </ol>
            </div>
          </aside>

          {/* Main content */}
          <main className="space-y-6">
            {loading && <div className="rounded-3xl bg-slate-900/60 border border-slate-700 p-6">Loading weather…</div>}
            {error && <div className="rounded-3xl bg-rose-950/60 border border-rose-700 p-6 text-rose-200">Error: {error}</div>}
            {!place && <div className="rounded-3xl bg-slate-900/50 border border-slate-700 p-6 text-slate-300">Search for a city to get started.</div>}
            {place && data && (
              <>
                <WeatherCard place={place} data={data} />
                <HourlyChart hourly={data.hourly} />
                <MapView place={place} />
              </>
            )}
          </main>
        </div>

        <footer className="mt-10 text-xs text-slate-300/80">
          Built for the Aganitha internship challenge – by You ✨
        </footer>
      </div>
    </div>
  )
}

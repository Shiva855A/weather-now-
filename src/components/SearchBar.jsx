
import React, { useState, useEffect } from 'react'
import { searchPlaces } from '../lib/api'

export default function SearchBar({onSelect}){
  const [q, setQ] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(()=>{
    if(!q){ setResults([]); return }
    const t = setTimeout(async ()=>{
      try{
        setLoading(true); setError(null)
        const r = await searchPlaces(q, {count:6})
        setResults(r)
      }catch(e){
        setError(e.message)
      }finally{
        setLoading(false)
      }
    }, 300)
    return ()=>clearTimeout(t)
  },[q])

  return (
    <div className="relative">
      <label className="text-sm text-slate-300">Search city</label>
      <input
        className="mt-1 w-full rounded-2xl bg-slate-900/60 border border-slate-700 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="e.g., Hyderabad, London, Tokyo..."
        value={q}
        onChange={e=>setQ(e.target.value)}
      />
      {loading && <div className="absolute right-3 top-10 text-xs text-slate-400">Loading…</div>}
      {error && <div className="mt-2 text-xs text-rose-400">{error}</div>}
      {results.length>0 && (
        <ul className="absolute z-10 mt-2 w-full rounded-xl bg-slate-900/95 border border-slate-700 shadow-soft max-h-72 overflow-auto">
          {results.map(r=>(
            <li key={r.id}>
              <button onClick={()=>{onSelect(r); setQ(''); setResults([])}} className="w-full text-left px-4 py-2 hover:bg-slate-800">
                {r.name}{r.admin1?`, ${r.admin1}`:''}, {r.country}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

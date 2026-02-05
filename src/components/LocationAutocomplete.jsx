"use client";

import { useEffect, useRef, useState } from 'react';

export default function LocationAutocomplete({ id, label, placeholder, value, onSelect }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  useEffect(() => {
    if (!query || query.length < 3) {
      setResults([]);
      return;
    }
    setLoading(true);
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(query)}`;
        const res = await fetch(url, { signal: ctrl.signal, headers: { 'Accept': 'application/json' } });
        const data = await res.json();
        const mapped = (data || []).map((d) => ({
          name: d.display_name,
          lat: parseFloat(d.lat),
          lng: parseFloat(d.lon),
        }));
        setResults(mapped);
      } catch (_) {
        // ignore network errors; keep list empty
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [query]);

  const selectedLabel = value?.name || '';

  return (
    <div className="field autocomplete" ref={containerRef}>
      {label ? <label htmlFor={id}>{label}</label> : null}
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        value={open ? query : (selectedLabel || query)}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
        onFocus={() => { setOpen(true); if (!query) setQuery(selectedLabel); }}
      />
      {open && (loading || results.length > 0) && (
        <div className="suggestions">
          {loading && <div className="suggestion muted">Searching…</div>}
          {!loading && results.map((r, i) => (
            <button
              type="button"
              className="suggestion"
              key={i}
              onClick={() => { onSelect(r); setOpen(false); setQuery(''); }}
            >{r.name}</button>
          ))}
          {!loading && results.length === 0 && query && (
            <div className="suggestion muted">No results</div>
          )}
        </div>
      )}
    </div>
  );
}

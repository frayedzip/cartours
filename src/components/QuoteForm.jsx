"use client";

import { useEffect, useMemo, useState } from 'react';
import LocationAutocomplete from '@/src/components/LocationAutocomplete';

export default function QuoteForm({ locations, onQuote }) {
  const [fromLoc, setFromLoc] = useState(null);
  const [toLoc, setToLoc] = useState(null);
  const [pickupDate, setPickupDate] = useState('');
  const [pickupClock, setPickupClock] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [roundTrip, setRoundTrip] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const sameByName = fromLoc && toLoc && fromLoc.name.trim().toLowerCase() === toLoc.name.trim().toLowerCase();
    const sameByCoords = fromLoc && toLoc && Math.abs(fromLoc.lat - toLoc.lat) < 1e-4 && Math.abs(fromLoc.lng - toLoc.lng) < 1e-4;
    if (sameByName || sameByCoords) setError('Pickup and destination must be different.');
    else setError('');
  }, [fromLoc, toLoc]);

  const haveFrom = !!fromLoc;
  const haveTo = !!toLoc;
  const hasWhen = !!pickupDate && !!pickupClock;
  const canSubmit = useMemo(() => haveFrom && haveTo && hasWhen && Number(passengers) >= 1 && !error, [haveFrom, haveTo, hasWhen, passengers, error]);

  const onSwap = () => {
    setFromLoc(toLoc);
    setToLoc(fromLoc);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    await new Promise((res) => setTimeout(res, 500));
    const pickupTimeIso = new Date(`${pickupDate}T${pickupClock}`).toISOString();
    onQuote({ from: fromLoc, to: toLoc, pickupTime: pickupTimeIso, passengers: Number(passengers), roundTrip });
    setLoading(false);
  };

  return (
    <form className="card search" onSubmit={handleSubmit} aria-label="Quote search form">
      <LocationAutocomplete
        id="pickupAuto"
        label="Pickup"
        placeholder="Enter pickup address…"
        value={fromLoc}
        onSelect={(loc) => { setFromLoc(loc); }}
      />

      <button className="swap" type="button" aria-label="Swap pickup and destination" onClick={onSwap}>
        ↔
      </button>

      <LocationAutocomplete
        id="destinationAuto"
        label="Destination"
        placeholder="Enter destination address…"
        value={toLoc}
        onSelect={(loc) => { setToLoc(loc); }}
      />

      <div className="field field--date">
        <label htmlFor="pickupDate">Pickup date</label>
        <input
          id="pickupDate"
          type="date"
          value={pickupDate}
          onChange={(e) => setPickupDate(e.target.value)}
          required
        />
      </div>

      <div className="field field--clock">
        <label htmlFor="pickupClock">Pickup time</label>
        <input
          id="pickupClock"
          type="time"
          value={pickupClock}
          onChange={(e) => setPickupClock(e.target.value)}
          required
        />
      </div>

      <div className="field field--pax">
        <label htmlFor="passengers">Passengers</label>
        <input
          id="passengers"
          type="number"
          min={1}
          max={8}
          step={1}
          value={passengers}
          onChange={(e) => setPassengers(e.target.value)}
          required
        />
      </div>

      <div className="field field--return">
        <label htmlFor="returnTrip" style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600 }}>
          <input
            id="returnTrip"
            type="checkbox"
            checked={roundTrip}
            onChange={(e) => setRoundTrip(e.target.checked)}
          />
          Return trip
        </label>
      </div>

      {error && <div className="error" role="alert">{error}</div>}

      <button className="btn primary" type="submit" disabled={!canSubmit || loading}>
        {loading ? 'Calculating…' : 'Get Quote'}
      </button>
    </form>
  );
}

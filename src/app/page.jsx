"use client";

import Hero from '@/src/components/Hero';
import QuoteForm from '@/src/components/QuoteForm';
import Results from '@/src/components/Results';
import data from '@/src/data/routes.json';
import { getQuote } from '@/src/utils/pricing';
import { useMemo, useState } from 'react';

export default function Page() {
  const locations = useMemo(() => data.locations, []);
  const [fromLoc, setFromLoc] = useState(null);
  const [toLoc, setToLoc] = useState(null);
  const [quote, setQuote] = useState(null);
  const [pickupTime, setPickupTime] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [roundTrip, setRoundTrip] = useState(false);

  const handleQuote = ({ from, to, pickupTime, passengers, roundTrip }) => {
    const q = getQuote({ from, to, passengers, roundTrip, data });
    setFromLoc(from || null);
    setToLoc(to || null);
    setQuote(q);
    setPickupTime(pickupTime);
    setPassengers(passengers);
    setRoundTrip(roundTrip);
    // Scroll to results after state updates paint
    setTimeout(() => {
      const el = document.getElementById('results');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const from = fromLoc;
  const to = toLoc;

  return (
    <main>
      <Hero />
      <div className="container">
        <div className="search-wrap">
          <QuoteForm locations={locations} onQuote={handleQuote} />
        </div>
      </div>
      <div className="container">
        <Results visible={!!quote} from={from} to={to} quote={quote} pickupTime={pickupTime} passengers={passengers} roundTrip={roundTrip} />
      </div>
    </main>
  );
}

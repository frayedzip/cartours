import dynamic from 'next/dynamic';
import CabCard from '@/src/components/CabCard';

const MapPreview = dynamic(() => import('@/src/components/MapPreview'), { ssr: false });

export default function Results({ visible, from, to, quote, pickupTime, passengers, roundTrip }) {
  if (!visible || !from || !to || !quote) return null;
  return (
    <section id="results" className="results" aria-live="polite">
      <div className="results__grid">
        <div className="card map-card">
          <h3>Route Preview</h3>
          {pickupTime && (
            <p className="meta" style={{ margin: '6px 8px 12px' }}>
              Pickup at {new Date(pickupTime).toLocaleString()} · {passengers} passenger{Number(passengers) === 1 ? '' : 's'}{roundTrip ? ' · Return trip' : ''}
            </p>
          )}
          <MapPreview from={from} to={to} />
        </div>
        <div className="cab-list">
          {quote.cabQuotes.length === 0 ? (
            <div className="card" style={{ padding: 16 }}>
              <p className="meta">No vehicles available for this passenger count.</p>
            </div>
          ) : (
            quote.cabQuotes.map((c) => (
              <CabCard
                key={c.cabTypeId}
                imageUrl={c.imageUrl}
                name={c.name}
                subtitle={c.subtitle}
                price={c.price}
                currency={quote.currency}
                isFixedRoute={quote.isFixedRoute}
                distanceKm={quote.distanceKm}
                roundTrip={roundTrip}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}

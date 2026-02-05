export default function CabCard({ imageUrl, name, subtitle, price, currency, isFixedRoute, distanceKm, roundTrip }) {
  const onBook = () => {
    alert('Booking coming soon');
  };
  return (
    <div className="card cab">
      <img className="cab__image" src={imageUrl} alt="Cab type" />
      <div className="cab__body">
        <div className="cab__title">
          <h4>{name}</h4>
          <span className="price">{currency} {price}</span>
        </div>
        <p className="subtitle">{subtitle}</p>
        <p className="meta">{isFixedRoute ? 'Fixed route fare' : 'Price breakdown: Base + distance'}{roundTrip ? ' · Return trip' : ''}</p>
        <p className="meta">Distance: {distanceKm.toFixed(1)} km</p>
        <button className="btn" onClick={onBook}>Book</button>
      </div>
    </div>
  );
}

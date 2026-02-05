import dataJson from '@/src/data/routes.json';
import { haversineKm } from '@/src/utils/distance';

function capacityFromSubtitle(subtitle) {
  const m = subtitle && subtitle.match(/(\d+)\s*pax/i);
  return m ? parseInt(m[1], 10) : 3;
}

function findNearestKnown(locations, lat, lng, thresholdKm = 5) {
  if (lat == null || lng == null) return null;
  let best = null;
  let bestDist = Infinity;
  for (const l of locations) {
    const d = haversineKm(lat, lng, l.lat, l.lng);
    if (d < bestDist) {
      best = l;
      bestDist = d;
    }
  }
  return bestDist <= thresholdKm ? best : null;
}

export function getQuote({ fromId, toId, from, to, passengers = 1, roundTrip = false, data = dataJson }) {
  const { locations, cabTypes, fixedRoutes, pricingFormula } = data;
  let fromLoc = fromId ? locations.find((l) => l.id === fromId) : null;
  let toLoc = toId ? locations.find((l) => l.id === toId) : null;

  // Allow freeform coordinates; map to known locations if near
  const fromLat = fromLoc?.lat ?? from?.lat;
  const fromLng = fromLoc?.lng ?? from?.lng;
  const toLat = toLoc?.lat ?? to?.lat;
  const toLng = toLoc?.lng ?? to?.lng;
  if (fromLat == null || fromLng == null || toLat == null || toLng == null) {
    throw new Error('Invalid from/to');
  }
  if (!fromLoc && fromLat != null) fromLoc = findNearestKnown(locations, fromLat, fromLng);
  if (!toLoc && toLat != null) toLoc = findNearestKnown(locations, toLat, toLng);

  const matchFixed = fixedRoutes.find(
    (r) =>
      (r.from === fromId && r.to === toId) ||
      (r.from === toId && r.to === fromId)
  );

  const distanceKm = haversineKm(fromLat, fromLng, toLat, toLng);
  let isFixedRoute = false;
  let basePrice = 0;

  if (matchFixed) {
    isFixedRoute = true;
  } else {
    const computed = pricingFormula.baseFare + distanceKm * pricingFormula.perKm;
    basePrice = Math.max(pricingFormula.minimumFare, computed);
  }

  const eligibleCabs = cabTypes.filter((cab) => passengers <= capacityFromSubtitle(cab.subtitle));

  const multiplier = roundTrip ? 2 : 1;

  const cabQuotes = eligibleCabs.map((cab) => {
    const price = isFixedRoute
      ? Math.round(matchFixed.prices[cab.id] * multiplier)
      : Math.round(basePrice * cab.priceMultiplier * multiplier);
    return {
      cabTypeId: cab.id,
      name: cab.name,
      subtitle: cab.subtitle,
      imageUrl: cab.imageUrl,
      price,
    };
  });

  return {
    distanceKm,
    isFixedRoute,
    cabQuotes,
    currency: pricingFormula.currency,
  };
}

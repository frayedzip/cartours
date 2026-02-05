"use client";

import { useEffect, useRef } from 'react';
import L from 'leaflet';

export default function MapPreview({ from, to }) {
  const mapRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    if (!mapRef.current) {
      mapRef.current = L.map(containerRef.current, {
        zoomControl: true,
      });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(mapRef.current);
    }

    const map = mapRef.current;
    const markers = [];

    const markerClass = 'marker-dot';
    const fromMarker = L.marker([from.lat, from.lng], {
      icon: L.divIcon({ className: markerClass })
    }).addTo(map);
    const toMarker = L.marker([to.lat, to.lng], {
      icon: L.divIcon({ className: markerClass })
    }).addTo(map);
    markers.push(fromMarker, toMarker);

    const line = L.polyline(
      [
        [from.lat, from.lng],
        [to.lat, to.lng]
      ],
      { color: '#0a66c2', weight: 4, opacity: 0.8 }
    ).addTo(map);

    const group = L.featureGroup([...markers, line]);
    map.fitBounds(group.getBounds(), { padding: [20, 20] });

    return () => {
      map.removeLayer(fromMarker);
      map.removeLayer(toMarker);
      map.removeLayer(line);
    };
  }, [from, to]);

  return <div className="map" ref={containerRef} role="img" aria-label="Route preview map" />;
}

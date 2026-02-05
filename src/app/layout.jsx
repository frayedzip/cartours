export const metadata = {
  title: 'Private Transfers | Cartours',
  description: 'Instant cab quotes with map preview and fixed fares for popular routes.',
};

import '@/src/app/globals.css';
import 'leaflet/dist/leaflet.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

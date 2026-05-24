export const metadata = {
  title: 'ASAT Online',
  description: 'Portal ASAT MTS Nurul Huda',
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

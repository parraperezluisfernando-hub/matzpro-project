import './globals.css';

export const metadata = {
  title: 'Matzpro — Real Estate Intelligence | Celaya, Guanajuato',
  description: 'Plataforma inteligente de administración, renta y venta de propiedades en Celaya, Guanajuato. Cámaras en vivo, cerraduras smart, publicidad LED y facturación automática.',
  keywords: 'inmobiliaria celaya, renta celaya, locales comerciales celaya, pantalla led celaya, propiedades guanajuato',
  openGraph: {
    title: 'Matzpro — Real Estate Intelligence',
    description: 'Propiedades inteligentes en Celaya, Guanajuato',
    url: 'https://matzpro.com',
    siteName: 'Matzpro',
    locale: 'es_MX',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}

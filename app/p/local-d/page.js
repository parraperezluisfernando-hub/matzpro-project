import Link from 'next/link';

export const metadata = {
  title: 'SE RENTA \u2014 Local Comercial D | Matzpro',
  description: 'Local comercial de 120 m\u00B2 sobre Blvd. L\u00F3pez Mateos Oriente, Celaya, Guanajuato. Renta $65,981/mes + IVA.',
  openGraph: {
    title: 'SE RENTA \u2014 Local Comercial 120 m\u00B2',
    description: '$65,981/mes + IVA \u2022 Blvd. L\u00F3pez Mateos, Celaya \u2022 Planta baja \u2022 3 cajones',
    url: 'https://matzpro.com/p/local-d',
    siteName: 'Matzpro',
    locale: 'es_MX',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SE RENTA \u2014 Local Comercial 120 m\u00B2',
    description: '$65,981/mes + IVA \u2022 Blvd. L\u00F3pez Mateos, Celaya',
  },
  other: {
    'og:price:amount': '65981',
    'og:price:currency': 'MXN',
  },
};

export default function LocalDPage() {
  const property = {
    title: 'Local Comercial D',
    badge: 'SE RENTA',
    address: 'Blvd. Adolfo L\u00F3pez Mateos Ote., Celaya Centro, Gto.',
    price: '$65,981',
    priceNote: '/mes + IVA',
    size: '120',
    sizeUnit: 'm\u00B2',
    features: ['Planta baja', '3 cajones', 'Sobre boulevard', 'Zona Mercado Hidalgo', 'Alto flujo vehicular', 'Ideal para franquicias'],
    phone: '4613534260',
    whatsappMsg: 'Hola, me interesa el Local Comercial D sobre Blvd. L\u00F3pez Mateos en Celaya. Vi la info en matzpro.com',
    emoji: '\uD83C\uDFE2',
    photos: ['\uD83C\uDFE2', '\uD83D\uDED2', '\uD83C\uDFEA', '\uD83D\uDE97', '\uD83C\uDFD9\uFE0F', '\uD83D\uDCCD'],
  };

  return (
    <main style={{
      minHeight: '100vh',
      background: '#08080F',
      color: '#F8F8FA',
      fontFamily: "'Outfit', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Header */}
      <header style={{
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        position: 'sticky',
        top: 0,
        background: 'rgba(8,8,15,0.9)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        zIndex: 50,
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <svg width={28} height={28} viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="11" fill="#18182A" />
            <path d="M12 34V14h4l8 12 8-12h4v20h-4V21l-8 12-8-12v13h-4z" fill="#C17840" />
            <circle cx="36" cy="15" r="2.5" fill="#E8A86D" opacity="0.85" />
          </svg>
          <span style={{ fontSize: 15, fontWeight: 700, color: '#F8F8FA' }}>
            matz<span style={{ color: '#C17840' }}>pro</span>
          </span>
        </Link>
        <span style={{
          background: 'rgba(193,120,64,0.12)',
          color: '#C17840',
          fontSize: 11,
          fontWeight: 700,
          padding: '4px 12px',
          borderRadius: 5,
          border: '1px solid rgba(193,120,64,0.2)',
          letterSpacing: '1.5px',
        }}>SE RENTA</span>
      </header>

      {/* Photo gallery */}
      <div style={{
        height: 220,
        background: 'linear-gradient(135deg, #18182A, #1f1f35)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 30% 50%, rgba(193,120,64,0.08) 0%, transparent 60%)',
        }} />
        <span style={{ fontSize: 72, position: 'relative' }}>{property.emoji}</span>
        <div style={{
          position: 'absolute',
          bottom: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 6,
        }}>
          {property.photos.map((_, i) => (
            <div key={i} style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              background: i === 0 ? '#C17840' : 'rgba(255,255,255,0.25)',
            }} />
          ))}
        </div>
        <div style={{
          position: 'absolute',
          bottom: 12,
          right: 16,
          background: 'rgba(0,0,0,0.6)',
          borderRadius: 6,
          padding: '3px 10px',
          fontSize: 12,
          color: 'white',
        }}>
          1/{property.photos.length}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px 20px 100px', maxWidth: 500, margin: '0 auto' }}>
        {/* Title */}
        <div style={{ animation: 'fadeUp 0.4s ease both' }}>
          <h1 style={{
            fontSize: 24,
            fontWeight: 700,
            marginBottom: 6,
            lineHeight: 1.2,
          }}>
            {property.title}
          </h1>
          <p style={{
            fontSize: 14,
            color: '#7A7A8E',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            marginBottom: 20,
          }}>
            📍 {property.address}
          </p>
        </div>

        {/* Price card */}
        <div style={{
          background: 'rgba(193,120,64,0.08)',
          border: '1px solid rgba(193,120,64,0.15)',
          borderRadius: 14,
          padding: '18px 20px',
          marginBottom: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          animation: 'fadeUp 0.4s ease 0.1s both',
        }}>
          <div>
            <div style={{ fontSize: 11, color: '#7A7A8E', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 4 }}>
              Renta mensual
            </div>
            <span style={{ fontSize: 32, fontWeight: 800, color: '#C17840' }}>
              {property.price}
            </span>
            <span style={{ fontSize: 14, color: '#7A7A8E' }}> {property.priceNote}</span>
          </div>
          <div style={{
            textAlign: 'center',
            background: 'rgba(255,255,255,0.04)',
            borderRadius: 10,
            padding: '10px 18px',
          }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#F8F8FA' }}>{property.size}</div>
            <div style={{ fontSize: 11, color: '#7A7A8E' }}>{property.sizeUnit}</div>
          </div>
        </div>

        {/* Features */}
        <div style={{
          display: 'flex',
          gap: 8,
          flexWrap: 'wrap',
          marginBottom: 24,
          animation: 'fadeUp 0.4s ease 0.2s both',
        }}>
          {property.features.map(f => (
            <span key={f} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 8,
              padding: '6px 14px',
              fontSize: 13,
              color: '#A0A0B2',
            }}>{f}</span>
          ))}
        </div>

        {/* Map placeholder */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 14,
          height: 160,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 24,
          animation: 'fadeUp 0.4s ease 0.3s both',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>🗺️</div>
            <div style={{ fontSize: 13, color: '#7A7A8E' }}>Blvd. L\u00F3pez Mateos Ote.</div>
            <div style={{ fontSize: 12, color: '#7A7A8E' }}>Zona Mercado Hidalgo, Celaya</div>
          </div>
        </div>

        {/* About */}
        <div style={{
          marginBottom: 24,
          animation: 'fadeUp 0.4s ease 0.35s both',
        }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Acerca del local</h2>
          <p style={{ fontSize: 14, color: '#7A7A8E', lineHeight: 1.6 }}>
            Local comercial en planta baja sobre el Blvd. Adolfo L\u00F3pez Mateos Oriente, una de las vialidades con mayor flujo vehicular y peatonal de Celaya. Ubicado en la zona del Mercado Hidalgo, ideal para franquicias, comercio y servicios. Cuenta con 3 cajones de estacionamiento propios y excelente visibilidad desde el boulevard.
          </p>
        </div>

        {/* Matzpro badge */}
        <div style={{
          textAlign: 'center',
          padding: '16px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          animation: 'fadeUp 0.4s ease 0.4s both',
        }}>
          <div style={{ fontSize: 12, color: '#7A7A8E', marginBottom: 4 }}>Propiedad administrada por</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <svg width={22} height={22} viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="11" fill="#18182A" />
              <path d="M12 34V14h4l8 12 8-12h4v20h-4V21l-8 12-8-12v13h-4z" fill="#C17840" />
              <circle cx="36" cy="15" r="2.5" fill="#E8A86D" opacity="0.85" />
            </svg>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#F8F8FA' }}>
              matz<span style={{ color: '#C17840' }}>pro</span>.com
            </span>
          </div>
        </div>
      </div>

      {/* Fixed bottom CTA */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'rgba(8,8,15,0.95)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '12px 20px',
        display: 'flex',
        gap: 10,
        zIndex: 50,
        maxWidth: 500,
        margin: '0 auto',
      }}>
        <a
          href={`https://wa.me/52${property.phone}?text=${encodeURIComponent(property.whatsappMsg)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            background: 'linear-gradient(135deg, #C17840, #D4915A)',
            color: '#fff',
            padding: '14px',
            borderRadius: 12,
            fontSize: 16,
            fontWeight: 700,
            textDecoration: 'none',
            textAlign: 'center',
            boxShadow: '0 4px 20px rgba(193,120,64,0.3)',
            display: 'block',
          }}
        >
          💬 WhatsApp
        </a>
        <a
          href={`tel:+52${property.phone}`}
          style={{
            width: 56,
            background: 'rgba(255,255,255,0.04)',
            color: '#F8F8FA',
            borderRadius: 12,
            fontSize: 22,
            border: '1px solid rgba(255,255,255,0.08)',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          📞
        </a>
      </div>
    </main>
  );
}

'use client';
import { useState, useEffect } from 'react';
import { supabase } from '../../../lib/supabase-browser';
import { useRouter } from 'next/navigation';

const demoCameras = [
  {
    id: 1,
    name: 'Entrada Local D',
    location: 'Blvd. L\u00F3pez Mateos, Celaya',
    city: 'Celaya',
    status: 'online',
    type: 'Anran',
    lastActivity: 'Hace 2 min',
  },
  {
    id: 2,
    name: 'Estacionamiento Local D',
    location: 'Blvd. L\u00F3pez Mateos, Celaya',
    city: 'Celaya',
    status: 'online',
    type: 'Anran',
    lastActivity: 'Hace 1 min',
  },
  {
    id: 3,
    name: 'Fachada Local 1',
    location: 'Blvd. L\u00F3pez Mateos, Celaya',
    city: 'Celaya',
    status: 'online',
    type: 'Anran',
    lastActivity: 'Hace 30 seg',
  },
  {
    id: 4,
    name: 'Pantalla LED',
    location: 'Mercado Hidalgo, Celaya',
    city: 'Celaya',
    status: 'online',
    type: 'Anran',
    lastActivity: 'En vivo',
  },
  {
    id: 5,
    name: 'Entrada Propiedad CDMX',
    location: 'Col. Roma, CDMX',
    city: 'CDMX',
    status: 'offline',
    type: 'HikVision',
    lastActivity: 'Desconectada',
  },
  {
    id: 6,
    name: 'Lobby Oficinas GDL',
    location: 'Av. Am\u00E9ricas, Guadalajara',
    city: 'Guadalajara',
    status: 'offline',
    type: 'Dahua',
    lastActivity: 'Desconectada',
  },
];

function CameraFeed({ camera, expanded, onClick }) {
  const isOnline = camera.status === 'online';

  return (
    <div
      onClick={onClick}
      style={{
        background: '#111119',
        border: expanded ? '2px solid #C17840' : '1px solid rgba(255,255,255,0.06)',
        borderRadius: 14,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.3s',
      }}
    >
      {/* Video area */}
      <div style={{
        height: expanded ? 300 : 160,
        background: isOnline
          ? 'linear-gradient(135deg, #0a1628, #0f1f3a)'
          : 'linear-gradient(135deg, #1a1a1a, #111)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        transition: 'height 0.3s',
      }}>
        {isOnline ? (
          <>
            {/* Simulated camera feed with scan lines */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,0.015) 2px, rgba(0,255,0,0.015) 4px)',
              pointerEvents: 'none',
            }} />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 50%, rgba(100,200,255,0.03) 0%, transparent 70%)',
            }} />
            <span style={{ fontSize: expanded ? 72 : 48, position: 'relative', opacity: 0.6, filter: 'grayscale(0.5)' }}>
              {camera.name.includes('Entrada') ? '\uD83D\uDEAA' :
               camera.name.includes('Estacionamiento') ? '\uD83D\uDE97' :
               camera.name.includes('Fachada') ? '\uD83C\uDFEA' :
               camera.name.includes('Pantalla') ? '\uD83D\uDCFA' :
               camera.name.includes('Lobby') ? '\uD83C\uDFE2' : '\uD83D\uDCF9'}
            </span>

            {/* Live indicator */}
            <div style={{
              position: 'absolute',
              top: 10,
              left: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(0,0,0,0.6)',
              borderRadius: 6,
              padding: '4px 10px',
            }}>
              <div style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                background: '#ef4444',
                boxShadow: '0 0 8px #ef4444',
                animation: 'livePulse 1.5s ease infinite',
              }} />
              <span style={{ fontSize: 11, color: '#fff', fontWeight: 600, letterSpacing: '1px' }}>LIVE</span>
            </div>

            {/* Timestamp */}
            <div style={{
              position: 'absolute',
              bottom: 8,
              right: 10,
              fontSize: 11,
              color: 'rgba(255,255,255,0.5)',
              fontFamily: 'monospace',
              background: 'rgba(0,0,0,0.5)',
              padding: '2px 8px',
              borderRadius: 4,
            }}>
              {new Date().toLocaleTimeString('es-MX')}
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, marginBottom: 8, opacity: 0.3 }}>📷</div>
            <div style={{ fontSize: 12, color: '#555' }}>Sin se\u00F1al</div>
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '12px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#F8F8FA' }}>{camera.name}</span>
          <span style={{
            fontSize: 10,
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: 4,
            background: isOnline ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
            color: isOnline ? '#10b981' : '#ef4444',
            border: `1px solid ${isOnline ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`,
            letterSpacing: '0.5px',
          }}>
            {isOnline ? 'EN L\u00CDNEA' : 'OFFLINE'}
          </span>
        </div>
        <div style={{ fontSize: 12, color: '#7A7A8E' }}>{camera.location}</div>
        <div style={{ fontSize: 11, color: '#555', marginTop: 4 }}>
          {camera.type} \u2022 {camera.lastActivity}
        </div>
      </div>
    </div>
  );
}

export default function CamarasDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCamera, setSelectedCamera] = useState(null);
  const [filterCity, setFilterCity] = useState('Todas');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
        return;
      }
      setUser(session.user);
      setLoading(false);
    };
    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  const cities = ['Todas', ...new Set(demoCameras.map(c => c.city))];
  const filteredCameras = filterCity === 'Todas'
    ? demoCameras
    : demoCameras.filter(c => c.city === filterCity);
  const onlineCount = demoCameras.filter(c => c.status === 'online').length;
  const totalCount = demoCameras.length;

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#08080F',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Outfit', sans-serif",
      }}>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>📹</div>
          <div style={{ color: '#7A7A8E', fontSize: 14 }}>Cargando monitoreo...</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#08080F',
      color: '#F8F8FA',
      fontFamily: "'Outfit', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        @keyframes livePulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Top bar */}
      <header style={{
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(8,8,15,0.95)',
        backdropFilter: 'blur(20px)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <svg width={28} height={28} viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="11" fill="#18182A" />
              <path d="M12 34V14h4l8 12 8-12h4v20h-4V21l-8 12-8-12v13h-4z" fill="#C17840" />
              <circle cx="36" cy="15" r="2.5" fill="#E8A86D" opacity="0.85" />
            </svg>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#F8F8FA' }}>
              matz<span style={{ color: '#C17840' }}>pro</span>
            </span>
          </a>
          <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.08)' }} />
          <span style={{ fontSize: 14, color: '#7A7A8E', fontWeight: 500 }}>
            \uD83D\uDCF9 Monitoreo
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 12, color: '#7A7A8E' }}>
            {user?.email}
          </span>
          <button
            onClick={handleLogout}
            style={{
              padding: '6px 14px',
              borderRadius: 6,
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'transparent',
              color: '#7A7A8E',
              fontSize: 12,
              cursor: 'pointer',
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Salir
          </button>
        </div>
      </header>

      <div style={{ padding: '24px', maxWidth: 1400, margin: '0 auto' }}>
        {/* Stats bar */}
        <div style={{
          display: 'flex',
          gap: 16,
          marginBottom: 24,
          flexWrap: 'wrap',
          animation: 'fadeUp 0.4s ease both',
        }}>
          <div style={{
            background: '#111119',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 12,
            padding: '16px 24px',
            flex: 1,
            minWidth: 150,
          }}>
            <div style={{ fontSize: 12, color: '#7A7A8E', marginBottom: 4 }}>C\u00E1maras en l\u00EDnea</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#10b981' }}>
              {onlineCount}<span style={{ fontSize: 16, color: '#7A7A8E', fontWeight: 400 }}>/{totalCount}</span>
            </div>
          </div>
          <div style={{
            background: '#111119',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 12,
            padding: '16px 24px',
            flex: 1,
            minWidth: 150,
          }}>
            <div style={{ fontSize: 12, color: '#7A7A8E', marginBottom: 4 }}>Ciudades</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#C17840' }}>
              {new Set(demoCameras.map(c => c.city)).size}
            </div>
          </div>
          <div style={{
            background: '#111119',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 12,
            padding: '16px 24px',
            flex: 1,
            minWidth: 150,
          }}>
            <div style={{ fontSize: 12, color: '#7A7A8E', marginBottom: 4 }}>Estado general</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
              <div style={{
                width: 10, height: 10, borderRadius: 5,
                background: onlineCount === totalCount ? '#10b981' : '#f59e0b',
                boxShadow: `0 0 8px ${onlineCount === totalCount ? '#10b981' : '#f59e0b'}`,
              }} />
              <span style={{ fontSize: 16, fontWeight: 600, color: '#F8F8FA' }}>
                {onlineCount === totalCount ? 'Todo operativo' : 'Parcial'}
              </span>
            </div>
          </div>
        </div>

        {/* Filter by city */}
        <div style={{
          display: 'flex',
          gap: 8,
          marginBottom: 24,
          flexWrap: 'wrap',
          animation: 'fadeUp 0.4s ease 0.1s both',
        }}>
          <span style={{ fontSize: 13, color: '#7A7A8E', fontWeight: 500, display: 'flex', alignItems: 'center', marginRight: 8 }}>
            Filtrar:
          </span>
          {cities.map(city => (
            <button
              key={city}
              onClick={() => setFilterCity(city)}
              style={{
                padding: '6px 16px',
                borderRadius: 8,
                border: 'none',
                background: filterCity === city ? 'rgba(193,120,64,0.15)' : 'rgba(255,255,255,0.03)',
                color: filterCity === city ? '#C17840' : '#7A7A8E',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: "'Outfit', sans-serif",
                transition: 'all 0.2s',
              }}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Camera grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: selectedCamera
            ? '1fr'
            : 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 16,
          animation: 'fadeUp 0.4s ease 0.2s both',
        }}>
          {selectedCamera ? (
            <div>
              <button
                onClick={() => setSelectedCamera(null)}
                style={{
                  marginBottom: 16,
                  padding: '8px 16px',
                  borderRadius: 8,
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'transparent',
                  color: '#A0A0B2',
                  fontSize: 13,
                  cursor: 'pointer',
                  fontFamily: "'Outfit', sans-serif",
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                \u2190 Volver al grid
              </button>
              <CameraFeed
                camera={selectedCamera}
                expanded={true}
                onClick={() => setSelectedCamera(null)}
              />
            </div>
          ) : (
            filteredCameras.map(cam => (
              <CameraFeed
                key={cam.id}
                camera={cam}
                expanded={false}
                onClick={() => setSelectedCamera(cam)}
              />
            ))
          )}
        </div>

        {filteredCameras.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: '#7A7A8E',
          }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📷</div>
            <div style={{ fontSize: 16 }}>No hay c\u00E1maras en esta ciudad</div>
          </div>
        )}
      </div>
    </div>
  );
}

'use client';
import { useState } from 'react';
import { supabase } from '../../lib/supabase-browser';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError('Credenciales incorrectas. Verifica tu correo y contrase\u00F1a.');
      setLoading(false);
      return;
    }

    router.push('/dashboard/camaras');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#08080F',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Outfit', sans-serif",
      padding: '20px',
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        input:focus { outline: none; border-color: #C17840 !important; }
      `}</style>

      <div style={{
        width: '100%',
        maxWidth: 400,
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <svg width={40} height={40} viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="11" fill="#18182A" />
              <path d="M12 34V14h4l8 12 8-12h4v20h-4V21l-8 12-8-12v13h-4z" fill="#C17840" />
              <circle cx="36" cy="15" r="2.5" fill="#E8A86D" opacity="0.85" />
            </svg>
            <span style={{ fontSize: 24, fontWeight: 700, color: '#F8F8FA' }}>
              matz<span style={{ color: '#C17840' }}>pro</span>
            </span>
          </div>
          <p style={{ fontSize: 14, color: '#7A7A8E' }}>
            Panel de Monitoreo
          </p>
        </div>

        {/* Login card */}
        <div style={{
          background: '#111119',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 16,
          padding: 32,
        }}>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#F8F8FA', marginBottom: 4 }}>
            Iniciar sesi\u00F3n
          </h1>
          <p style={{ fontSize: 13, color: '#7A7A8E', marginBottom: 24 }}>
            Accede al monitoreo de c\u00E1maras en tiempo real
          </p>

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, color: '#A0A0B2', marginBottom: 6, fontWeight: 500 }}>
                Correo electr\u00F3nico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'rgba(255,255,255,0.03)',
                  color: '#F8F8FA',
                  fontSize: 15,
                  fontFamily: "'Outfit', sans-serif",
                  transition: 'border-color 0.2s',
                }}
              />
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 13, color: '#A0A0B2', marginBottom: 6, fontWeight: 500 }}>
                Contrase\u00F1a
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'rgba(255,255,255,0.03)',
                  color: '#F8F8FA',
                  fontSize: 15,
                  fontFamily: "'Outfit', sans-serif",
                  transition: 'border-color 0.2s',
                }}
              />
            </div>

            {error && (
              <div style={{
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: 8,
                padding: '10px 14px',
                marginBottom: 16,
                fontSize: 13,
                color: '#f87171',
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: 10,
                border: 'none',
                background: loading ? '#7A7A8E' : 'linear-gradient(135deg, #C17840, #D4915A)',
                color: '#fff',
                fontSize: 16,
                fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: "'Outfit', sans-serif",
                boxShadow: loading ? 'none' : '0 4px 20px rgba(193,120,64,0.3)',
                transition: 'all 0.2s',
              }}
            >
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div style={{ textAlign: 'center', marginTop: 24, fontSize: 12, color: '#7A7A8E' }}>
          \u00A9 2026 Matzpro \u2022 Real Estate Intelligence
        </div>
      </div>
    </div>
  );
}

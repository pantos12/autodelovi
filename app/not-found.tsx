import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter','Helvetica Neue',sans-serif",
      color: '#fff',
      padding: '24px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '72px', fontWeight: 800, color: '#f9372c', marginBottom: '8px' }}>404</div>
      <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '12px' }}>Stranica nije pronadjena</h1>
      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '15px', marginBottom: '32px', maxWidth: '400px', lineHeight: 1.6 }}>
        Stranica koju trazite ne postoji ili je premeštena.
      </p>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link href="/" style={{
          background: '#f9372c',
          color: '#fff',
          padding: '12px 28px',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: 600,
          textDecoration: 'none',
        }}>
          Pocetna
        </Link>
        <Link href="/marketplace" style={{
          background: 'rgba(255,255,255,0.08)',
          color: '#fff',
          padding: '12px 28px',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: 600,
          textDecoration: 'none',
          border: '1px solid rgba(255,255,255,0.12)',
        }}>
          Marketplace
        </Link>
      </div>
    </div>
  );
}

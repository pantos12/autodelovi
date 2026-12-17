import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px', fontFamily: 'Inter, "Helvetica Neue", sans-serif', padding: '24px' }}>
      <span style={{ fontSize: '64px' }}>404</span>
      <h1 style={{ color: '#fff', fontSize: '24px', fontWeight: 700, margin: 0 }}>Stranica nije pronadjena</h1>
      <p style={{ color: '#aaa', fontSize: '14px', margin: 0 }}>Stranica koju trazite ne postoji ili je uklonjena.</p>
      <Link href="/" style={{ marginTop: '12px', padding: '12px 32px', background: '#f9372c', borderRadius: '8px', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '14px' }}>
        Nazad na pocetnu
      </Link>
    </div>
  );
}

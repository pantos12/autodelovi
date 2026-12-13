import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', fontFamily: "Inter, 'Helvetica Neue', sans-serif", padding: '24px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '96px', fontWeight: 800, color: '#f9372c', margin: '0 0 8px', lineHeight: 1 }}>404</h1>
      <p style={{ color: '#fff', fontSize: '20px', fontWeight: 600, margin: '0 0 8px' }}>Stranica nije pronadjena</p>
      <p style={{ color: '#888', fontSize: '14px', margin: '0 0 32px' }}>Stranica koju trazite ne postoji ili je premeshtena.</p>
      <Link href="/" style={{ padding: '12px 32px', background: '#f9372c', borderRadius: '8px', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '14px' }}>
        Nazad na pocetnu
      </Link>
    </div>
  );
}

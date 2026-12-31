import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px', fontFamily: "'Inter','Helvetica Neue',sans-serif", padding: '24px', textAlign: 'center' }}>
      <h1 style={{ color: '#f9372c', fontSize: 'clamp(80px, 15vw, 160px)', fontWeight: 800, letterSpacing: '-4px', lineHeight: 1, margin: 0 }}>404</h1>
      <p style={{ color: '#fff', fontSize: '20px', fontWeight: 600, margin: 0 }}>Stranica nije pronađena</p>
      <p style={{ color: '#aaa', fontSize: '14px', margin: 0, maxWidth: '400px' }}>Stranica koju tražite ne postoji ili je premeštena.</p>
      <Link href="/" style={{ marginTop: '12px', padding: '12px 32px', background: '#f9372c', borderRadius: '8px', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '14px' }}>
        Nazad na početnu
      </Link>
    </div>
  );
}

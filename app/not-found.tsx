import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ background: '#0c0d0f', minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ textAlign: 'center', maxWidth: '480px' }}>
        <div style={{ fontSize: '120px', fontWeight: 900, color: '#f9372c', lineHeight: 1, marginBottom: '16px', letterSpacing: '-4px' }}>404</div>
        <h1 style={{ color: '#fff', fontSize: '28px', fontWeight: 700, marginBottom: '12px' }}>Stranica nije pronađena</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '15px', lineHeight: 1.6, marginBottom: '32px' }}>
          Deo ili stranica koju tražite ne postoji ili je premeštena.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Link href="/" style={{ display: 'inline-block', padding: '12px 28px', background: '#f9372c', color: '#fff', borderRadius: '8px', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>
            Početna
          </Link>
          <Link href="/marketplace" style={{ display: 'inline-block', padding: '12px 28px', background: '#1a1b1f', color: '#fff', borderRadius: '8px', fontSize: '14px', fontWeight: 600, textDecoration: 'none', border: '1px solid #252629' }}>
            Marketplace
          </Link>
        </div>
      </div>
    </div>
  );
}

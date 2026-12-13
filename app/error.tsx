'use client';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', fontFamily: "Inter, 'Helvetica Neue', sans-serif", padding: '24px', textAlign: 'center' }}>
      <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(239,68,68,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
        <span style={{ color: '#ef4444', fontSize: '24px', fontWeight: 700 }}>!</span>
      </div>
      <h1 style={{ color: '#fff', fontSize: '24px', fontWeight: 700, margin: '0 0 8px' }}>Doslo je do greske</h1>
      <p style={{ color: '#888', fontSize: '14px', margin: '0 0 28px', maxWidth: '400px' }}>
        Nesto nije u redu. Pokusajte ponovo ili se vratite na pocetnu stranicu.
      </p>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button onClick={reset} style={{ padding: '12px 28px', background: '#f9372c', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>
          Pokusajte ponovo
        </button>
        <a href="/" style={{ padding: '12px 28px', background: '#1a1b1f', border: '1px solid #2a2b2f', borderRadius: '8px', color: '#fff', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>
          Nazad na pocetnu
        </a>
      </div>
    </div>
  );
}

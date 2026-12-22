'use client';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', textAlign: 'center' }}>
      <p style={{ fontSize: '64px', marginBottom: '16px' }}>⚠️</p>
      <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#fff', marginBottom: '12px' }}>
        Doslo je do greske
      </h2>
      <p style={{ color: '#888', fontSize: '15px', marginBottom: '32px', maxWidth: '400px', lineHeight: 1.6 }}>
        Nesto je poslo naopako. Pokusajte ponovo ili se vratite na pocetnu stranu.
      </p>
      <button onClick={reset} style={{ padding: '12px 28px', background: '#f9372c', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>
        Pokusaj ponovo
      </button>
    </div>
  );
}

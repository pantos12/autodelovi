'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px', fontFamily: 'Inter, "Helvetica Neue", sans-serif', padding: '24px' }}>
      <span style={{ fontSize: '64px' }}>⚠️</span>
      <h1 style={{ color: '#fff', fontSize: '24px', fontWeight: 700, margin: 0 }}>Doslo je do greske</h1>
      <p style={{ color: '#aaa', fontSize: '14px', margin: 0 }}>Nesto nije u redu. Pokusajte ponovo.</p>
      <button onClick={reset} style={{ marginTop: '12px', padding: '12px 32px', background: '#f9372c', border: 'none', borderRadius: '8px', color: '#fff', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}>
        Pokusaj ponovo
      </button>
    </div>
  );
}

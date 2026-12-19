'use client';

import Link from 'next/link';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div style={{ background: '#0c0d0f', minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ textAlign: 'center', maxWidth: '480px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
        <h1 style={{ color: '#fff', fontSize: '28px', fontWeight: 700, marginBottom: '12px' }}>Došlo je do greške</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '15px', lineHeight: 1.6, marginBottom: '16px' }}>
          Nešto je pošlo po zlu. Pokušajte ponovo ili se vratite na početnu stranicu.
        </p>
        {error.message && (
          <div style={{ background: '#1a1b1f', border: '1px solid #252629', borderRadius: '8px', padding: '12px 16px', marginBottom: '24px', textAlign: 'left' }}>
            <code style={{ color: '#f9372c', fontSize: '13px', wordBreak: 'break-word' }}>{error.message}</code>
          </div>
        )}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button
            onClick={reset}
            style={{ padding: '12px 28px', background: '#f9372c', color: '#fff', borderRadius: '8px', fontSize: '14px', fontWeight: 600, border: 'none', cursor: 'pointer' }}
          >
            Pokušaj ponovo
          </button>
          <Link href="/" style={{ display: 'inline-block', padding: '12px 28px', background: '#1a1b1f', color: '#fff', borderRadius: '8px', fontSize: '14px', fontWeight: 600, textDecoration: 'none', border: '1px solid #252629' }}>
            Početna
          </Link>
        </div>
      </div>
    </div>
  );
}

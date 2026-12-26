export default function CartLoading() {
  const shimmer = {
    background: 'linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '8px',
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px', fontFamily: "'Inter','Helvetica Neue',sans-serif" }}>
      <div style={{ ...shimmer, width: '120px', height: '28px', marginBottom: '32px' }} />
      {[1, 2, 3].map(i => (
        <div key={i} style={{ display: 'flex', gap: '16px', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ ...shimmer, width: '80px', height: '80px', flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ ...shimmer, width: '60%', height: '18px', marginBottom: '8px' }} />
            <div style={{ ...shimmer, width: '30%', height: '14px', marginBottom: '8px' }} />
            <div style={{ ...shimmer, width: '20%', height: '20px' }} />
          </div>
        </div>
      ))}
      <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ ...shimmer, width: '200px', height: '48px' }} />
      </div>
    </div>
  );
}

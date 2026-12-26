export default function CategoryLoading() {
  const shimmer = {
    background: 'linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '8px',
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px', fontFamily: "'Inter','Helvetica Neue',sans-serif" }}>
      <div style={{ ...shimmer, width: '200px', height: '32px', marginBottom: '24px' }} />
      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{ ...shimmer, width: '100px', height: '36px' }} />
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '16px' }}>
            <div style={{ ...shimmer, width: '100%', height: '160px', marginBottom: '12px' }} />
            <div style={{ ...shimmer, width: '80%', height: '16px', marginBottom: '8px' }} />
            <div style={{ ...shimmer, width: '40%', height: '20px' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

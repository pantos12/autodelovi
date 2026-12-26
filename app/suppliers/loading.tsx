export default function SuppliersLoading() {
  const shimmer = {
    background: 'linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '8px',
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px', fontFamily: "'Inter','Helvetica Neue',sans-serif" }}>
      <div style={{ ...shimmer, width: '160px', height: '28px', marginBottom: '32px' }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '24px' }}>
            <div style={{ ...shimmer, width: '48px', height: '48px', borderRadius: '50%', marginBottom: '16px' }} />
            <div style={{ ...shimmer, width: '70%', height: '18px', marginBottom: '8px' }} />
            <div style={{ ...shimmer, width: '90%', height: '14px', marginBottom: '6px' }} />
            <div style={{ ...shimmer, width: '50%', height: '14px' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

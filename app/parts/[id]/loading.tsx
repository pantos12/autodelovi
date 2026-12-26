export default function PartDetailLoading() {
  const shimmer = {
    background: 'linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '8px',
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px', fontFamily: "'Inter','Helvetica Neue',sans-serif" }}>
      {/* Breadcrumb skeleton */}
      <div style={{ ...shimmer, width: '240px', height: '16px', marginBottom: '24px' }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '32px' }}>
        {/* Image area */}
        <div>
          <div style={{ ...shimmer, width: '100%', height: '360px', marginBottom: '16px' }} />
          <div style={{ display: 'flex', gap: '8px' }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ ...shimmer, width: '72px', height: '72px' }} />
            ))}
          </div>
        </div>

        {/* Info panel */}
        <div>
          <div style={{ ...shimmer, width: '70%', height: '28px', marginBottom: '12px' }} />
          <div style={{ ...shimmer, width: '40%', height: '20px', marginBottom: '24px' }} />
          <div style={{ ...shimmer, width: '50%', height: '36px', marginBottom: '24px' }} />
          <div style={{ ...shimmer, width: '100%', height: '48px', marginBottom: '12px' }} />
          <div style={{ ...shimmer, width: '100%', height: '48px', marginBottom: '32px' }} />
          <div style={{ ...shimmer, width: '100%', height: '120px' }} />
        </div>
      </div>
    </div>
  );
}

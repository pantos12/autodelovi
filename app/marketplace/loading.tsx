export default function MarketplaceLoading() {
  const shimmerStyle: React.CSSProperties = {
    background: 'linear-gradient(90deg, #1a1b1f 25%, #252629 50%, #1a1b1f 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '8px',
  };

  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh', padding: '24px 16px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Search bar skeleton */}
        <div style={{ ...shimmerStyle, height: '48px', marginBottom: '24px', maxWidth: '600px' }} />

        {/* Filter + grid layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '24px' }}>
          {/* Sidebar skeleton */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[1, 2, 3, 4].map(i => (
              <div key={i} style={{ ...shimmerStyle, height: '40px' }} />
            ))}
          </div>

          {/* Grid skeleton */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} style={{ background: '#1a1b1f', borderRadius: '12px', overflow: 'hidden', border: '1px solid #252629' }}>
                <div style={{ ...shimmerStyle, height: '140px', borderRadius: '12px 12px 0 0' }} />
                <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ ...shimmerStyle, height: '12px', width: '60%' }} />
                  <div style={{ ...shimmerStyle, height: '16px', width: '80%' }} />
                  <div style={{ ...shimmerStyle, height: '20px', width: '40%' }} />
                  <div style={{ ...shimmerStyle, height: '36px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

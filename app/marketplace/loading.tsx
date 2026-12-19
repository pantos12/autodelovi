const shimmer: React.CSSProperties = {
  background: 'linear-gradient(90deg, #1a1b1f 25%, #252629 50%, #1a1b1f 75%)',
  backgroundSize: '200% 100%',
  animation: 'shimmer 1.5s infinite',
  borderRadius: '8px',
};

function SkeletonCard() {
  return (
    <div style={{ background: '#1a1b1f', borderRadius: '12px', overflow: 'hidden', border: '1px solid #252629' }}>
      <div style={{ ...shimmer, height: '180px', borderRadius: 0 }} />
      <div style={{ padding: '16px' }}>
        <div style={{ ...shimmer, height: '12px', width: '40%', marginBottom: '10px' }} />
        <div style={{ ...shimmer, height: '14px', width: '80%', marginBottom: '12px' }} />
        <div style={{ ...shimmer, height: '20px', width: '50%', marginBottom: '12px' }} />
        <div style={{ ...shimmer, height: '36px', width: '100%' }} />
      </div>
    </div>
  );
}

export default function MarketplaceLoading() {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh' }}>
      <style>{`
        @media (max-width: 768px) {
          .ml-sidebar { display: none !important; }
          .ml-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .ml-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '24px 16px' }}>
        {/* Header shimmer */}
        <div style={{ ...shimmer, height: '28px', width: '200px', marginBottom: '24px' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '24px' }}>
          {/* Sidebar */}
          <div className="ml-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ background: '#1a1b1f', borderRadius: '12px', border: '1px solid #252629', padding: '16px' }}>
                <div style={{ ...shimmer, height: '14px', width: '60%', marginBottom: '14px' }} />
                {[1, 2, 3, 4].map(j => (
                  <div key={j} style={{ ...shimmer, height: '12px', width: '90%', marginBottom: '10px' }} />
                ))}
              </div>
            ))}
          </div>
          {/* Product grid */}
          <div className="ml-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

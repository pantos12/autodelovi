const shimmer: React.CSSProperties = {
  background: 'linear-gradient(90deg, #1a1b1f 25%, #252629 50%, #1a1b1f 75%)',
  backgroundSize: '200% 100%',
  animation: 'shimmer 1.5s infinite',
  borderRadius: '8px',
};

export default function PartDetailLoading() {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh' }}>
      <style>{`
        @media (max-width: 900px) {
          .pdl-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 16px' }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          <div style={{ ...shimmer, height: '14px', width: '60px' }} />
          <div style={{ ...shimmer, height: '14px', width: '8px' }} />
          <div style={{ ...shimmer, height: '14px', width: '90px' }} />
          <div style={{ ...shimmer, height: '14px', width: '8px' }} />
          <div style={{ ...shimmer, height: '14px', width: '140px' }} />
        </div>

        <div className="pdl-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '32px', alignItems: 'start' }}>
          {/* Left column */}
          <div>
            {/* Image */}
            <div style={{ ...shimmer, height: '320px', borderRadius: '16px', marginBottom: '24px' }} />
            {/* Title */}
            <div style={{ ...shimmer, height: '28px', width: '70%', marginBottom: '12px' }} />
            <div style={{ ...shimmer, height: '16px', width: '40%', marginBottom: '24px' }} />
            {/* Specs table */}
            <div style={{ background: '#1a1b1f', borderRadius: '12px', overflow: 'hidden', border: '1px solid #252629', marginBottom: '24px' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #252629' }}>
                <div style={{ ...shimmer, height: '18px', width: '120px' }} />
              </div>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 20px', borderBottom: i < 5 ? '1px solid #252629' : 'none' }}>
                  <div style={{ ...shimmer, height: '14px', width: '30%' }} />
                  <div style={{ ...shimmer, height: '14px', width: '40%' }} />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Buy card */}
          <div>
            <div style={{ background: '#1a1b1f', borderRadius: '16px', padding: '24px', border: '1px solid #252629' }}>
              <div style={{ ...shimmer, height: '32px', width: '60%', marginBottom: '8px' }} />
              <div style={{ ...shimmer, height: '14px', width: '30%', marginBottom: '20px' }} />
              <div style={{ ...shimmer, height: '14px', width: '50%', marginBottom: '20px' }} />
              <div style={{ ...shimmer, height: '48px', width: '100%', marginBottom: '12px' }} />
              <div style={{ ...shimmer, height: '44px', width: '100%', marginBottom: '20px' }} />
              <div style={{ background: '#0c0d0f', borderRadius: '10px', padding: '16px' }}>
                <div style={{ ...shimmer, height: '12px', width: '40%', marginBottom: '8px' }} />
                <div style={{ ...shimmer, height: '15px', width: '60%', marginBottom: '8px' }} />
                <div style={{ ...shimmer, height: '12px', width: '50%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

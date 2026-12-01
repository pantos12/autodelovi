export default function MarketplaceLoading() {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 16px', display: 'grid', gridTemplateColumns: '240px 1fr', gap: '24px' }}>
        <div style={{ background: '#1a1b1f', borderRadius: '12px', padding: '20px', height: '400px' }}>
          <div style={{ height: '16px', background: '#252629', borderRadius: '4px', marginBottom: '16px', width: '60%' }} />
          <div style={{ height: '36px', background: '#252629', borderRadius: '8px', marginBottom: '20px' }} />
          <div style={{ height: '16px', background: '#252629', borderRadius: '4px', marginBottom: '8px', width: '40%' }} />
          <div style={{ height: '36px', background: '#252629', borderRadius: '8px', marginBottom: '16px' }} />
          <div style={{ height: '16px', background: '#252629', borderRadius: '4px', marginBottom: '8px', width: '50%' }} />
          <div style={{ height: '36px', background: '#252629', borderRadius: '8px' }} />
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={{ height: '16px', background: '#252629', borderRadius: '4px', width: '120px' }} />
            <div style={{ height: '36px', background: '#252629', borderRadius: '8px', width: '160px' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} style={{ background: '#1a1b1f', borderRadius: '12px', overflow: 'hidden', height: '280px' }}>
                <div style={{ height: '140px', background: 'linear-gradient(90deg, #1a1b1f 25%, #252629 50%, #1a1b1f 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
                <div style={{ padding: '12px' }}>
                  <div style={{ height: '12px', background: '#252629', borderRadius: '4px', marginBottom: '8px', width: '40%' }} />
                  <div style={{ height: '14px', background: '#252629', borderRadius: '4px', marginBottom: '12px', width: '80%' }} />
                  <div style={{ height: '20px', background: '#252629', borderRadius: '4px', marginBottom: '12px', width: '50%' }} />
                  <div style={{ height: '36px', background: '#252629', borderRadius: '8px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

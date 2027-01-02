export default function CartLoading() {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 16px' }}>
        <div style={{ height: '32px', width: '200px', background: '#1a1b1f', borderRadius: '8px', marginBottom: '24px', animation: 'shimmer 1.5s infinite', backgroundImage: 'linear-gradient(90deg, #1a1b1f 25%, #252629 50%, #1a1b1f 75%)', backgroundSize: '200% 100%' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ height: '92px', background: '#1a1b1f', borderRadius: '12px', border: '1px solid #2a2b2f', animation: 'shimmer 1.5s infinite', backgroundImage: 'linear-gradient(90deg, #1a1b1f 25%, #252629 50%, #1a1b1f 75%)', backgroundSize: '200% 100%' }} />
            ))}
          </div>
          <div style={{ height: '260px', background: '#1a1b1f', borderRadius: '12px', border: '1px solid #2a2b2f', animation: 'shimmer 1.5s infinite', backgroundImage: 'linear-gradient(90deg, #1a1b1f 25%, #252629 50%, #1a1b1f 75%)', backgroundSize: '200% 100%' }} />
        </div>
      </div>
    </div>
  );
}

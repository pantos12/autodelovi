export default function PartLoading() {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh', padding: '24px 16px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '32px', marginTop: '24px' }}>
          <div>
            <div style={{ background: '#1a1b1f', borderRadius: '16px', height: '320px', marginBottom: '24px' }} />
            <div style={{ background: '#1a1b1f', borderRadius: '8px', height: '24px', width: '60%', marginBottom: '12px' }} />
            <div style={{ background: '#1a1b1f', borderRadius: '12px', height: '200px' }} />
          </div>
          <div style={{ background: '#1a1b1f', borderRadius: '16px', height: '300px' }} />
        </div>
      </div>
    </div>
  );
}

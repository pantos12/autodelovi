export default function PartLoading() {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 16px' }}>
        <div style={{ height: '20px', background: '#1a1b1f', borderRadius: '4px', marginBottom: '24px', width: '300px' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '32px' }}>
          <div>
            <div style={{ background: '#1a1b1f', borderRadius: '16px', height: '320px', marginBottom: '24px' }} />
            <div style={{ height: '32px', background: '#1a1b1f', borderRadius: '8px', marginBottom: '12px', width: '60%' }} />
            <div style={{ height: '20px', background: '#1a1b1f', borderRadius: '8px', marginBottom: '24px', width: '40%' }} />
            <div style={{ background: '#1a1b1f', borderRadius: '12px', height: '240px' }} />
          </div>
          <div style={{ background: '#1a1b1f', borderRadius: '16px', height: '320px' }} />
        </div>
      </div>
    </div>
  );
}

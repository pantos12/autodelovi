export default function CartLoading() {
  return (
    <div style={{ background: '#0c0d0f', minHeight: '100vh' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 16px' }}>
        <div style={{ background: 'linear-gradient(90deg, #1a1b1f 25%, #252629 50%, #1a1b1f 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', borderRadius: '12px', height: '48px', width: '200px', marginBottom: '24px' }} />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} style={{ background: '#1a1b1f', borderRadius: '12px', height: '100px', marginBottom: '12px' }} />
        ))}
      </div>
    </div>
  );
}

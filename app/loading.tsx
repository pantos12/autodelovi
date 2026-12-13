export default function Loading() {
  return (
    <>
      <style>{`
        @keyframes loadPulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
      <div style={{ background: '#0c0d0f', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', fontFamily: "Inter, 'Helvetica Neue', sans-serif", padding: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
          <div style={{ width: '48px', height: '4px', borderRadius: '2px', background: '#f9372c', animation: 'loadPulse 1.2s ease-in-out infinite', animationDelay: '0s' }} />
          <div style={{ width: '36px', height: '4px', borderRadius: '2px', background: '#f9372c', animation: 'loadPulse 1.2s ease-in-out infinite', animationDelay: '0.2s' }} />
          <div style={{ width: '24px', height: '4px', borderRadius: '2px', background: '#f9372c', animation: 'loadPulse 1.2s ease-in-out infinite', animationDelay: '0.4s' }} />
        </div>
        <p style={{ color: '#888', fontSize: '13px', margin: 0 }}>Ucitavanje...</p>
      </div>
    </>
  );
}

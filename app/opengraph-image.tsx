import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'AutoDelovi.sale - Premium Auto Delovi Srbija';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #0c0d0f 0%, #1a1b1f 50%, #0c0d0f 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: '24px' }}>
          <span style={{ fontSize: '72px', fontWeight: 800, color: '#ffffff' }}>AutoDelovi</span>
          <span style={{ fontSize: '72px', fontWeight: 800, color: '#f9372c' }}>.sale</span>
        </div>
        <div style={{ fontSize: '28px', color: '#aaaaaa', marginBottom: '48px' }}>
          Premium Auto Delovi Srbija
        </div>
        <div style={{ display: 'flex', gap: '48px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '40px', fontWeight: 800, color: '#ff4d00' }}>50,000+</span>
            <span style={{ fontSize: '18px', color: '#888888' }}>Delova</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '40px', fontWeight: 800, color: '#ff4d00' }}>200+</span>
            <span style={{ fontSize: '18px', color: '#888888' }}>Dobavljaca</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '40px', fontWeight: 800, color: '#ff4d00' }}>7</span>
            <span style={{ fontSize: '18px', color: '#888888' }}>Kategorija</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

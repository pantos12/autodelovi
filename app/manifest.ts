import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AutoDelovi.sale - Premium Auto Delovi Srbija',
    short_name: 'AutoDelovi',
    description: 'Agregiramo 50,000+ auto delova od 200+ proverenih dobavljača u Srbiji.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0c0d0f',
    theme_color: '#f9372c',
    icons: [
      { src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' },
    ],
  };
}

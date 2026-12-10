import Link from 'next/link';

const footerLinks = [
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/suppliers', label: 'Dobavljači' },
  { href: '/comparison', label: 'Poređenje' },
  { href: '/vehicle-selection', label: 'Izbor Vozila' },
];

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: '#0c0d0f' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span style={{ fontSize: '16px', fontWeight: 700, color: '#fff' }}>AutoDelovi<span style={{ color: '#f9372c' }}>.sale</span></span>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', marginTop: '6px' }}>© 2026 AutoDelovi.sale</p>
        </div>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {footerLinks.map(link => (
            <Link key={link.href} href={link.href} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>
              {link.label}
            </Link>
          ))}
        </div>
        <a href="mailto:info@autodelovi.sale" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>
          info@autodelovi.sale
        </a>
      </div>
    </footer>
  );
}

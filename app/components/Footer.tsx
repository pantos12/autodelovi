import Link from 'next/link';

const links = [
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/suppliers', label: 'Dobavljači' },
  { href: '/comparison', label: 'Poređenje' },
  { href: '/vehicle-selection', label: 'Izbor vozila' },
];

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>© 2026 AutoDelovi.sale</span>
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        {links.map(link => (
          <Link key={link.href} href={link.href} style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>
            {link.label}
          </Link>
        ))}
      </div>
    </footer>
  );
}

import type { NavItem } from '../types/site';

interface FooterProps {
  brandName: string;
  brandSuffix: string;
  note: string;
  links: NavItem[];
}

export function Footer({ brandName, brandSuffix, note, links }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <div>
          <strong style={{ fontSize: '1.02rem', letterSpacing: '-0.02em' }}>
            {brandName}
            <span style={{ color: 'var(--accent)' }}>{brandSuffix}</span>
          </strong>
          <p
            className="mono-tag"
            style={{ color: 'var(--ink-muted)', marginTop: 6, textTransform: 'none' }}
          >
            {note}
          </p>
        </div>

        <nav className="footer-links" aria-label="Links do rodapé">
          {links.map((link) => (
            <a key={`${link.href}-${link.label}`} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

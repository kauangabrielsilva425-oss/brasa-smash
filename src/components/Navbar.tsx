import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PRESETS, PRESET_ORDER } from '../config/presets';
import type { NavItem, ActionLink, PresetId } from '../types/site';

interface NavbarProps {
  brandName: string;
  brandSuffix: string;
  items: NavItem[];
  cta: ActionLink;
  activePreset: PresetId;
  showPresetSwitcher: boolean;
  onSelectPreset: (preset: PresetId) => void;
}

export function Navbar({
  brandName,
  brandSuffix,
  items,
  cta,
  activePreset,
  showPresetSwitcher,
  onSelectPreset,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <div className="container nav-row">
          <a href="#topo" className="brand-mark" aria-label={`${brandName}${brandSuffix} — início`}>
            <span className="brand-wordmark">{brandName}</span>
            <span className="brand-reg" aria-hidden="true">®</span>
          </a>

          <nav className="nav-links" aria-label="Navegação principal">
            {items.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            {showPresetSwitcher && (
              <div className="preset-switcher" role="group" aria-label="Trocar tema visual">
                {PRESET_ORDER.map((id) => {
                  const meta = PRESETS[id];
                  const isActive = activePreset === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      className="preset-btn"
                      aria-pressed={isActive}
                      onClick={() => onSelectPreset(id)}
                      title={meta.description}
                    >
                      <span
                        className="preset-swatch"
                        style={{ backgroundColor: meta.swatch }}
                        aria-hidden="true"
                      />
                      <span>{meta.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <a href={cta.href} className="btn-primary nav-cta">
              {cta.label}
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        {items.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}

        {showPresetSwitcher && (
          <div>
            <p className="mono-tag" style={{ color: 'var(--ink-muted)', marginBottom: 10 }}>
              Tema visual
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {PRESET_ORDER.map((id) => {
                const meta = PRESETS[id];
                const isActive = activePreset === id;
                return (
                  <button
                    key={id}
                    type="button"
                    className="preset-btn"
                    aria-pressed={isActive}
                    style={{
                      minHeight: 44,
                      border: '1px solid var(--line-strong)',
                    }}
                    onClick={() => {
                      onSelectPreset(id);
                      setMenuOpen(false);
                    }}
                  >
                    <span
                      className="preset-swatch"
                      style={{ backgroundColor: meta.swatch }}
                      aria-hidden="true"
                    />
                    <span>{meta.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <a
          href={cta.href}
          className="btn-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => setMenuOpen(false)}
        >
          {cta.label}
        </a>
      </div>
    </>
  );
}

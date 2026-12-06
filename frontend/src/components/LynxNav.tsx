import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { LYNX_INVITE, lynxHome } from '../lynxSite';

const links = [
  { to: lynxHome, label: 'Overview' },
  { to: '/terms', label: 'Terms' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/support', label: 'Support' },
];

/** Tab row of the panel: quiet label, accent underline on the one you are on. */
const tabClass = ({ isActive }: { isActive: boolean }) =>
  [
    'relative py-3 text-sm font-medium transition-colors',
    isActive ? 'text-fg' : 'text-muted hover:text-fg',
    isActive ? 'after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:bg-accent-500' : '',
  ].join(' ');

const LynxNav: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <header className="lynx-bar sticky top-0 z-50 border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5">
        <Link to={lynxHome} className="flex items-center gap-2.5 py-3" onClick={() => setOpen(false)}>
          <img src="/Lynx/lynx-mark.svg" alt="" className="size-7" />
          <span className="text-base font-semibold tracking-tight text-fg">Lynx</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((item) => (
            <NavLink key={item.label} to={item.to} end className={tabClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={LYNX_INVITE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-lg bg-accent-500 px-4 text-sm font-semibold text-white shadow-sm shadow-accent-500/25 transition-colors hover:bg-accent-600"
          >
            Add to Discord
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-1 p-2 text-muted transition-colors hover:text-fg md:hidden"
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line px-5 py-3 md:hidden">
          <div className="flex flex-col">
            {links.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-2.5 text-sm font-medium transition-colors ${isActive ? 'text-accent-400' : 'text-muted hover:text-fg'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={LYNX_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-9 items-center justify-center rounded-lg bg-accent-500 px-4 text-sm font-semibold text-white"
            >
              Add to Discord
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default LynxNav;

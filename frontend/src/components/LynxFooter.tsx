import React from 'react';
import { Link } from 'react-router-dom';
import { LYNX_DISCORD, LYNX_SOURCE, lynxHome } from '../lynxSite';

const START_YEAR = 2021;

const LynxFooter: React.FC = () => {
  const year = new Date().getFullYear();
  const years = year > START_YEAR ? `${START_YEAR}-${year}` : `${START_YEAR}`;

  return (
    <footer>
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link to={lynxHome} className="flex items-center gap-2.5">
            <img src="/Lynx/lynx-mark.svg" alt="" className="size-6" />
            <span className="text-sm font-semibold tracking-tight text-fg">Lynx</span>
          </Link>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <Link to="/terms" className="text-muted transition-colors hover:text-fg">
              Terms of Service
            </Link>
            <Link to="/privacy" className="text-muted transition-colors hover:text-fg">
              Privacy Policy
            </Link>
            <Link to="/support" className="text-muted transition-colors hover:text-fg">
              Support
            </Link>
            <a
              href={LYNX_DISCORD}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-fg"
            >
              Discord
            </a>
            <a
              href={LYNX_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-fg"
            >
              Source
            </a>
            <a href="https://itzgalaxy.com" className="text-muted transition-colors hover:text-fg">
              ItzGalaxy
            </a>
          </nav>
        </div>

        <p className="mt-8 border-t border-line pt-6 text-center text-xs text-muted md:text-left">
          &copy; {years} Lynx | ItzGalaxy Web Services | All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default LynxFooter;

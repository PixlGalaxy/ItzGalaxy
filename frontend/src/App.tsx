import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import About from './pages/About';
import Resources from './pages/Resources';
import DurazznoApp from './pages/DurazznoApp';
import Lynx from './pages/Lynx';
import LynxTerms from './pages/LynxTerms';
import LynxPrivacy from './pages/LynxPrivacy';
import LynxSupport from './pages/LynxSupport';
import ItzGalaxyMCNetwork from './pages/ItzGalaxyMCNetwork';
import Terminal from './pages/Terminal';
import { ON_LYNX_HOST, LYNX_PATHS } from './lynxSite';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

/** The Lynx pages bring their own navigation, so the ItzGalaxy bar stays out of their way. */
const SiteNavbar: React.FC = () => {
  const { pathname } = useLocation();
  if (ON_LYNX_HOST || LYNX_PATHS.includes(pathname)) return null;
  return <Navbar />;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <SiteNavbar />
        <main className="flex-grow">
          <Routes>
            {/* On lynx.itzgalaxy.com the root is the Lynx landing; on itzgalaxy.com it lives at /lynx. */}
            <Route path="/" element={ON_LYNX_HOST ? <Lynx /> : <Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/durazznoapp" element={<DurazznoApp />} />
            <Route path="/lynx" element={<Lynx />} />
            <Route path="/terms" element={<LynxTerms />} />
            <Route path="/privacy" element={<LynxPrivacy />} />
            <Route path="/support" element={<LynxSupport />} />
            <Route path="/itzgalaxymcnetwork" element={<ItzGalaxyMCNetwork />} />
            <Route path="/terminal" element={<Terminal />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;

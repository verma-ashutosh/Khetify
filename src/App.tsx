import React, { useState, useEffect } from 'react';
import { AppProvider } from './state/AppContext';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { MobileFrame } from './components/MobileFrame';
import { DemoControlBar } from './components/DemoControlBar';
import { AppRouter } from './routes/AppRouter';

export const AppContent: React.FC = () => {
  // Read initial path from window location or GitHub Pages SPA redirect query ?p=
  const getInitialPath = (): string => {
    const searchParams = new URLSearchParams(window.location.search);
    const redirectedPath = searchParams.get('p');
    if (redirectedPath) {
      return '/' + redirectedPath.replace(/^\//, '');
    }
    return window.location.pathname || '/';
  };

  const [currentPath, setCurrentPath] = useState<string>(getInitialPath());
  const [showSplash, setShowSplash] = useState<boolean>(true);

  // Sync state with browser pushState navigation
  const navigateTo = (path: string) => {
    setCurrentPath(path);
    window.history.pushState({}, '', path);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      <MobileFrame>
        <DemoControlBar onNavigate={navigateTo} />
        <Navbar />
        <main className="max-w-7xl mx-auto">
          <AppRouter currentPath={currentPath} onNavigate={navigateTo} />
        </main>
        <BottomNav currentPath={currentPath} onNavigate={navigateTo} />
      </MobileFrame>
    </>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;

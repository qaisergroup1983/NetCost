import { useEffect, useState } from 'react';
import Login from './components/Login';
import Portal from './components/Portal';
import { clearSession, hasValidSession } from './lib/auth';

export default function App() {
  const [authed, setAuthed] = useState<boolean>(() => hasValidSession());
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Never let a missing or stalled video block the login screen.
    const fallback = window.setTimeout(() => setShowIntro(false), 4000);
    return () => window.clearTimeout(fallback);
  }, []);

  if (showIntro) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffffff',
        }}
      >
        <video
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={() => setShowIntro(false)}
          onError={() => setShowIntro(false)}
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            maxWidth: '100vw',
            maxHeight: '100dvh',
            objectFit: 'contain',
          }}
        >
          <source src="/logo%20animation.mp4" type="video/mp4" />
        </video>
      </div>
    );
  }

  if (!authed) return <Login onSuccess={() => setAuthed(true)} />;

  return (
    <Portal
      onLogout={() => {
        clearSession();
        setAuthed(false);
        window.scrollTo(0, 0);
      }}
    />
  );
}

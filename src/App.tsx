import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { Home } from './pages/Home';
import { MouseSpotlight } from './components/MouseSpotlight';
import { FloatingParticles } from './components/FloatingParticles';
import { FloatingContactButtons } from './components/FloatingContactButtons';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });
    (window as any).lenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      delete (window as any).lenis;
    };
  }, []);

  return (
    <>
      <MouseSpotlight />
      <FloatingParticles />
      <FloatingContactButtons />
      <Home />
    </>
  );
}

export default App;

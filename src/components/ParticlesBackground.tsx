import Particles, { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { useMemo } from 'react';

export default function ParticlesBackground() {
  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        number: { value: 38, density: { enable: true, area: 900 } },
        color: { value: ['#00F5D4', '#F15BB5', '#FEE440'] },
        opacity: { value: { min: 0.1, max: 0.45 } },
        size: { value: { min: 1, max: 3 } },
        links: {
          enable: true,
          distance: 140,
          color: '#00F5D4',
          opacity: 0.16,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.6,
          direction: 'none' as const,
          random: true,
          straight: false,
          outModes: { default: 'out' as const },
        },
      },
      interactivity: {
        events: { onHover: { enable: true, mode: 'grab' as const } },
        modes: { grab: { distance: 160, links: { opacity: 0.4 } } },
      },
    }),
    []
  );

  return (
    <ParticlesProvider init={loadSlim}>
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Particles id="portfolio-particles" options={options} />
      </div>
    </ParticlesProvider>
  );
}

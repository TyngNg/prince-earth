import { useRef, useState, useEffect } from 'react';
import Content from './components/Content';
import Star from './assets/start.png';
import Spline from '@splinetool/react-spline';
import { Application } from '@splinetool/runtime';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const initialized = useRef(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const onLoad = (spline: Application) => {
    if (initialized.current) return;
    initialized.current = true;

    const earth = spline.findObjectByName('Earth');
    const atmosphere = spline.findObjectByName('Atmosphere');
    const directionalLight = spline.findObjectByName('Directional Light');

    if (!earth || !atmosphere || !directionalLight) return;

    directionalLight.position.x = -10000;
    directionalLight.position.y = 50000;
    directionalLight.position.z = -100000;
    earth.position.y = -20000;
    atmosphere.position.y = -20000;
    earth.position.x = 3500;
    atmosphere.position.x = 3500;

    setIsLoaded(true);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const setup = (finalMaxScale: number) => {
        const getOffset1 = () => window.innerWidth * 0.25 * 250;
        const getOffset2 = () => -window.innerWidth * 0.25 * 200;

        gsap.set([earth.scale, atmosphere.scale], {
          x: finalMaxScale,
          y: finalMaxScale,
          z: finalMaxScale,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: 'main',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          [earth.rotation, atmosphere.rotation],
          { y: Math.PI * 2, ease: 'none', duration: 1 },
          0,
        );

        // 0% -> 25%
        tl.to(
          [earth.scale, atmosphere.scale],
          {
            x: 0.8 * finalMaxScale,
            y: 0.8 * finalMaxScale,
            z: 0.8 * finalMaxScale,
            ease: 'power1.inOut',
            duration: 0.25,
          },
          0,
        );
        tl.to(
          [earth.position, atmosphere.position],
          { x: () => getOffset1(), ease: 'power1.inOut', duration: 0.25 },
          0,
        );

        // 35% ->  60%
        tl.to(
          [earth.scale, atmosphere.scale],
          {
            x: 1 * finalMaxScale,
            y: 1 * finalMaxScale,
            z: 1 * finalMaxScale,
            ease: 'power1.inOut',
            duration: 0.25, // 0.60 - 0.35
          },
          0.35,
        );
        tl.to(
          [earth.position, atmosphere.position],
          { x: () => getOffset2(), ease: 'power1.inOut', duration: 0.25 },
          0.35,
        );

        // 70% -> 100%
        tl.to(
          [earth.scale, atmosphere.scale],
          {
            x: finalMaxScale * 2,
            y: finalMaxScale * 2,
            z: finalMaxScale * 2,
            ease: 'power1.out',
            duration: 0.3, // 1.0 - 0.7
          },
          0.7,
        );
        tl.to(
          [earth.position, atmosphere.position],
          { x: 0, ease: 'power1.out', duration: 0.3 },
          0.7,
        );

        return tl;
      };

      mm.add('(max-width: 639px)', () => setup(0.6));
      mm.add('(min-width: 640px)', () => setup(1));
    });

    return () => ctx.revert();
  };

  useEffect(() => {
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <main className="relative bg-black">
      <img
        src={Star}
        alt="Star"
        className="fixed inset-0 z-10 w-full h-full object-cover pointer-events-none"
      />

      <div
        className={`fixed inset-0 z-20 pointer-events-none transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        id="spline-container"
      >
        <Spline
          scene="https://prod.spline.design/ITQp9H5Na2-kEABd/scene.splinecode"
          onLoad={onLoad}
        />
      </div>

      <div className="relative z-30">
        <div className="h-screen">
          <h1 className="leading-[1.1] pt-19 mx-auto max-w-[20ch] uppercase text-center max-sm:text-[2.4rem] text-[4rem]">
            discover the planet
          </h1>
        </div>
        <Content />
      </div>
    </main>
  );
}

export default App;

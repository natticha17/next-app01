'use client';
import Button from './components/Button';
import LineWaves from './linewaves';

function Home() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0 pointer-events-none">
          <LineWaves
            speed={0.3}
            innerLineCount={40}
            outerLineCount={40}
            warpIntensity={1}
            rotation={-45}
            edgeFadeWidth={0}
            colorCycleSpeed={1}
            brightness={0.15}
            color1="#FFFFFF"
            color2="#444444"
            color3="#111111"
            enableMouseInteraction
            mouseInfluence={1.5}
          />
        </div>
         <div className="relative z-10 text-center px-4">
        <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter drop-shadow-2xl font-mono">
          Natticha
        </h1>
        <p className="text-gray-400 text-lg md:text-xl tracking-[0.5em] md:tracking-[1em] uppercase mt-4 font-mono block translate-x-[0.25em] md:translate-x-[0.5em]">
          Shopping
        </p>
        <div className="mt-8">
          <Button text="View" url="/order"/>
        </div>
      </div>
      </div>


  )
}

export default Home
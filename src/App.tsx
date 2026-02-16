import './App.css'
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, PerspectiveCamera } from '@react-three/drei';
import { Nucleus } from './components/Nucleus/Nucleus';
import { useAtomStore } from './store/useAtomStore';

function App() {
  const { protons, addProton, addNeutron, reset } = useAtomStore();

  return (
    <div className="relative h-screen w-full bg-black">
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-8">
        <div className="pointer-events-auto w-fit bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl">
          <h1 className="text-white text-3xl font-bold mb-1">Atomic Sandbox</h1>
          <p className="text-blue-400 font-mono tracking-widest uppercase text-xs">Nucleus Simulation v1.0</p>

          <div className="mt-4 space-y-2">
            <div className="flex justify-between gap-8 text-gray-400">
              <span>Protons:</span>
              <span className="text-white font-bold">{protons}</span>
            </div>
            <div className="flex justify-between gap-8 text-gray-400">
              <span>Stability:</span>
              <span className={protons > 20 ? "text-red-500 animate-pulse" : "text-green-500"}>
                {protons > 20 ? "DANGER" : "STABLE"}
              </span>
            </div>
          </div>
        </div>

        <div className="pointer-events-auto flex flex-col items-center gap-6 mb-8">
          <div className="flex gap-4">
            <button
              onClick={addProton}
              className="group relative px-8 py-3 bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white rounded-xl font-bold transition-all border border-red-600/50 active:scale-95 flex flex-col items-center"
            >
              <span className="text-xs uppercase opacity-70">Proton</span>
              <span className="text-xl">+1 p⁺</span>
            </button>

            <button
              onClick={addNeutron}
              className="group relative px-8 py-3 bg-blue-600/20 hover:bg-blue-600 text-blue-500 hover:text-white rounded-xl font-bold transition-all border border-blue-600/50 active:scale-95 flex flex-col items-center"
            >
              <span className="text-xs uppercase opacity-70">Neutron</span>
              <span className="text-xl">+1 n⁰</span>
            </button>
          </div>

          <button
            onClick={reset}
            className="text-gray-500 hover:text-white text-sm uppercase tracking-widest transition-colors"
          >
            Reset Atom
          </button>
        </div>
      </div>

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />

        <color attach="background" args={['#050505']} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />

        <Nucleus />

        <OrbitControls enablePan={false} minDistance={5} maxDistance={20} />
      </Canvas>
    </div>
  )
}

export default App

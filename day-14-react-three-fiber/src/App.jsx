import { Canvas } from "@react-three/fiber";
import Experience from "./components/Experience.jsx";
import { OrbitControls } from "@react-three/drei";

const App = () => {
  return (
    <>
      <div className="parent h-screen w-full bg-[#111]">
        <Canvas>
          <OrbitControls />
          <Experience />
        </Canvas>
      </div>
    </>
  )
}

export default App;

import { Canvas } from "@react-three/fiber";
import Experience from "./components/Experience.jsx";

const App = () => {
  return (
    <>
      <div className="parent bg-[#111] h-screen w-full">
        <Canvas>
          <Experience />
        </Canvas>
      </div>
    </>
  )
}

export default App

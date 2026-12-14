import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const App = () => {

  const [show, setShow] = useState(false);

  return (
    <div>
      <button
        onClick={() => {
          setShow((prev) => !prev);
        }}
      >
        Click Me
      </button>
      <AnimatePresence>
        { show && (
          <motion.div 
            className="box"
            initial={{ y: 300, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            exit={{ y: 300, opacity: 0 }}
          >
            {" "}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App

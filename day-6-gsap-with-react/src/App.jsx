import { motion } from "motion/react";

const App = () => {


  return (
    <div>
      <motion.div 
        className="box"
        initial={{ opacity: 0.1 }}
        animate={{ x: 700, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      ></motion.div>
    </div>
  )
}

export default App

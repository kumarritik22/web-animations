import { motion } from "motion/react";

const App = () => {


  return (
    <div>
      <div className="page"></div>
      <motion.div 
        className="box"
        initial={{ opacity: 0.1, scale: 0.7 }}
        // animate={{ x: 700, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeInOut"}}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 1 }}
      ></motion.div>
      <div className="page"></div>
    </div>
  )
}

export default App

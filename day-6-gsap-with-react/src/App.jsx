import { motion } from "motion/react";

const App = () => {

  const boxVariant = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      x: 800
    },
  };

  return (
    <div>
      <motion.div
        variants={boxVariant}
        className="box"
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.5, ease: "easeInOut"}}
      ></motion.div>

      <motion.div
        variants={boxVariant}
        className="box"
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.5, ease: "easeInOut"}}
      ></motion.div>

      <motion.div
        variants={boxVariant} 
        className="box"
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.5, ease: "easeInOut"}}
      ></motion.div>

      <motion.div
        variants={boxVariant} 
        className="box"
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.5, ease: "easeInOut"}}
      ></motion.div>

      <motion.div
        variants={boxVariant} 
        className="box"
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.5, ease: "easeInOut"}}
      ></motion.div>
    </div>
  )
}

export default App

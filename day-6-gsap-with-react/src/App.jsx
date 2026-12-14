import { motion } from "motion/react";

const App = () => {

  const containerVariant = {
    hidden: {},
    visible: {},
  };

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
        className="containerDiv"
        variants={containerVariant}
        initial= "hidden"
        animate= "visible"
        transition={{ staggerChildren: 0.1 }}
      >
        <motion.div
          className="box"
          variants={boxVariant}
          transition={{ duration: 1, ease: "easeInOut"}}
        ></motion.div>

        <motion.div
          className="box"
          variants={boxVariant}
          transition={{ duration: 1, ease: "easeInOut"}}
        ></motion.div>

        <motion.div
          className="box"
          variants={boxVariant} 
          transition={{ duration: 1, ease: "easeInOut"}}
        ></motion.div>

        <motion.div
          className="box"
          variants={boxVariant} 
          transition={{ duration: 1, ease: "easeInOut"}}
        ></motion.div>

        <motion.div
          className="box"
          variants={boxVariant} 
          transition={{ duration: 1, ease: "easeInOut"}}
        ></motion.div>
      </motion.div>
    </div>
  )
}

export default App

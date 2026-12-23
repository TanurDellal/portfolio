import { useEffect } from "react";
import { motion, animate } from "framer-motion";
import { useAuroraColours, COLOURS } from "./auroraColours";

const AuroraBackground = () => {
  const { colour, backgroundImage } = useAuroraColours();

  useEffect(() => {
    animate(colour, COLOURS, {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
  }, [colour]);
  return (
    <motion.div
      style={{
        height: "100vh",
        width: "100vw",
        maxWidth: "100vw",
        overflow: "hidden",
        position: "fixed",
        zIndex: -1,
        left: 0,
        backgroundImage,
      }}
    >
      <div className="starfield" aria-hidden="true" />
    </motion.div>
  );
};

export default AuroraBackground;

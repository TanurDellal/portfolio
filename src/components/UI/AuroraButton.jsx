// ButtonComponent.js
import { motion, animate } from "framer-motion";
import { useAuroraColours, COLOURS } from "../page/auroraColours";
import { useEffect } from "react";

const AuroraButton = () => {
  const { colour, border, boxShadow } = useAuroraColours();

  // Apply animation for the button
  useEffect(() => {
    animate(colour, COLOURS, {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
  }, [colour]);

  const viewProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.button
      style={{
        padding: "10px 20px",
        border,
        boxShadow,
        color: "#fff",
        backgroundColor: "#020617",
        cursor: "pointer",
        borderRadius: "25px",
        marginTop: "40px",
      }}
      onClick={viewProjects}
      type="button"
    >
      View My Work
    </motion.button>
  );
};

export default AuroraButton;

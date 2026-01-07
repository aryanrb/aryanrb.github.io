import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isClicking, setIsClicking] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring for cursor movement
  const cursorX = useSpring(mouseX, { stiffness: 500, damping: 28 });
  const cursorY = useSpring(mouseY, { stiffness: 500, damping: 28 });

  // Calculate rotation based on movement (simulating spin)
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let lastX = 0;
    let lastY = 0;

    const mouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      // Simple rotation logic based on distance moved
      const dist = Math.sqrt(Math.pow(e.clientX - lastX, 2) + Math.pow(e.clientY - lastY, 2));
      if (dist > 1) {
        setRotation(prev => prev + dist * 2); 
      }
      lastX = e.clientX;
      lastY = e.clientY;
    };
    
    const mouseDown = () => setIsClicking(true);
    const mouseUp = () => setIsClicking(false);

    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("mousedown", mouseDown);
    window.addEventListener("mouseup", mouseUp);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("mousedown", mouseDown);
      window.removeEventListener("mouseup", mouseUp);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[100] pointer-events-none hidden md:block"
      style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
    >
      <motion.div
        animate={{ 
          scale: isClicking ? 0.8 : 1,
        }}
        transition={{ type: "tween", ease: "linear", duration: 0.1 }}
      >
        {/* Cricket Ball Design */}
        <div 
            className="w-8 h-8 bg-[#DC143C] rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.4)] border border-red-900 relative overflow-hidden"
            style={{ transform: `rotate(${rotation}deg)` }}
        >
          {/* Shine */}
          <div className="absolute top-1 left-2 w-3 h-2 bg-white/40 rounded-full blur-[2px]" />
          
          {/* Seam Stitching - Vertical */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-[8px] bg-[#f0e6d2]/20 border-x-[1px] border-white/40 flex flex-col items-center justify-center gap-[2px]">
            {[...Array(6)].map((_, i) => (
               <div key={i} className="w-full h-[1px] bg-white/50" />
            ))}
          </div>
          
          {/* Seam Ring - Perpendicular */}
          <div className="absolute inset-0 border-[2px] border-white/10 rounded-full transform rotate-90 scale-100 pointer-events-none" />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CustomCursor;
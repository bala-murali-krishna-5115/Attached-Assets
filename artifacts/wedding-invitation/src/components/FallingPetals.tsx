import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Petal {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  rotation: number;
}

export function FallingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate static petals initially
    const newPetals = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage of screen width
      y: -20 - Math.random() * 20, // start above screen
      size: 10 + Math.random() * 15, // size in px
      duration: 10 + Math.random() * 15, // fall duration
      delay: Math.random() * 20, // initial delay
      rotation: Math.random() * 360,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute rounded-full bg-primary/20"
          style={{
            left: `${petal.x}%`,
            width: petal.size,
            height: petal.size * 0.8,
            borderTopLeftRadius: "50%",
            borderBottomRightRadius: "50%",
            backgroundColor: "hsl(var(--primary) / 0.4)",
            boxShadow: "0 0 10px hsl(var(--primary) / 0.2)",
          }}
          initial={{
            y: "-10vh",
            x: `${petal.x}vw`,
            rotate: petal.rotation,
            opacity: 0,
          }}
          animate={{
            y: "110vh",
            x: `${petal.x + (Math.random() * 20 - 10)}vw`,
            rotate: petal.rotation + 360 * (Math.random() > 0.5 ? 1 : -1),
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

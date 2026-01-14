// src/components/AnimatedDots.tsx
import React, { useEffect, useState } from "react";

const AnimatedDots: React.FC = () => {
  const [dots, setDots] = useState(".");

  useEffect(() => {
    const id = setInterval(() => {
      setDots((prev) => (prev.length === 3 ? "." : prev + "."));
    }, 450); // speed of animation
    return () => clearInterval(id);
  }, []);

  return <span>{dots}</span>;
};

export default AnimatedDots;

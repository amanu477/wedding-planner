import { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
}

export default function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 10,
      size: 6 + Math.random() * 12,
      opacity: 0.3 + Math.random() * 0.5,
    }));
    setPetals(generated);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {petals.map((petal) => (
        <div
          key={petal.id}
          style={{
            position: "absolute",
            left: `${petal.left}%`,
            bottom: "-20px",
            width: `${petal.size}px`,
            height: `${petal.size * 1.4}px`,
            opacity: petal.opacity,
            borderRadius: "50% 0 50% 0",
            background: `hsl(${340 + Math.random() * 20} 50% ${70 + Math.random() * 20}%)`,
            animation: `float-up ${petal.duration}s ${petal.delay}s linear infinite, sway ${3 + Math.random() * 4}s ${petal.delay}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}

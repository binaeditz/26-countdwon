import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number;
  pz: number;
}

interface StarfieldProps {
  speedMultiplier: number; // To speed up effects as countdown nears 0
}

const Starfield: React.FC<StarfieldProps> = ({ speedMultiplier }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const requestRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    // Resize handler
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();

    // Initialize stars
    const numStars = 800;
    const initStars = () => {
      const stars: Star[] = [];
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * width - width / 2,
          y: Math.random() * height - height / 2,
          z: Math.random() * width,
          pz: Math.random() * width // previous z
        });
      }
      starsRef.current = stars;
    };
    initStars();

    const animate = () => {
      // Clear with trail effect
      ctx.fillStyle = `rgba(5, 5, 10, ${0.3 * Math.min(1, speedMultiplier)})`;
      ctx.fillRect(0, 0, width, height);
      
      const cx = width / 2;
      const cy = height / 2;
      
      const stars = starsRef.current;
      const speed = 5 * speedMultiplier;

      for (let i = 0; i < numStars; i++) {
        const star = stars[i];
        
        // Update Z (depth)
        star.z -= speed;
        
        // Reset if passed screen
        if (star.z <= 0) {
          star.z = width;
          star.pz = width;
          star.x = Math.random() * width - width / 2;
          star.y = Math.random() * height - height / 2;
        }

        // Project 3D to 2D
        const x = cx + (star.x / star.z) * width;
        const y = cy + (star.y / star.z) * height;
        
        const px = cx + (star.x / star.pz) * width;
        const py = cy + (star.y / star.pz) * height;
        
        star.pz = star.z;

        // Draw Line (Streak)
        const s = (1 - star.z / width);
        ctx.beginPath();
        ctx.strokeStyle = `rgba(100, 200, 255, ${s})`;
        ctx.lineWidth = s * 2;
        ctx.moveTo(px, py);
        ctx.lineTo(x, y);
        ctx.stroke();
        
        // Draw Star Head
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${s})`;
        ctx.arc(x, y, s * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(requestRef.current);
    };
  }, [speedMultiplier]);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default Starfield;

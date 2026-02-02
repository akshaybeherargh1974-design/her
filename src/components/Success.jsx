import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

const Success = () => {
  useEffect(() => {
    // Trigger confetti on mount
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4d6d', '#ff85a1']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4d6d', '#ff85a1']
      });
    }, 150);
  }, []);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-valentine-light text-center px-4">
      <h1 className="text-6xl font-bold text-valentine-red mb-4">YAYYY! ❤️</h1>
      <p className="text-2xl text-gray-700">I knew you'd say yes! See you on Feb 14th.</p>
      {/* You can add a cute Sanji or Chopper gif here from your One Piece interest */}
    </div>
  );
};

export default Success;
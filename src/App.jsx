import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import './App.css';

function App() {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ top: 'auto', left: 'auto' });
  const [yesSize, setYesSize] = useState(1);
  const [noText, setNoText] = useState("No");

  // Trigger confetti when she clicks 'Yes'
  useEffect(() => {
    if (isAccepted) {
      const duration = 5 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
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

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [isAccepted]);

  const handleNoInteraction = () => {
    // 1. Make Yes button bigger
    setYesSize(prev => prev + 0.3);

    // 2. Change No button text
    const phrases = ["Really?", "Are you sure?", "Pookie please!", "Think again!", "You're clicking the wrong one!"];
    setNoText(phrases[Math.floor(Math.random() * phrases.length)]);

    // 3. Move No button to a random spot
    const x = Math.random() * 80 + 10; // keep it within 10-90% of screen
    const y = Math.random() * 80 + 10;
    setNoButtonPos({ top: `${y}%`, left: `${x}%`, position: 'absolute' });
  };

  // --- THE SUCCESS PAGE ---
  if (isAccepted) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-valentine-light text-center p-4">
        <h1 className="text-6xl font-bold text-valentine-red mb-4 drop-shadow-lg">YAYYY! ❤️</h1>
        <p className="text-2xl text-gray-700 font-medium">I knew you'd say yes! See you on Feb 14th.</p>
        <div className="mt-8 text-4xl">🥰🚀✨</div>
      </div>
    );
  }

  // --- THE MAIN PROPOSAL PAGE ---
  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll scroll-smooth bg-valentine-light">
      
      {/* SECTION 1: PERKS */}
      <section className="snap-start h-screen flex flex-col items-center justify-center p-10">
        <h2 className="text-4xl font-bold text-valentine-red mb-10 italic">Perks of Being My Valentine</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <div className="p-6 bg-white rounded-2xl shadow-md border-2 border-transparent hover:border-valentine-pink transition-all">
            <h3 className="font-bold text-xl text-valentine-red">Full-Stack Commitment</h3>
            <p>I'll debug your problems like I debug my MERN apps.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md border-2 border-transparent hover:border-valentine-pink transition-all">
            <h3 className="font-bold text-xl text-valentine-red">Reliable & Scalable</h3>
            <p>A 2-star CodeChef rating means I don't give up easily.</p>
          </div>
        </div>
        <p className="mt-10 animate-bounce text-valentine-pink">Scroll down for more... ↓</p>
      </section>

      {/* SECTION 2: MEMORIES (Simplified Slideshow) */}
      <section className="snap-start h-screen flex flex-col items-center justify-center bg-white p-10">
        <h2 className="text-4xl font-bold text-center mb-8">Our Moments</h2>
        <div className="w-full max-w-md bg-gray-100 h-96 rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden border-8 border-white">
          <p className="text-gray-400 italic font-serif text-lg">Add your photos from your "Moments" app here!</p>
        </div>
      </section>

      {/* SECTION 3: THE PROPOSAL */}
      <section className="snap-start h-screen flex flex-col items-center justify-center relative bg-valentine-light overflow-hidden">
        <h1 className="text-5xl font-bold text-valentine-red mb-12 text-center drop-shadow-sm px-4">
          Will you be my Valentine?
        </h1>
        
        // inside your Section 3: THE PROPOSAL
<div className="flex gap-6 items-center">
  <button 
    onClick={() => setIsAccepted(true)}
    style={{ transform: `scale(${yesSize})` }}
    className="px-10 py-4 bg-green-500 text-white rounded-full font-bold shadow-xl hover:bg-green-600 transition-all z-50"
  >
    Yes
  </button>

  <button 
    // Logic moved from onMouseEnter to onClick
    onClick={handleNoInteraction} 
    style={noButtonPos}
    className="px-10 py-4 bg-valentine-red text-white rounded-full font-bold shadow-lg whitespace-nowrap"
  >
    {noText}
  </button>
</div>
      </section>
    </div>
  );
}

export default App;
import { useState, useEffect } from "react";

const Intro = ({ onComplete }) => {
  const [stage, setStage] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Sequence Timers
    const timers = [
      setTimeout(() => setStage(1), 500),   // Stage 1: The Line (Precision)
      setTimeout(() => setStage(2), 2000),  // Stage 2: The Blocks (Growth)
      setTimeout(() => setStage(3), 3800),  // Stage 3: The Name Reveal
      setTimeout(() => setIsFadingOut(true), 6000), // Stage 4: Trigger fade out
      setTimeout(onComplete, 7000)          // Stage 5: Unmount component completely
    ];

    return () => timers.forEach(clearTimeout); // Cleanup on unmount
  }, [onComplete]);

  // Early skip handler
  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(onComplete, 800); // Wait for fade out before unmounting
  };

  return (
    <div 
      className={`fixed inset-0 z-100 bg-finance-dark flex flex-col items-center justify-center overflow-hidden transition-opacity duration-1000 ease-in-out ${
        isFadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Skip Intro Button */}
      <button 
        onClick={handleSkip}
        className="absolute top-8 right-8 text-finance-muted hover:text-white text-sm tracking-widest uppercase transition-colors z-50"
      >
        Skip Intro
      </button>

      <div className="relative w-full max-w-2xl flex flex-col items-center justify-center h-64">
        
        {/* ========================================= */}
        {/* STAGE 1 & 2: Precision & Growth Animation */}
        {/* ========================================= */}
        <div className={`absolute flex flex-col items-center transition-all duration-1000 ${
          stage >= 3 ? 'opacity-0 -translate-y-10 scale-95' : 'opacity-100 translate-y-0 scale-100'
        }`}>
          
          {/* The "Precision" Line */}
          <div className={`h-0.5 bg-finance-accent transition-all duration-1000 ease-out mb-8 ${
            stage >= 1 ? 'w-64 md:w-96 opacity-100' : 'w-0 opacity-0'
          }`}></div>

          {/* The "Growth" Bars */}
          <div className="flex items-end gap-3 h-16 mb-6">
            {[1, 2, 3, 4].map((bar) => (
              <div 
                key={bar}
                className={`w-3 bg-finance-light transition-all duration-700 ease-out ${
                  stage >= 2 ? 'opacity-100' : 'opacity-0 h-0'
                }`}
                style={{ 
                  height: stage >= 2 ? `${bar * 25}%` : '0%',
                  transitionDelay: `${bar * 150}ms` 
                }}
              ></div>
            ))}
          </div>

          <p className={`text-finance-light tracking-[0.3em] font-medium transition-opacity duration-700 ${
            stage >= 2 ? 'opacity-100' : 'opacity-0'
          }`}>
            PRECISION & GROWTH
          </p>
        </div>

        {/* ========================================= */}
        {/* STAGE 3: Final Name Reveal                */}
        {/* ========================================= */}
        <div className={`absolute flex flex-col items-center transition-all duration-1000 delay-300 ${
          stage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight mb-4">
            PIYUSH THANVI<span className="text-finance-accent">.</span>
          </h1>
          <div className="flex items-center gap-4 text-finance-muted text-xs md:text-sm tracking-widest uppercase">
            <span>Finance</span>
            <span className="w-1.5 h-1.5 rounded-full bg-finance-accent"></span>
            <span>Legal</span>
            <span className="w-1.5 h-1.5 rounded-full bg-finance-accent"></span>
            <span>Compliance</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Intro;
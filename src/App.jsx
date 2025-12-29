import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  Wind, 
  Sun, 
  ShieldAlert, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

/**
 * Bridges of Peace - 2026 Countdown
 * A symbolic journey from conflict to reconciliation.
 */

const App = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });
  const [isLoaded, setIsLoaded] = useState(false);

  // Target: January 1, 2026
  const targetDate = useMemo(() => new Date('2026-01-01T00:00:00'), []);

  useEffect(() => {
    setIsLoaded(true);
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  // Calculate "Peace Progress" - closer to 2026 = more peaceful visuals
  const totalDuration = targetDate - new Date('2024-01-01T00:00:00');
  const currentDiff = targetDate - new Date();
  const peaceProgress = 1 - Math.max(0, Math.min(1, currentDiff / totalDuration));

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans overflow-hidden flex flex-col items-center justify-center relative">
      
      {/* Dynamic Background Layer */}
      <div className="absolute inset-0 z-0">
        {/* War/Shadow Layer */}
        <motion.div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(40,10,10,0.8)_0%,_rgba(0,0,0,1)_100%)]"
          animate={{ opacity: 1 - peaceProgress }}
        />
        
        {/* Peace/Light Layer */}
        <motion.div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(20,60,40,0.6)_0%,_rgba(2,6,23,1)_100%)]"
          animate={{ opacity: peaceProgress }}
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: "110%", 
              scale: Math.random() * 2,
              opacity: 0 
            }}
            animate={{ 
              y: "-10%", 
              opacity: [0, 0.5, 0],
              backgroundColor: peaceProgress > 0.5 ? "#fde68a" : "#ef4444" 
            }}
            transition={{ 
              duration: 5 + Math.random() * 10, 
              repeat: Infinity, 
              delay: Math.random() * 10 
            }}
            style={{ width: '4px', height: '4px' }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-4xl px-6 text-center">
        
        {/* Symbolic Transition Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="mb-8"
        >
          <div className="flex justify-center items-center gap-4 mb-4">
            <motion.div
              animate={{ 
                rotate: peaceProgress * 360,
                color: peaceProgress > 0.5 ? "#10b981" : "#94a3b8"
              }}
            >
              {peaceProgress > 0.5 ? <ShieldCheck size={40} /> : <ShieldAlert size={40} />}
            </motion.div>
            <h2 className="text-xl md:text-2xl font-light tracking-[0.2em] uppercase">
              Bridges Toward 2026
            </h2>
          </div>
          
          <p className="text-slate-400 max-w-lg mx-auto italic">
            "Honoring the past by building a future where peace is our common ground."
          </p>
        </motion.div>

        {/* The Flag & Transition Visual */}
        <div className="relative h-48 md:h-64 flex items-center justify-center mb-12">
          {/* Cambodian Flag Image with Waving Animation */}
          <motion.div 
            className="relative w-64 h-40 md:w-80 md:h-48 rounded-lg shadow-2xl overflow-hidden border border-white/20"
            initial={{ rotateY: -20, rotateX: 5 }}
            animate={{ 
              rotateY: [-15, -25, -15],
              rotateX: [5, 10, 5],
              skewY: [0, 2, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            whileHover={{ scale: 1.05 }}
          >
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/8/83/Flag_of_Cambodia.svg" 
              alt="Flag of Cambodia" 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.classList.add('bg-red-600');
              }}
            />
            
            {/* Overlay Shimmer / Lighting Effect to simulate silk folds */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-black/20 via-white/10 to-black/20"
              animate={{ 
                opacity: [0.3, 0.5, 0.3],
                x: ['-20%', '20%', '-20%'] 
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Peace Symbols Orbiting */}
          <AnimatePresence>
            {isLoaded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 pointer-events-none"
              >
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <motion.div 
                    className="absolute -top-12 left-1/2 -translate-x-1/2 text-emerald-400"
                    animate={{ scale: [1, 1.3, 1], rotate: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Wind size={32} />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Countdown Timer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <CountdownBlock value={timeLeft.days} label="Days" />
          <CountdownBlock value={timeLeft.hours} label="Hours" />
          <CountdownBlock value={timeLeft.minutes} label="Minutes" />
          <CountdownBlock value={timeLeft.seconds} label="Seconds" />
        </div>

        {/* Narrative Section */}
        <motion.div 
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-left"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="p-4 bg-emerald-500/20 rounded-full text-emerald-400">
              <Heart size={32} fill="currentColor" fillOpacity={0.2} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">A Journey of Reconciliation</h3>
              <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                As we approach 2026, we remember the strength of the human spirit to heal. 
                What were once lines of division are now pathways of cooperation. 
                This countdown represents our collective movement away from the shadows of conflict 
                and toward a permanent sunrise of peace between neighbors.
              </p>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-500">
              <span>Healing</span>
              <ArrowRight size={12} />
              <span>Unity</span>
              <ArrowRight size={12} />
              <span>Future</span>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-white text-slate-950 rounded-full font-bold text-sm flex items-center gap-2"
            >
              Spread the Light <Sparkles size={16} />
            </motion.button>
          </div>
        </motion.div>

        {/* Footer */}
        <p className="mt-12 mb-4 text-slate-600 text-xs tracking-tighter uppercase">
          Transitioning from Fire to Light &bull; 2026 Peace Protocol
        </p>
      </div>
    </div>
  );
};

const CountdownBlock = ({ value, label }) => {
  return (
    <motion.div 
      className="bg-slate-900/50 border border-white/5 rounded-xl p-4 md:p-6"
      whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
    >
      <motion.div 
        key={value}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-4xl md:text-6xl font-bold font-mono text-white mb-1"
      >
        {String(value).padStart(2, '0')}
      </motion.div>
      <div className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-slate-500">
        {label}
      </div>
    </motion.div>
  );
};

export default App;
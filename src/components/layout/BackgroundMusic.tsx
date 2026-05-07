'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Volume1 } from 'lucide-react';

export const BackgroundMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [showSlider, setShowSlider] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.error("Playback blocked by browser:", err);
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div 
      className="fixed bottom-10 right-10 z-[100] flex items-center gap-4"
      onMouseEnter={() => setShowSlider(true)}
      onMouseLeave={() => setShowSlider(false)}
    >
      <audio
        ref={audioRef}
        src="/fellow fellow - Best Year.mp3"
        loop
      />

      <AnimatePresence>
        {showSlider && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="glass-panel px-4 py-2 rounded-full flex items-center gap-3 border border-white/20"
          >
            <Volume1 size={12} className="text-white/40" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-24 h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-pink-500"
            />
            <Volume2 size={12} className="text-white/40" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={togglePlay}
        className={`p-4 rounded-full shadow-2xl transition-all duration-500 ${
          isPlaying 
            ? 'bg-white text-black' 
            : 'bg-black text-white border border-white/10'
        }`}
      >
        {isPlaying ? (
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Volume2 size={20} />
          </motion.div>
        ) : (
          <VolumeX size={20} className="opacity-40" />
        )}
      </motion.button>
    </div>
  );
};

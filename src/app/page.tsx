'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ChevronRight, ArrowRight, Camera, Zap } from 'lucide-react';
import { useBoothStore } from '@/store/useBoothStore';
import { WebcamCapture } from '@/components/camera/WebcamCapture';
import { FrameSelector } from '@/components/features/FrameSelector';
import { StudioNoteInput } from '@/components/features/StudioNoteInput';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();
  const { status, setStatus, selectedFrame, resetBooth, snapshots } = useBoothStore();
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [isPressingLogo, setIsPressingLogo] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Easter Egg Logic (Long-press 3s)
  const handleLogoMouseDown = () => {
    setIsPressingLogo(true);
    timerRef.current = setTimeout(() => {
      setShowEasterEgg(true);
      setIsPressingLogo(false);
    }, 3000);
  };

  const handleLogoMouseUp = () => {
    setIsPressingLogo(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const goToSelection = () => setStatus('selecting');
  const startBooth = () => {
    if (selectedFrame) setStatus('counting');
  };
  const finalizeSession = () => setStatus('processing');

  useEffect(() => {
    if (status === 'idle' && snapshots.length > 0) resetBooth();
  }, [status, snapshots.length, resetBooth]);

  useEffect(() => {
    if (status === 'processing') router.push('/preview');
  }, [status, router]);

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] flex flex-col items-center justify-center p-6 overflow-hidden relative selection:bg-pink-100 selection:text-pink-600">
      {/* Editorial Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-10%] w-[70vw] h-[70vw] bg-pink-100/40 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -40, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-blue-50/30 blur-[100px] rounded-full" 
        />
      </div>

      <div className="z-10 w-full max-w-5xl flex flex-col items-center">
        {/* Logo Section */}
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative mb-24 text-center"
        >
          <motion.div
            onMouseDown={handleLogoMouseDown}
            onMouseUp={handleLogoMouseUp}
            onMouseLeave={handleLogoMouseUp}
            onTouchStart={handleLogoMouseDown}
            onTouchEnd={handleLogoMouseUp}
            animate={{ scale: isPressingLogo ? 0.95 : 1 }}
            className="cursor-pointer select-none relative group"
          >
            <h1 className="text-8xl md:text-[10rem] font-serif tracking-tighter flex items-center justify-center gap-4 transition-all duration-1000 group-hover:tracking-normal leading-none">
              Snap<span className="text-pink-500 italic">Punch</span>
            </h1>
            
            <AnimatePresence>
              {isPressingLogo && (
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 3, ease: "linear" }}
                  className="absolute -bottom-6 left-0 h-0.5 bg-pink-500/40 rounded-full"
                />
              )}
            </AnimatePresence>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-4 mt-8"
          >
            <div className="h-px w-12 bg-gray-200" />
            <p className="text-[10px] uppercase tracking-[0.6em] text-gray-400 font-black">
              Digital Memory Studio
            </p>
            <div className="h-px w-12 bg-gray-200" />
          </motion.div>
        </motion.div>

        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              className="flex flex-col items-center"
            >
              <div className="flex flex-col sm:flex-row items-center gap-10">
                <button
                  onClick={goToSelection}
                  className="group relative bg-[#1a1a1a] text-white px-16 py-7 rounded-full text-[11px] font-black uppercase tracking-[0.4em] overflow-hidden transition-all duration-700 hover:px-20 active:scale-95"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Start Experience
                    <ChevronRight size={18} className="transition-transform duration-500 group-hover:translate-x-2" />
                  </span>
                  <div className="absolute inset-0 bg-linear-to-r from-pink-500 to-rose-500 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
                </button>
                
                <button 
                  onClick={() => router.push('/gallery')} 
                  className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.5em] text-gray-400 hover:text-black transition-all duration-500"
                >
                  <Sparkles size={16} className="text-pink-400 group-hover:rotate-30 transition-transform duration-500" />
                  Visit Gallery
                </button>
              </div>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-20 text-gray-400 font-serif italic text-xl tracking-tight"
              >
                &quot;Capturing the moments that define your story.&quot;
              </motion.p>
            </motion.div>
          )}

          {status === 'selecting' && (
            <motion.div
              key="selecting"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60, filter: "blur(10px)" }}
              className="w-full flex flex-col items-center"
            >
              <div className="mb-16 text-center space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 text-pink-500 text-[9px] font-black uppercase tracking-[0.3em] mb-4"
                >
                  <Zap size={10} fill="currentColor" /> Step One
                </motion.div>
                <h2 className="text-5xl md:text-6xl font-serif italic tracking-tight">Curate Your Frame</h2>
                <p className="text-[10px] uppercase tracking-[0.5em] text-gray-400 font-bold">Choose a layout that resonates with your vision</p>
              </div>
              
              <div className="w-full max-w-4xl px-4">
                <FrameSelector />
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 20 }}
                className="mt-20"
              >
                <button
                  disabled={!selectedFrame}
                  onClick={startBooth}
                  className={`group relative px-24 py-6 rounded-full text-[11px] font-black uppercase tracking-[0.4em] transition-all duration-700 shadow-2xl overflow-hidden active:scale-95 ${
                    selectedFrame
                      ? 'bg-pink-500 text-white shadow-pink-500/20'
                      : 'bg-gray-100 text-gray-300 cursor-not-allowed scale-95 opacity-50'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Enter Studio
                    <Camera size={18} className="group-hover:rotate-12 transition-transform duration-500" />
                  </span>
                  {selectedFrame && (
                    <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
                  )}
                </button>
              </motion.div>
            </motion.div>
          )}

          {(status === 'counting' || status === 'capturing') && (
            <motion.div
              key="booth"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full flex flex-col items-center"
            >
              <div className="w-full max-w-4xl glass-card rounded-[40px] overflow-hidden shadow-2xl border-4 border-white">
                <WebcamCapture />
              </div>
            </motion.div>
          )}

          {status === 'customizing' && (
            <motion.div
              key="customizing"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-2xl mx-auto flex flex-col items-center space-y-16"
            >
              <div className="text-center space-y-4">
                <h2 className="text-6xl font-serif italic tracking-tight leading-tight">The Final <br/><span className="text-pink-500">Editorial</span></h2>
                <p className="text-[10px] uppercase tracking-[0.5em] text-gray-400 font-bold">Compose a thought to anchor this moment</p>
              </div>
              
              <div className="w-full glass-card p-12 rounded-[50px] border border-white/60">
                <StudioNoteInput />
              </div>

              <button
                onClick={finalizeSession}
                className="group relative bg-[#1a1a1a] text-white px-28 py-7 rounded-full text-[11px] font-black uppercase tracking-[0.4em] shadow-2xl hover:px-32 transition-all duration-700 overflow-hidden active:scale-95"
              >
                <span className="relative z-10 flex items-center gap-4">
                  Finalize Collection
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-500" />
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-pink-600 to-rose-600 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Easter Egg Overlay */}
      <AnimatePresence>
        {showEasterEgg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-black/98 backdrop-blur-[100px] flex items-center justify-center p-12 overflow-hidden"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className="max-w-2xl text-center relative"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-pink-500/30 blur-[150px] rounded-full" />
              
              <motion.div
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <Heart className="w-24 h-24 text-pink-500 mx-auto mb-16 fill-pink-500 drop-shadow-[0_0_30px_rgba(236,72,153,0.5)]" />
              </motion.div>
              
              <h2 className="text-7xl md:text-9xl font-serif text-white mb-10 italic leading-none tracking-tighter">Happy Birthday, <br/><span className="text-pink-500">Punch!</span></h2>
              <p className="text-pink-100/70 leading-relaxed text-3xl font-serif italic mb-20 max-w-lg mx-auto">
                &quot;It is rare to find someone who is perfect for you. I am so happy that you came into my life. I wish you the best on your birthday, and every day after that. I love you.&quot;
              </p>
              
              <button
                onClick={() => setShowEasterEgg(false)}
                className="group text-[10px] uppercase tracking-[0.7em] text-white/40 hover:text-white transition-all duration-700 py-5 px-12 border border-white/10 rounded-full hover:border-white/30"
              >
                <span className="group-hover:tracking-[1em] transition-all duration-700">Return to Studio</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

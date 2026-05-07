'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Webcam from 'react-webcam';
import { motion, AnimatePresence } from 'framer-motion';
import { useBoothStore } from '@/store/useBoothStore';
import { Play, Check, Loader2, Camera, Zap, AlertCircle } from 'lucide-react';
import Image from 'next/image';

const COUNTDOWN_TIME = 7; 
const REVIEW_TIME = 3;

type CapturePhase = 'waiting' | 'counting' | 'capturing' | 'reviewing';

export const WebcamCapture = () => {
  const webcamRef = useRef<Webcam>(null);
  const [countdown, setCountdown] = useState(COUNTDOWN_TIME);
  const [phase, setPhase] = useState<CapturePhase>('waiting');
  const [lastCaptured, setLastCaptured] = useState<string | null>(null);
  const [isFlash, setIsFlash] = useState(false);
  const [showShutter, setShowShutter] = useState(false);

  const { 
    selectedFrame, 
    currentSlot, 
    addSnapshot, 
    nextSlot, 
    setStatus 
  } = useBoothStore();

  const flipImage = (base64: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.translate(canvas.width, 0);
          ctx.scale(-1, 1);
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/jpeg', 0.9));
        }
      };
      img.src = base64;
    });
  };

  const captureSnapshot = useCallback(async () => {
    // Mechanical Shutter Sequence
    setShowShutter(true);
    setIsFlash(true);
    
    setTimeout(() => setIsFlash(false), 100);
    setTimeout(() => setShowShutter(false), 300);

    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      const mirroredImg = await flipImage(imageSrc);
      addSnapshot(mirroredImg);
      setLastCaptured(mirroredImg);
      
      if (selectedFrame && currentSlot < selectedFrame.slots - 1) {
        setTimeout(() => setPhase('reviewing'), 400);
      } else {
        setTimeout(() => setStatus('customizing'), 1500);
      }
    }
  }, [addSnapshot, selectedFrame, currentSlot, setStatus]);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    
    if (phase === 'counting') {
      if (countdown > 0) {
        timer = setInterval(() => setCountdown(prev => prev - 1), 1000);
      } else {
        captureSnapshot();
      }
    } else if (phase === 'reviewing') {
      timer = setTimeout(() => {
        nextSlot();
        setCountdown(COUNTDOWN_TIME);
        setPhase('counting');
        setLastCaptured(null);
      }, REVIEW_TIME * 1000);
    }

    return () => {
      if (timer) {
        clearInterval(timer);
        clearTimeout(timer);
      }
    };
  }, [phase, countdown, nextSlot, captureSnapshot]);

  const startSession = () => {
    setPhase('counting');
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-[40px] overflow-hidden bg-[#050505] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)] aspect-[4/3] group border-8 border-[#1a1a1a]">
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        videoConstraints={{ facingMode: "user", width: 1280, height: 720 }}
        mirrored={true}
        className="w-full h-full object-cover opacity-80"
      />

      {/* Mechanical Shutter Overlay */}
      <AnimatePresence>
        {showShutter && (
          <div className="absolute inset-0 z-50 pointer-events-none">
            <motion.div 
              initial={{ y: '-100%' }}
              animate={{ y: '0%' }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-[#0a0a0a]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="absolute bottom-0 left-0 w-full h-1/2 bg-[#0a0a0a]"
            />
          </div>
        )}
      </AnimatePresence>

      {/* Flash Effect */}
      <AnimatePresence>
        {isFlash && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 bg-white z-[60]" 
          />
        )}
      </AnimatePresence>

      {/* Overlays */}
      <AnimatePresence mode="wait">
        {phase === 'waiting' && (
          <motion.div
            key="waiting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md z-20 p-12"
          >
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", damping: 20 }}
              className="text-center space-y-10"
            >
              <div className="space-y-4">
                 <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-[0.4em] text-white/40">
                    <Zap size={10} fill="currentColor" className="text-yellow-400" /> Professional Capture Engine
                 </div>
                 <h3 className="text-5xl md:text-6xl font-serif italic text-white leading-tight">Ready for <br/>Immortalization?</h3>
              </div>

              <button
                onClick={startSession}
                className="group relative overflow-hidden bg-white text-black px-20 py-7 rounded-full text-[11px] font-black uppercase tracking-[0.4em] transition-all hover:px-24 active:scale-95 shadow-2xl"
              >
                <span className="relative z-10 flex items-center gap-4">
                  <Play size={18} fill="black" /> Initiate Session
                </span>
                <div className="absolute inset-0 bg-pink-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-20" />
              </button>
            </motion.div>
          </motion.div>
        )}

        {phase === 'counting' && countdown > 0 && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, scale: 0.5, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.5, filter: "blur(20px)" }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
          >
            <span className="text-[18rem] font-serif italic text-white drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              {countdown}
            </span>
          </motion.div>
        )}

        {phase === 'reviewing' && lastCaptured && (
          <motion.div
            key="review"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a] backdrop-blur-3xl z-40 p-12"
          >
            <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               className="relative w-full h-full max-w-2xl rounded-3xl overflow-hidden border-8 border-[#1a1a1a] shadow-2xl"
            >
              <Image src={lastCaptured} alt="Last capture" fill className="object-cover" unoptimized />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/20" />
              
              <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                <div className="space-y-2">
                   <div className="flex items-center gap-3">
                      <div className="bg-pink-500 text-white p-2 rounded-full shadow-lg">
                        <Check size={16} strokeWidth={4} />
                      </div>
                      <span className="text-white text-xs font-black uppercase tracking-[0.3em]">Frame {currentSlot + 1} Captured</span>
                   </div>
                   <p className="text-white/60 font-serif italic text-2xl">Perfectly composed.</p>
                </div>
                
                <div className="flex flex-col items-end gap-3">
                   <div className="flex items-center gap-3 text-pink-400 text-[10px] font-black uppercase tracking-[0.2em] bg-pink-500/10 px-4 py-2 rounded-full border border-pink-500/20">
                      <Loader2 size={12} className="animate-spin" /> Next Exposure
                   </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Professional UI Accoutrements */}
      <div className="absolute top-10 left-10 flex items-center gap-4 z-10">
        <div className="flex items-center gap-3 glass-panel px-5 py-2.5 rounded-full border border-white/10">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
          <span className="text-[10px] text-white font-black uppercase tracking-[0.3em]">Rec: Studio_01</span>
        </div>
        <div className="glass-panel px-5 py-2.5 rounded-full border border-white/10">
          <span className="text-[10px] text-white/60 font-black uppercase tracking-[0.3em]">Exp: <span className="text-white">Auto</span></span>
        </div>
      </div>

      <div className="absolute top-10 right-10 z-10">
         <div className="glass-panel p-3 rounded-full border border-white/10">
            <AlertCircle size={18} className="text-white/30" />
         </div>
      </div>

      <div className="absolute bottom-12 left-10 right-10 flex justify-between items-center z-10">
        <div className="glass-panel px-10 py-5 rounded-[24px] border border-white/10 flex items-center gap-8">
          <div className="text-left">
            <p className="text-[9px] text-white/30 uppercase tracking-[0.4em] mb-1 font-black">Frame Progress</p>
            <div className="flex items-end gap-2">
               <span className="text-white font-serif italic text-4xl leading-none">{currentSlot + 1}</span>
               <span className="text-white/20 font-serif italic text-xl leading-none mb-1">/ {selectedFrame?.slots || 0}</span>
            </div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="text-left">
            <p className="text-[9px] text-white/30 uppercase tracking-[0.4em] mb-1 font-black">Resolution</p>
            <p className="text-white font-serif italic text-2xl leading-none">4K Digital</p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
           <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                 animate={{ width: `${((currentSlot + 1) / (selectedFrame?.slots || 1)) * 100}%` }}
                 className="h-full bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.5)]"
              />
           </div>
           <span className="text-[8px] text-white/40 font-black uppercase tracking-[0.5em]">Buffer Integrity: 100%</span>
        </div>
      </div>

      <div className="absolute inset-0 border-[16px] border-white/5 pointer-events-none rounded-[40px] z-20" />
    </div>
  );
};

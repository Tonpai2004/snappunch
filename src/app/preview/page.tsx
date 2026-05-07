'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Image as ImageIcon, Film, Share2, RefreshCcw, Camera, Sparkles, Loader2 } from 'lucide-react';
import { useBoothStore } from '@/store/useBoothStore';
import { createGifFromPhotos } from '@/lib/ffmpegHelper';
import { useRouter } from 'next/navigation';
import { FrameSandwich, FrameSandwichHandle } from '@/components/overlay/FrameSandwich';
import Image from 'next/image';

export default function PreviewPage() {
  const router = useRouter();
  const collageRef = useRef<FrameSandwichHandle>(null);
  const { 
    snapshots, 
    resetBooth,
    finalCollage,
    finalGif,
    setFinalCollage,
    setFinalGif,
  } = useBoothStore();

  const [isProcessing, setIsProcessing] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);
  
  const steps = [
    { title: "Developing film...", sub: "Extracting frames from the digital ether" },
    { title: "Imprinting memories...", sub: "Applying your chosen editorial aesthetic" },
    { title: "Polishing assets...", sub: "Optimizing resolution and motion loops" },
    { title: "Finalizing exhibition...", sub: "Preparing your curated collection" }
  ];

  useEffect(() => {
    const processMedia = async () => {
      if (snapshots.length === 0) {
         router.push('/');
         return;
      }
      
      try {
        const stepInterval = setInterval(() => {
          setLoadingStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
        }, 2000);

        // 1. Process GIF
        const gifUrl = await createGifFromPhotos(snapshots);
        setFinalGif(gifUrl);

        // 2. Process Collage (Wait for images to be ready)
        setTimeout(async () => {
          if (collageRef.current) {
            const collageUrl = await collageRef.current.exportCollage();
            if (collageUrl) setFinalCollage(collageUrl);
          }
          setIsProcessing(false);
          clearInterval(stepInterval);
        }, 4000);

      } catch (error) {
        console.error('Processing failed:', error);
        setIsProcessing(false);
      }
    };

    processMedia();
  }, [snapshots, setFinalGif, setFinalCollage, steps.length, router]);

  const handleRestart = () => {
    resetBooth();
    router.push('/');
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex flex-col items-center justify-center p-8 overflow-hidden text-white selection:bg-pink-500/30">
        <div className="fixed -top-750 left-0">
          <FrameSandwich ref={collageRef} />
        </div>

        <div className="max-w-xl w-full text-center relative">
          <motion.div 
            animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 bg-pink-500 blur-[100px] rounded-full pointer-events-none"
          />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10"
          >
            <div className="mb-16 relative inline-block">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                className="w-24 h-24 border-t-2 border-r-2 border-pink-500 rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Camera size={32} className="text-white/40" />
              </div>
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={loadingStep}
                initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(5px)" }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <h2 className="text-4xl md:text-5xl font-serif italic">
                  {steps[loadingStep].title}
                </h2>
                <p className="text-[10px] uppercase tracking-[0.5em] text-white/30 font-bold">
                  {steps[loadingStep].sub}
                </p>
              </motion.div>
            </AnimatePresence>
            
            <div className="mt-20 w-full h-px bg-white/5 overflow-hidden">
              <motion.div 
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 8, ease: "easeInOut" }}
                className="h-full bg-linear-to-r from-transparent via-pink-500 to-transparent"
              />
            </div>

            <div className="mt-8 flex items-center justify-center gap-3">
              <Loader2 className="w-3 h-3 text-pink-500 animate-spin" />
              <span className="text-[9px] uppercase tracking-[0.4em] text-white/20 font-black italic">FFmpeg Core Active</span>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] p-8 md:p-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center md:items-end mb-24 gap-12 border-b border-gray-100 pb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 text-pink-500 text-[8px] font-black uppercase tracking-[0.3em] mb-6">
               <Sparkles size={10} fill="currentColor" /> Session Complete
            </div>
            <h1 className="text-7xl md:text-8xl font-serif italic tracking-tighter leading-none">The Masterpiece</h1>
          </motion.div>
          
          <motion.button 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRestart}
            className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] bg-white px-10 py-5 rounded-full shadow-xl hover:shadow-2xl transition-all border border-gray-50"
          >
            <RefreshCcw size={16} className="text-pink-500 group-hover:rotate-180 transition-transform duration-700" /> 
            New Experience
          </motion.button>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-24 xl:gap-32">
          {/* 1. Collage Section */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-black/5 blur-[60px] rounded-full translate-y-12 scale-90 transition-all group-hover:scale-100 group-hover:opacity-40" />
              <div className="relative aspect-2/3 bg-white p-8 shadow-2xl rounded-sm border border-gray-100 rotate-1 transition-transform duration-1000 group-hover:rotate-0 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-tr from-black/5 via-transparent to-white/10 pointer-events-none" />
                {finalCollage ? (
                  <Image 
                    src={finalCollage} 
                    className="object-contain" 
                    alt="Final Collage" 
                    fill
                    unoptimized
                  />
                ) : (
                  <div className="font-serif italic text-gray-300">Processing...</div>
                )}
              </div>
            </div>
            
            <div className="flex items-center justify-between px-4">
              <div className="space-y-2">
                <span className="text-xs font-black uppercase tracking-[0.3em] flex items-center gap-3">
                  <div className="w-6 h-px bg-pink-500" /> Photo Strip
                </span>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Imprinted Collection • High Resolution</p>
              </div>
              <motion.a 
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.9 }}
                href={finalCollage || '#'} 
                download="snappunch-collage.png" 
                className="bg-[#1a1a1a] text-white p-6 rounded-full shadow-2xl transition-transform"
              >
                <Download size={24} />
              </motion.a>
            </div>
          </motion.div>

          {/* 2. GIF Section */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-12"
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-black/5 blur-[60px] rounded-full translate-y-12 scale-90 transition-all group-hover:scale-100 group-hover:opacity-40" />
              <div className="relative aspect-2/3 bg-white p-8 shadow-2xl rounded-sm border border-gray-100 -rotate-1 transition-transform duration-1000 group-hover:rotate-0 flex items-center justify-center overflow-hidden">
                 <div className="absolute inset-0 bg-linear-to-bl from-black/5 via-transparent to-white/10 pointer-events-none" />
                {finalGif ? (
                  <Image 
                    src={finalGif} 
                    className="object-contain" 
                    alt="Animated GIF" 
                    fill
                    unoptimized
                  />
                ) : (
                  <div className="font-serif italic text-gray-300">Animating...</div>
                )}
              </div>
            </div>
            
            <div className="flex items-center justify-between px-4">
              <div className="space-y-2">
                <span className="text-xs font-black uppercase tracking-[0.3em] flex items-center gap-3">
                  <div className="w-6 h-px bg-pink-500" /> Motion Memory
                </span>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Animated Loop • Editorial Motion</p>
              </div>
              <motion.a 
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.9 }}
                href={finalGif || '#'} 
                download="snappunch-loop.gif" 
                className="bg-[#1a1a1a] text-white p-6 rounded-full shadow-2xl transition-transform"
              >
                <Download size={24} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.footer 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mt-48 pt-20 border-t border-gray-100 flex flex-col items-center gap-12"
        >
          <div className="text-center space-y-4">
            <h3 className="text-3xl font-serif italic">Preserve the Narrative</h3>
            <p className="text-[10px] uppercase tracking-[0.6em] text-gray-300 font-black">Share your curated exhibition with the world</p>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-6 bg-[#1a1a1a] text-white px-16 py-7 rounded-full font-black text-[11px] uppercase tracking-[0.4em] shadow-2xl group overflow-hidden relative"
          >
            <span className="relative z-10 flex items-center gap-4">
              <Share2 size={18} className="group-hover:rotate-30 transition-transform duration-700" />
              Spread the Magic
            </span>
            <div className="absolute inset-0 bg-linear-to-r from-pink-500 to-rose-500 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
          </motion.button>
          
          <p className="mt-12 text-[9px] uppercase tracking-[0.8em] text-gray-200 font-black">SnapPunch • Digital Atelier</p>
        </motion.footer>
      </div>
    </main>
  );
}

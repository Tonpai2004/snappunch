'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBoothStore, FRAMES } from '@/store/useBoothStore';
import { LayoutGrid, Columns2, Rows2, Layers, Heart, Star, Flower, Cloud, LucideIcon, Sparkles } from 'lucide-react';

const ICONS: Record<string, React.ReactNode> = {
  '2x1': <Columns2 size={20} />,
  '3x1': <Rows2 size={20} />,
  '2x2': <LayoutGrid size={20} />,
  '3x2': <Layers size={20} />,
};

const PATTERN_ICONS: Record<string, LucideIcon> = {
  hearts: Heart,
  stars: Star,
  floral: Flower,
  clouds: Cloud,
};

export const FrameSelector = () => {
  const { selectedFrame, setFrame } = useBoothStore();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl mx-auto p-4">
      {FRAMES.map((frame, index) => {
        const PatternIcon = PATTERN_ICONS[frame.theme.pattern] || Heart;
        const isSelected = selectedFrame?.id === frame.id;

        return (
          <motion.div
            key={frame.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative"
          >
            <motion.button
              whileHover={{ y: -10 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setFrame(frame)}
              className={`group relative w-full aspect-4/5 rounded-4xl overflow-hidden transition-all duration-700 ${
                isSelected
                  ? 'ring-4 ring-offset-4 ring-offset-[#faf9f6] ring-pink-500 shadow-2xl scale-[1.02]'
                  : 'hover:shadow-xl'
              }`}
              style={{
                background: frame.theme.gradient,
              }}
            >
              {/* Background Pattern Decoration */}
              <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
                 <PatternIcon className="absolute -top-10 -right-10 w-40 h-40 rotate-12" fill="currentColor" />
                 <PatternIcon className="absolute -bottom-10 -left-10 w-32 h-32 -rotate-12" fill="currentColor" />
              </div>

              {/* Layout Preview Container */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-6">
                <div 
                  className={`p-5 rounded-full bg-white/40 backdrop-blur-xl border border-white/40 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12`}
                  style={{ color: frame.theme.fontColor }}
                >
                  {ICONS[frame.layout] || <LayoutGrid />}
                </div>

                <div className="text-center space-y-2">
                  <h3 
                    className="font-serif italic text-2xl tracking-tight"
                    style={{ color: frame.theme.fontColor }}
                  >
                    {frame.name}
                  </h3>
                  <div className="flex items-center justify-center gap-2 opacity-60">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em]" style={{ color: frame.theme.fontColor }}>
                      {frame.slots} Positions
                    </span>
                    <div className="w-1 h-1 rounded-full" style={{ backgroundColor: frame.theme.fontColor }} />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em]" style={{ color: frame.theme.fontColor }}>
                      {frame.layout} Grid
                    </span>
                  </div>
                </div>
              </div>

              {/* Selection Indicator Overlay */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg z-20"
                  >
                    <Sparkles size={14} className="text-pink-500 fill-pink-500" />
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="absolute inset-0 border border-white/20 rounded-4xl pointer-events-none" />
            </motion.button>
            
            {/* Context Label under the button */}
            <div className="mt-4 flex flex-col items-center">
               <span className={`text-[8px] font-black uppercase tracking-[0.4em] transition-colors duration-500 ${isSelected ? 'text-pink-500' : 'text-gray-300'}`}>
                 {isSelected ? 'Ready for Studio' : 'Click to select'}
               </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

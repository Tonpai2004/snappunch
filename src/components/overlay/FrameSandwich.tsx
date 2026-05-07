'use client';

import React, { useRef, useImperativeHandle, forwardRef } from 'react';
import html2canvas from 'html2canvas-pro';
import { useBoothStore } from '@/store/useBoothStore';
import Image from 'next/image';
import { Heart, Star, Flower, Cloud, Sparkles, LucideIcon } from 'lucide-react';

export interface FrameSandwichHandle {
  exportCollage: () => Promise<string | null>;
}

interface DecorationLayerProps {
  theme: {
    primary: string;
    secondary: string;
    accent: string;
    gradient: string;
    pattern: 'hearts' | 'stars' | 'floral' | 'clouds';
    borderStyle: string;
    fontColor: string;
  };
}

const DecorationLayer = ({ theme }: DecorationLayerProps) => {
  const Icon: LucideIcon = {
    hearts: Heart,
    stars: Star,
    floral: Flower,
    clouds: Cloud,
  }[theme.pattern] || Heart;

  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
      <div 
        className="absolute -top-20 -left-20 w-64 h-64 rounded-full blur-[80px] opacity-40"
        style={{ backgroundColor: theme.secondary }}
      />
      <div 
        className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full blur-[100px] opacity-30"
        style={{ backgroundColor: theme.accent }}
      />

      <div className="absolute top-[5%] left-[8%] rotate-12 drop-shadow-md">
        <Icon size={44} fill="white" color={theme.secondary} strokeWidth={1.5} />
      </div>
      <div className="absolute top-[15%] right-[10%] -rotate-12 drop-shadow-lg">
        <Sparkles size={28} color="white" fill={theme.accent} />
      </div>
      <div className="absolute bottom-[25%] left-[5%] rotate-45 drop-shadow-md">
        <Icon size={36} fill={theme.accent} color="white" strokeWidth={1} />
      </div>
      <div className="absolute bottom-[8%] right-[8%] -rotate-12 drop-shadow-xl">
        <Icon size={52} fill="white" color={theme.secondary} strokeWidth={2} />
      </div>

      <div className="absolute top-[40%] right-[5%] opacity-60"><Sparkles size={16} color={theme.secondary} /></div>
      <div className="absolute bottom-[45%] left-[12%] opacity-60"><Sparkles size={20} color={theme.accent} /></div>
    </div>
  );
};

export const FrameSandwich = forwardRef<FrameSandwichHandle>((props, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { snapshots, selectedFrame, studioNote } = useBoothStore();

  useImperativeHandle(ref, () => ({
    exportCollage: async () => {
      if (!containerRef.current) return null;
      try {
        const { width, height } = containerRef.current.getBoundingClientRect();
        
        const canvas = await html2canvas(containerRef.current, {
          useCORS: true,
          scale: 3, 
          backgroundColor: selectedFrame?.theme.primary || '#ffffff',
          logging: false,
          width: width,
          height: height,
        });
        return canvas.toDataURL('image/png', 1.0);
      } catch (error) {
        console.error('Collage export failed:', error);
        return null;
      }
    }
  }));

  if (!selectedFrame) return null;

  const getLayoutConfig = (layout: string) => {
    switch (layout) {
      case '2x1':
        return { grid: 'grid-cols-1 grid-rows-2', width: 400, height: 750, padding: 'p-[12%] pb-[140px]' };
      case '3x1':
        return { grid: 'grid-cols-1 grid-rows-3', width: 320, height: 950, padding: 'p-[12%] pb-[160px]' };
      case '2x2':
        return { grid: 'grid-cols-2 grid-rows-2', width: 450, height: 800, padding: 'p-[10%] pb-[140px]' };
      case '3x2':
        return { grid: 'grid-cols-2 grid-rows-3', width: 450, height: 900, padding: 'p-[10%] pb-[140px]' };
      default:
        return { grid: 'grid-cols-2 grid-rows-2', width: 400, height: 600, padding: 'p-4' };
    }
  };

  const config = getLayoutConfig(selectedFrame.layout);
  const { theme } = selectedFrame;

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden ${theme.borderStyle} shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-700`}
      style={{ 
        width: `${config.width}px`, 
        height: `${config.height}px`,
        background: theme.gradient,
      }}
    >
      <DecorationLayer theme={theme} />

      <div className={`absolute inset-0 grid ${config.grid} ${config.padding} gap-4 z-0`}>
        {snapshots.map((src, index) => (
          <div key={index} className="relative w-full h-full overflow-hidden rounded-2xl shadow-xl bg-white p-1.5">
            <div className="relative w-full h-full overflow-hidden rounded-xl bg-gray-50">
              <Image
                src={src}
                alt={`Capture ${index + 1}`}
                className="object-cover"
                style={{ transform: 'scale(1.02)' }}
                fill
                unoptimized
              />
            </div>
          </div>
        ))}
        {Array.from({ length: Math.max(0, selectedFrame.slots - snapshots.length) }).map((_, i) => (
          <div key={`empty-${i}`} className="relative w-full h-full bg-white/40 rounded-2xl flex items-center justify-center border-2 border-dashed border-white/60 backdrop-blur-sm">
             <Heart className="text-white/80" size={32} />
          </div>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 w-full p-10 z-20 flex flex-col items-center text-center">
        {studioNote && (
          <div className="relative mb-3">
             <p 
              className="font-serif italic text-2xl leading-tight max-w-[90%] break-words drop-shadow-sm"
              style={{ color: theme.fontColor }}
            >
              &ldquo;{studioNote}&rdquo;
            </p>
            <div className="absolute -top-4 -right-4 rotate-12 opacity-40">
              <Sparkles size={20} color={theme.secondary} />
            </div>
          </div>
        )}
        <div className="flex items-center gap-4 mt-1">
          <div className="h-[2px] w-8 rounded-full" style={{ backgroundColor: theme.secondary, opacity: 0.3 }} />
          <p 
            className="text-[9px] uppercase tracking-[0.6em] font-black opacity-60"
            style={{ color: theme.fontColor }}
          >
            {selectedFrame.name}
          </p>
          <div className="h-[2px] w-8 rounded-full" style={{ backgroundColor: theme.secondary, opacity: 0.3 }} />
        </div>
      </div>
    </div>
  );
});

FrameSandwich.displayName = 'FrameSandwich';

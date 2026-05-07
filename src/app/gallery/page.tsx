'use client';

import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Sparkles, Heart, MousePointer2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface GalleryItem {
  id: number;
  imageUrl: string;
  message: string;
  title: string;
  size: 'large' | 'tall' | 'wide';
  offset: string;
}

const GALLERY_DATA: GalleryItem[] = [
  { id: 1, title: 'Our First Meet', imageUrl: '/gallery/1.JPG', message: 'one look at you and i just knew. some people are worth the wait, and you were definitely the one.', size: 'tall', offset: 'ml-0' },
  { id: 2, title: 'Roses For You', imageUrl: '/gallery/2.JPEG', message: 'a pre-valentine surprise to tell you everything my heart had been carrying for so long.', size: 'tall', offset: 'ml-[15%]' },
  { id: 3, title: 'Feb 13th', imageUrl: '/gallery/3.JPEG', message: 'the day i tucked a lifetime of promises into a bouquet and asked you to be mine. the easiest “yes” i’ve ever heard.', size: 'tall', offset: 'ml-[-10%]' },
  { id: 4, title: 'Silom Complex Core', imageUrl: '/gallery/4.JPG', message: 'working side by side, then stealing a moment in the mac photo booth. finding home in the middle of the city noise.', size: 'wide', offset: 'ml-[20%]' },
  { id: 5, title: 'Sunset at ChaoPraya', imageUrl: '/gallery/5.JPEG', message: 'wandering through thonburi with you, ending the day with a golden sky and a fuller heart.', size: 'tall', offset: 'ml-[-5%]' },
  { id: 6, title: 'Lab Night', imageUrl: '/gallery/6.JPG', message: 'late nights at mahidol IE lab. watching you work made me realize that any place is home as long as you’re there.', size: 'wide', offset: 'ml-[10%]' },
  { id: 7, title: 'Safe One GO With You', imageUrl: '/gallery/7.png', message: 'a bts ride to safe one go. full stomachs, tired feet, and the best company i could ever ask for.', size: 'large', offset: 'ml-[-15%]' },
  { id: 8, title: 'Fitting Room Moment', imageUrl: '/gallery/8.png', message: 'watching you light up in new clothes—your happiness is the most beautiful thing i’ve ever seen.', size: 'tall', offset: 'ml-[5%]' },
  { id: 9, title: 'Fitting Room Moment 2', imageUrl: '/gallery/9.JPEG', message: 'another mirror, another memory. i’ll happily wait for you through every outfit, for the rest of my life.', size: 'wide', offset: 'ml-[15%]' },
  { id: 10, title: 'Dating Cafe', imageUrl: '/gallery/10.JPEG', message: 'it doesn’t matter where we go or what we do. as long as it’s us, every second is a masterpiece.', size: 'large', offset: 'ml-0' },
];

const GalleryCard = ({ item }: { item: GalleryItem }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const sizeClasses = {
    large: 'w-[350px] md:w-[450px] h-[500px] md:h-[600px]',
    tall: 'w-[300px] md:w-[380px] h-[600px] md:h-[750px]',
    wide: 'w-[400px] md:w-[550px] h-[300px] md:h-[450px]',
  }[item.size];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% ' }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className={`relative ${sizeClasses} ${item.offset} mb-32 md:mb-64 group`}
    >
      <motion.div
        whileHover={{ y: -20, rotateZ: isFlipped ? -2 : 2 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="w-full h-full perspective-2000"
      >
        <div 
          className="w-full h-full cursor-pointer transform-style-3d relative"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <motion.div
            className="w-full h-full relative transform-style-3d"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 20, mass: 2 }}
          >
            {/* Front of Card */}
            <div className="absolute inset-0 backface-hidden">
              <div className="w-full h-full bg-white p-6 md:p-8 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.2)] border border-gray-100 flex flex-col group">
                <div className="relative flex-1 overflow-hidden rounded-xs">
                  <Image 
                    src={item.imageUrl} 
                    alt={item.title} 
                    fill 
                    className="object-cover transition-transform duration-2000up-hover:scale-110 grayscale-20 group-hover:grayscale-0"
                    unoptimized 
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-1000" />
                </div>
                <div className="pt-10 pb-4">
                  <div className="flex justify-between items-end">
                    <div className="space-y-3">
                       <h3 className="font-serif italic text-3xl md:text-4xl text-gray-900 tracking-tighter leading-none">{item.title}</h3>
                       <div className="flex items-center gap-3">
                          <div className="h-px w-6 bg-pink-300" />
                          <p className="text-[9px] uppercase tracking-[0.4em] text-pink-400 font-black">Archive Piece {item.id.toString().padStart(2, '0')}</p>
                       </div>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
                       <MousePointer2 size={16} className="text-gray-300 animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Back of Card */}
            <div 
              className="absolute inset-0 backface-hidden rotate-y-180 bg-[#1a1a1a] p-12 md:p-20 flex flex-col items-center justify-center text-center shadow-2xl overflow-hidden"
            >
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                 <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.2)_0%,transparent_70%)]" />
              </div>
              
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Heart className="text-pink-500 mb-12 fill-pink-500/20" size={56} strokeWidth={1} />
              </motion.div>
              
              <p className="font-serif text-3xl md:text-4xl italic text-white leading-tight mb-16 px-4">
                &ldquo;{item.message}&rdquo;
              </p>
              
              <div className="flex flex-col items-center gap-4">
                 <div className="h-12 w-px bg-linear-to-brom-pink-500/50 to-transparent" />
                 <span className="text-[10px] uppercase tracking-[0.6em] text-white/30 font-black">Personal Narrative</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function GalleryPage() {
  const router = useRouter();
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] selection:bg-pink-100 selection:text-pink-600">
      <motion.div 
        style={{ y: backgroundY }}
        className="fixed inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-[10%] left-[5%] opacity-20"><Sparkles size={200} className="text-pink-200" /></div>
        <div className="absolute top-[60%] right-[-5%] opacity-10 rotate-45"><Sparkles size={300} className="text-blue-200" /></div>
        <div className="absolute bottom-[10%] left-[15%] opacity-10"><Heart size={150} className="text-pink-200" /></div>
      </motion.div>

      <nav className="fixed top-0 left-0 w-full p-8 md:p-12 flex justify-between items-center z-50 mix-blend-difference">
        <motion.button 
          whileHover={{ x: -10 }}
          onClick={() => router.push('/')}
          className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.5em] text-white group"
        >
          <ArrowLeft size={20} /> <span className="group-hover:tracking-[0.7em] transition-all">Studio</span>
        </motion.button>
        <div className="text-right hidden md:block">
           <p className="text-[9px] uppercase tracking-[0.6em] text-white/40 font-black">Curated Exhibition v1.0</p>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center p-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-pink-50 text-pink-500 text-[9px] font-black uppercase tracking-[0.3em] mb-12">
             <Sparkles size={12} fill="currentColor" /> Private Collection
          </div>
          
          <h1 className="text-8xl md:text-[12rem] font-serif italic tracking-tighter mb-12 leading-[0.85] text-gray-900">
            Loving <br />
            <span className="text-pink-500">You.</span>
          </h1>
          
          <p className="text-gray-400 font-serif italic text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed mt-8">
            A walkthrough of the quiet whispers and loud moments that define our shared narrative.
          </p>
          
          <motion.div 
             animate={{ y: [0, 15, 0] }}
             transition={{ repeat: Infinity, duration: 3 }}
             className="mt-32 flex flex-col items-center gap-6"
          >
             <div className="w-px h-32 bg-linear-to-b from-gray-200 to-transparent" />
             <p className="text-[10px] uppercase tracking-[0.8em] text-gray-300 font-black">Begin The Descent</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Main Gallery Vertical Orchestration */}
      <section className="max-w-7xl mx-auto px-8 md:px-20 pb-64">
        <div className="flex flex-col items-center">
           {GALLERY_DATA.map((item) => (
             <GalleryCard key={item.id} item={item} />
           ))}
        </div>
      </section>

      {/* Final Coda */}
      <section className="py-96 px-8 text-center bg-white relative z-20 border-t border-gray-50">
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           transition={{ duration: 2 }}
           viewport={{ once: true }}
           className="space-y-16"
        >
          <div className="space-y-4">
             <Sparkles size={40} className="text-pink-200 mx-auto" />
             <h2 className="text-6xl md:text-8xl font-serif italic text-gray-900 tracking-tighter">Fin.</h2>
          </div>
          
          <p className="text-2xl md:text-3xl font-serif italic text-gray-400 max-w-3xl mx-auto leading-tight">
            &ldquo;The most profound art is the one we compose <br className="hidden md:block"/> together, in every breath and frame.&rdquo;
          </p>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/')}
            className="group relative inline-flex items-center gap-6 px-16 py-7 rounded-full bg-[#1a1a1a] text-white text-[11px] font-black uppercase tracking-[0.4em] shadow-2xl transition-all overflow-hidden"
          >
            <span className="relative z-10">Return to Beginning</span>
            <div className="absolute inset-0 bg-pink-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </motion.button>
        </motion.div>
      </section>

      <style jsx global>{`
        .perspective-2000 {
          perspective: 2000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </main>
  );
}

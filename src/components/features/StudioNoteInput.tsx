'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBoothStore } from '@/store/useBoothStore';
import { Edit3, Info, AlertCircle } from 'lucide-react';

export const StudioNoteInput = () => {
  const { studioNote, setStudioNote } = useBoothStore();
  const [isFocused, setIsFocused] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const maxLength = 50;

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    
    // Check for non-English characters (allow spaces, numbers, and basic punctuation)
    const englishOnlyRegex = /^[a-zA-Z0-9\s.,!\?\'"-]*$/;
    
    if (!englishOnlyRegex.test(val)) {
      setError("Please use English characters only");
      return;
    }

    if (val.length <= maxLength) {
      setError(null);
      setStudioNote(val);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-gray-100"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3 text-pink-500">
            <Edit3 size={20} />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Personal Dedication</span>
          </div>
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-2 text-red-500 text-[10px] font-bold uppercase tracking-widest"
              >
                <AlertCircle size={14} />
                {error}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative">
          <textarea
            value={studioNote}
            onChange={handleTextChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Write a short note in English..."
            className="w-full bg-transparent border-none text-2xl md:text-3xl font-serif italic text-[#1a1a1a] placeholder:text-gray-200 focus:ring-0 resize-none min-h-[120px] transition-all"
            rows={3}
          />
          
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gray-100">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: isFocused ? '100%' : '0%' }}
              className="h-full bg-pink-500"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-400">
            <Info size={12} />
            <span className="text-[10px] uppercase tracking-widest">Editorial Bottom Section</span>
          </div>
          <div className={`text-[10px] font-bold tracking-widest uppercase ${studioNote.length === maxLength ? 'text-pink-500' : 'text-gray-300'}`}>
            {studioNote.length} / {maxLength}
          </div>
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] mb-4">Editorial Preview</p>
        <div className="inline-block px-8 py-4 bg-white/50 backdrop-blur-sm rounded-full border border-gray-100 shadow-sm">
           <span className="font-serif italic text-xl text-gray-800">
             {studioNote || "Your message here..."}
           </span>
        </div>
      </motion.div>
    </div>
  );
};

import { create } from 'zustand';

export type BoothStatus = 'idle' | 'selecting' | 'counting' | 'capturing' | 'customizing' | 'processing' | 'done';

interface FrameConfig {
  id: string;
  name: string;
  slots: number;
  layout: '2x1' | '2x2' | '3x1' | '3x2';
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

interface Song {
  id: string;
  name: string;
  artist: string;
  previewUrl: string;
}

interface BoothState {
  status: BoothStatus;
  selectedFrame: FrameConfig | null;
  selectedSong: Song | null;
  studioNote: string; 
  snapshots: string[]; 
  currentSlot: number;
  
  // Final Outputs
  finalCollage: string | null;
  finalGif: string | null;
  
  // Actions
  setStatus: (status: BoothStatus) => void;
  setFrame: (frame: FrameConfig) => void;
  setSong: (song: Song) => void;
  setStudioNote: (note: string) => void;
  addSnapshot: (snapshot: string) => void;
  setFinalCollage: (url: string) => void;
  setFinalGif: (url: string) => void;
  resetBooth: () => void;
  nextSlot: () => void;
}

export const FRAMES: FrameConfig[] = [
  { 
    id: 'blush-romance', 
    name: 'Blush Romance', 
    slots: 2, 
    layout: '2x1', 
    theme: {
      primary: '#fff0f3',
      secondary: '#ff85a1',
      accent: '#fbb1bd',
      gradient: 'linear-gradient(135deg, #fff0f3 0%, #ffccd5 100%)',
      pattern: 'hearts',
      borderStyle: 'rounded-none border-[16px] border-[#ff85a1]',
      fontColor: '#a91d3a'
    }
  },
  { 
    id: 'midnight-dream', 
    name: 'Midnight Dream', 
    slots: 3, 
    layout: '3x1', 
    theme: {
      primary: '#f0f4ff',
      secondary: '#748ffc',
      accent: '#91a7ff',
      gradient: 'linear-gradient(135deg, #edf2ff 0%, #dbe4ff 100%)',
      pattern: 'stars',
      borderStyle: 'rounded-none border-[12px] border-[#748ffc]',
      fontColor: '#364fc7'
    }
  },
  { 
    id: 'fairy-garden', 
    name: 'Fairy Garden', 
    slots: 4, 
    layout: '2x2', 
    theme: {
      primary: '#f3fdf4',
      secondary: '#8ce99a',
      accent: '#b2f2bb',
      gradient: 'linear-gradient(135deg, #f3fdf4 0%, #d3f9d8 100%)',
      pattern: 'floral',
      borderStyle: 'rounded-none border-[14px] border-[#8ce99a]',
      fontColor: '#2b8a3e'
    }
  },
  { 
    id: 'cotton-candy', 
    name: 'Cotton Candy', 
    slots: 6, 
    layout: '3x2', 
    theme: {
      primary: '#fff9db',
      secondary: '#faa2c1',
      accent: '#ffdeeb',
      gradient: 'linear-gradient(135deg, #fff9db 0%, #ffdeeb 100%)',
      pattern: 'clouds',
      borderStyle: 'rounded-none border-[14px] border-[#faa2c1]',
      fontColor: '#d6336c'
    }
  },
];

export const useBoothStore = create<BoothState>((set) => ({
  status: 'idle',
  selectedFrame: null,
  selectedSong: null,
  studioNote: '',
  snapshots: [],
  currentSlot: 0,
  finalCollage: null,
  finalGif: null,

  setStatus: (status) => set({ status }),
  setFrame: (frame) => set({ selectedFrame: frame }),
  setSong: (song) => set({ selectedSong: song }),
  setStudioNote: (note) => set({ studioNote: note }),
  addSnapshot: (snapshot) => set((state) => ({ 
    snapshots: [...state.snapshots, snapshot] 
  })),
  setFinalCollage: (url) => set({ finalCollage: url }),
  setFinalGif: (url) => set({ finalGif: url }),
  nextSlot: () => set((state) => ({ currentSlot: state.currentSlot + 1 })),
  resetBooth: () => set({
    status: 'idle',
    selectedFrame: null,
    selectedSong: null,
    studioNote: '',
    snapshots: [],
    currentSlot: 0,
    finalCollage: null,
    finalGif: null,
  }),
}));

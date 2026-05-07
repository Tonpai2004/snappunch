'use client';

import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';

let ffmpegInstance: FFmpeg | null = null;
let loadPromise: Promise<FFmpeg> | null = null;

const loadFFmpeg = async () => {
  if (ffmpegInstance) return ffmpegInstance;
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    const ff = new FFmpeg();
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
    
    await ff.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    });
    
    ffmpegInstance = ff;
    return ff;
  })();

  return loadPromise;
};

// Simple semaphore to prevent concurrent FFmpeg operations on the same instance
let isProcessing = false;
const waitForFFmpeg = async () => {
  while (isProcessing) {
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  isProcessing = true;
};

export const createGifFromPhotos = async (images: string[]): Promise<string> => {
  await waitForFFmpeg();
  const ff = await loadFFmpeg();
  
  try {
    // Clean up all possible image files and output
    const files = await ff.listDir('.');
    for (const file of files) {
      if (file.name.startsWith('img') || file.name === 'output.gif') {
        await ff.deleteFile(file.name).catch(() => {});
      }
    }

    for (let i = 0; i < images.length; i++) {
      await ff.writeFile(`img${i}.jpg`, await fetchFile(images[i]));
    }

    // Create GIF: 1 frame per second
    await ff.exec([
      '-framerate', '1',
      '-i', 'img%d.jpg',
      '-vf', 'scale=400:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse',
      'output.gif'
    ]);

    const data = await ff.readFile('output.gif');
    const uint8Array = new Uint8Array(data as Uint8Array);
    return URL.createObjectURL(new Blob([uint8Array], { type: 'image/gif' }));
  } finally {
    isProcessing = false;
  }
};

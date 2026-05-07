# SnapPunch 📸

SnapPunch is a high-end, interactive digital photo booth web application. Built as a professional portfolio piece and a personalized birthday gift, it combines advanced web APIs with a clean, elegant aesthetic to create a seamless memory-capturing experience.

## 🌟 Project Vision
To bridge the gap between physical nostalgia and modern digital precision. SnapPunch focuses on high-fidelity capture, client-side media processing, and sleek, micro-interaction-driven design.

## 🛠 Tech Stack
- **Framework:** Next.js 15 (App Router)
- **State Management:** Zustand
- **Animations:** Framer Motion
- **Styling:** Tailwind CSS
- **Media Capture:** React-Webcam / WebRTC / MediaRecorder API
- **Media Processing:** FFmpeg WASM
- **Types:** TypeScript

## 🏗 Architecture
The project follows a strict modular structure inside `/src`:
- `/store`: Global state for the booth lifecycle (selecting -> counting -> processing).
- `/components/camera`: Encapsulated webcam and recording logic.
- `/utils`: Pure logic for FFmpeg and Canvas manipulation.
- `/hooks`: Custom hooks for `MediaRecorder` and `Countdown` orchestration.

## 🔬 Technical Implementation: Hybrid Capture
One of the core technical challenges of SnapPunch is the simultaneous handling of video recording and high-resolution photo snapshots.

### 1. Continuous Video Recording
Upon entering the booth session, the `MediaRecorder API` is initialized using the `MediaStream` from the webcam. It records the entire session (all slots) into a single high-quality buffer.
```typescript
const stream = webcamRef.current.video.srcObject;
const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
recorder.start();
```

### 2. Precise Photo Snapshots
Independent of the video recording, a 10-second looping timer triggers the `getScreenshot()` method of the `react-webcam` component. This captures the exact frame from the video track at the 0-second mark without interrupting the underlying stream or recording.

### 3. Client-Side Processing (FFmpeg WASM)
Once the session ends, the raw video blob and the captured images are passed to **FFmpeg WASM**.
- **Image Collage:** Images are layered under custom PNG frames using Canvas.
- **GIF Generation:** The video segments corresponding to each snapshot are extracted and converted to an animated GIF.
- **Music Overlay:** User-selected audio is muxed with the final video output.

## 🎈 Hidden Feature
The app contains a secret interaction: **Long-press the SnapPunch logo** for 3 seconds to reveal a special birthday message dedicated to Punch.

---
Built with ❤️ by txnpai.

# Aether Gesture Synth (Musikkkk)

An AI-driven Computer Vision Hand Gesture Synthesizer that transforms real-time hand poses into lush, gapless musical chords using MediaPipe Hands 3D landmark tracking and Tone.js sound synthesis.

---

## 🏛️ Tripartite Architecture: Frontend, Backend, & Modeling

The project is structured into three clean, decoupled domains:

```
musikk/
├── frontend/               # Presentation, Web Audio synthesis, and UI HUD
│   ├── public/             # Static public assets (icons, local MediaPipe bundles)
│   ├── src/                # UI controller, Tone.js audio engine, canvas visualizer
│   │   ├── audioEngine.js  # Dual PolySynth & DSP effects chain
│   │   ├── visualizer.js   # Canvas hand skeleton & oscilloscope waveform renderer
│   │   ├── main.js         # Application orchestration & DOM binding
│   │   └── style.css       # Cyberpunk dark UI styling
│   ├── index.html          # Web entrypoint
│   └── package.json        # Frontend dependencies (Vite, Tone.js, Canvas Confetti)
│
├── modeling/               # Machine learning models & gesture classification
│   ├── models/             # TensorFlow Lite deep learning models & protobuf graphs
│   │   ├── hand_landmark_full.tflite
│   │   ├── hand_landmark_lite.tflite
│   │   └── hands.binarypb
│   ├── src/                # Core gesture recognition and musical mapping logic
│   │   ├── gestureDetector.js # 3D landmark distance metrics & finger state classifier
│   │   └── musicTheory.js     # Scale intervals, chord voicings, and pitch transposer
│   └── README.md           # Model architecture, feature extraction & extension guide
│
├── backend/                # Server services, configuration APIs & hosting
│   ├── src/
│   │   ├── server.js       # Express server (healthcheck, presets, chord schema)
│   │   └── presets.js      # Synthesizer preset profiles
│   ├── package.json        # Backend dependencies (Express, CORS)
│   └── README.md           # Backend API documentation & expansion roadmap
│
└── README.md               # Project architecture and root documentation
```

---

## 🔍 Domain Breakdown & Responsibilities

### 1. 🎨 Frontend (`/frontend`)
- **Web UI & Controls**: Cyberpunk HUD, virtual piano keyboard visualization, real-time hand state indicators, parameter sliders (cutoff, reverb, volume, octave).
- **Audio Engine**: Tone.js dual polyphonic synthesizer bank for 100% gapless sustained chord crossfades and stereo DSP effects (chorus, delay, reverb, 24dB lowpass filter).
- **Vision Visualizer**: HTML5 Canvas rendering mirrored video, glowing 21-joint hand skeletons, HUD badges, and live oscilloscope audio waveforms.

### 2. 🧠 Modeling (`/modeling`)
- **TFLite Hand Landmark Models**: 21 3D spatial coordinate regression ($x, y, z$).
- **Spatial Feature Extraction**: Inter-joint Euclidean distance calculation and orientation-invariant extension ratios.
- **Rule & Heuristic Classifier**:
  - **Left Hand (Chord Root)**: 1 finger $\rightarrow$ C, 2 fingers $\rightarrow$ D, 3 fingers $\rightarrow$ E, 4 fingers $\rightarrow$ F, 5 fingers $\rightarrow$ G, Thumb $\rightarrow$ A, Thumb+Index $\rightarrow$ B.
  - **Right Hand (Chord Quality / Modifier)**: 1 finger $\rightarrow$ Major, 2 fingers $\rightarrow$ Sharp root (#), 3 fingers $\rightarrow$ Minor, 4 fingers $\rightarrow$ Maj7, 5 fingers $\rightarrow$ Min7.
- **Temporal Debouncer (`GestureStabilizer`)**: 3-frame consensus filter eliminating tracking jitter and audio glitching.

### 3. ⚙️ Backend (`/backend`)
- **API & Configuration Service**: Express server providing health metrics, synthesizer preset definitions, and chord structure catalogs.
- **Production Asset Hosting**: Serves the optimized frontend build directly on a single port.
- **DAW / MIDI Bridge Integration**: Extensible foundation for streaming recognized chords via WebSockets or WebMIDI/OSC to external digital audio workstations (Ableton, Logic, FL Studio).

---

## 🚀 Quick Start

### Run Frontend
```bash
cd frontend
npm install
npm run dev
```

### Run Backend
```bash
cd backend
npm install
npm start
```

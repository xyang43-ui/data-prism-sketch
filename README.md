# DATA PRISM: Handheld Audio-Visual Particle Deconstructor

> **Interactive Sketch Drawing & Project Plan**
> A conceptual exploration of visualizing the hidden data layers of our environment using real-time audio and visual data.

## 1. Overview
The **Data Prism** is a handheld interactive device that serves as a digital deconstructor of the surrounding environment. By combining a microphone sensor and a webcam, the system captures real-time audio and visual data, which is processed in **TouchDesigner** to generate a new, re-constructed visual element made of dynamic particles.

---

## 2. The Core Questions (Sketch Requirements)

### What is it?
A handheld interactive "lens" that deconstructs the physical world into digital particulate matter. It reveals the symbiotic relationship between sound waves and visual light.

### Why does it exist?
To explore the hidden data structures of our environment. It addresses the topic of **Divergent Thinking** by merging two distinct sensory inputs into a single, cohesive, and constantly evolving digital representation of reality.

### Where does it live?
**Portable/Handheld context**. It is designed for mobility, allowing the user to interact with a wide range of visual and sonic stimuli in various environments—from urban landscapes to intimate performance spaces.

### When does it operate?
It operates during **Active Interaction**. The system is reactive: it requires sound (voice or ambient) to "energize" the particles and a visual subject to provide the "matter" for deconstruction.

---

## 3. Physicality & Materials

- **Scale:** **Handheld (approx. 140mm x 90mm x 45mm)**. Ergonomic design for one or two-handed operation.
- **Materials:**
  - **Casing:** Transparent **Acrylic/Polycarbonate** (for "material honesty" and to show internal electronics).
  - **Accents:** Anodized **Space Gray Aluminum** for sensor mounts and side rails.
  - **Tactile UI:** Knurled aluminum knobs and perforated stainless steel mesh for the microphone grille.

---

## 4. Visual Logic (The Particle System)

1. **Deconstruction:** Pixel color and luminance data from the webcam determine particle position and color.
2. **Audio Animation:**
   - **Bass (Low Freq):** Controls global turbulence and "drift".
   - **Treble (High Freq):** Modulates individual velocity and jitter (Glitch effect).
   - **Volume (Amplitude):** Determines particle size (Scale).
3. **Aesthetic Styles:** A blend of **Glitch/Data**, **Organic/Fluid**, and **Geometric/Structural** movement.

---

## 5. Project Implementation Plan

### Phase 1: Conceptualization & Sketch (Current Status: ✅)
- [x] Create conceptual sketch requirements.
- [x] Define Physical Form Factor and material finishes.
- [x] Map Visual Element behavior logic.

### Phase 2: TouchDesigner Prototype (Planned)
- [ ] Initialize project structure in TouchDesigner.
- [ ] Implement Audio Analysis (Audio Spectrum CHOP).
- [ ] Develop Video-to-Particle instancing system.
- [ ] Link audio frequencies to particle turbulence and scale.

### Phase 3: Hardware Integration & Final Polish
- [ ] Finalize external sensor calibration.
- [ ] Refine visual aesthetic balance (Glitch vs. Fluid).
- [ ] Design and prototype the physical handheld casing.

---

## 6. How to Run the Interactive Sketch
The `index.html` file in this repository contains a **p5.js** simulation of the project logic.
1. Open the [GitHub Pages Link](https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/) (Once published).
2. Click the mouse anywhere on the canvas to simulate a **"Sound Peak"** and see how the particle field reacts to simulated audio data.

---
*Created as part of the Conductor spec-driven development framework.*

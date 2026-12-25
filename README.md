# Shubham Chaurasia | AI & Data Science Portfolio

**[View live portfolio](https://shubham-ai-portfolio.orangehamster8.chatgpt.site)**

A modern, responsive React + Vite portfolio showcasing applied AI, AI-assisted development and full-stack projects.

**MCA in AI & Data Science** · Graphic Era Hill University (2025–2027)  
**BCA** · Chandigarh University (2022–2025)  
[GitHub profile](https://github.com/XQFKING) · [Download résumé (PDF)](public/assets/Shubham-Chaurasia-Resume.pdf)

## Selected projects

| Project | Focus | Repository | Live demo |
| --- | --- | --- | --- |
| SignBridge ISL | Offline Android isolated-sign recognition, MediaPipe, DTW | [Source & demo](https://github.com/XQFKING/SignBridge-ISL) | [Interactive web lab](https://signbridge-isl-live-lab.orangehamster8.chatgpt.site) |
| ArchSense AI | Graph-based architecture review, resilience and capacity simulation | [Source & demo](https://github.com/XQFKING/ArchSense-AI) | [Live guest demo](https://archsense-ai-advanced.orangehamster8.chatgpt.site) |
| MedFlow AI | Role-based hospital operations, SQLite, synthetic no-show model | [Source & demo](https://github.com/XQFKING/MedFlow-AI) | [Synthetic-data demo](https://medflow-ai-public-demo.orangehamster8.chatgpt.site) |
| Odyssey AI | Worldwide destination search, route planning, budget modelling | [Source & demo](https://github.com/XQFKING/Odyssey-AI) | [Live planner](https://odyssey-ai-travel-studio.orangehamster8.chatgpt.site) |

Each case study explains the problem, approach, demonstrated evidence and limitations. Projects are educational prototypes; simulated outputs and mocked integrations are distinguished from real validation.

## Portfolio features

- Custom interactive 3D network sculpture with Computer Vision, Systems and Data Science modes.
- Pointer-responsive project cards, scroll progress and entrance transitions.
- Category filters, accessible case study dialogs and linked project demonstrations.
- Responsive layout, keyboard navigation, reduced-motion preferences and a motion-pause control.
- One-page résumé view and download, education and professional contact.
- Runs locally without a backend or API keys. The visualization is illustrative, not live analytics.

## Run locally (Windows)

Prerequisite: Node.js 22.12+ (Node 24 tested).

```powershell
git clone https://github.com/XQFKING/Shubham-AI-Portfolio.git
cd Shubham-AI-Portfolio
npm.cmd ci
npm.cmd run dev
```

Open the address displayed by Vite. To verify and build:

```powershell
npm.cmd test
npm.cmd run build
```

Use `npm.cmd run preview` to inspect the production bundle. macOS/Linux: use `npm` in place of `npm.cmd`.

## Structure

```
src/main.jsx       React components, filters, case studies and navigation
src/Field.jsx      Canvas-based 3D network visualization
src/projects.js    Project summaries, evidence and limitations
src/base.css       Layout and accessibility styles
src/modern.css     Motion and interactive visual styles
public/assets/    Approved portrait, project images and public résumé
tests/            Content and asset checks
```

The public résumé includes the professional email and GitHub profile, and omits the phone number and full home address. The portrait is AI-enhanced from the author's supplied photograph. Project visuals are attributed to their respective project repositories; SignBridge's image is a design mockup and MedFlow's is a fictional test fixture.

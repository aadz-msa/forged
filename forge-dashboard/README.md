# The Forge of Ingenium

A medieval RPG-style web interface for a coding event dashboard, inspired by The Witcher 3 game menus.

## Features

### 🎮 RPG-Style Navigation
- Medieval game menu interface with navigation tabs: Inventory, Skills, Quests, Map, Codex
- Dark matte finish with bronze/gold accents
- Immersive fantasy theme

### ⚔️ Teams Management Panel (Left)
- **13 War Bands** (Teams A-M) with proposal tracking
- Click any team to mark their proposal as submitted
- Visual feedback with checkboxes and color changes
- Real-time counter: "Proposals Submitted: X / 13"
- Textured leather panel with engraved styling

### ⏱️ Session Timer (Center)
- **60-minute countdown timer** (MM:SS format)
- Two phases:
  - **Ideation Phase**: First 15 minutes
  - **Building Phase**: Remaining 45 minutes
- Button: "Begin Forging" to start the timer
- Visual phase indicator with progress bar
- Completion message: "The Forge has cooled."
- Stone-textured panel with medieval borders

## Design Style

- **Visual Theme**: Dark medieval RPG (Witcher 3-inspired)
- **Fonts**: Cinzel (medieval serif)
- **Colors**: Charcoal black, dark brown, muted gold (#b8933c), bronze (#8b6914)
- **Textures**: Parchment, worn leather, dark stone
- **Effects**: Subtle shadows and inset borders (NO glowing/neon effects)
- **Interactions**: Smooth transitions with Framer Motion

## Tech Stack

- **React** with TypeScript
- **Vite** (build tool)
- **TailwindCSS v4** (styling)
- **Framer Motion** (subtle animations)
- Custom CSS for medieval theming

## Getting Started

### Installation

```bash
cd forge-dashboard
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
forge-dashboard/
├── src/
│   ├── App.tsx              # Main application component
│   ├── Navigation.tsx       # RPG-style navigation bar
│   ├── TeamsList.tsx        # Left panel - teams with checkboxes
│   ├── SessionTimer.tsx     # Center panel - countdown timer
│   ├── index.css            # TailwindCSS + custom medieval styles
│   └── main.tsx             # Application entry point
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Usage

1. **Navigate**: Use the top navigation menu to switch between different views (currently decorative)
2. **Track Proposals**: Click on any team in the left panel to mark their proposal as submitted
3. **Start Timer**: Click "Begin Forging" to start the 60-minute session countdown
4. **Monitor Progress**: Watch the progress bar and phase indicator during the session
5. **Reset**: When the timer completes, click "Reignite the Forge" to start again

## Customization

### Modify Team Count
Edit `TeamsList.tsx` and adjust the `initialTeams` array.

### Change Timer Duration
Edit `SessionTimer.tsx` and modify the `totalSeconds` constant (3600 = 60 minutes).

### Adjust Color Palette
Edit `src/index.css` and update the CSS variables in `:root`.

## License

This project was created for educational and event management purposes.

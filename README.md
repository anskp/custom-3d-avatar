# 3D Character Customization

A modern, interactive 3D character customization tool built with React Three Fiber. Create and customize your avatar with a wide range of options including heads, hair, facial features, clothing, and accessories.

![Video tutorial](http://img.youtube.com/vi/yA4BpGqT3-s/maxresdefault.jpg)

[Video tutorial](https://youtu.be/yA4BpGqT3-s)

## Features

- 🎨 **Full Character Customization** - Customize head, hair, eyebrows, eyes, nose, face, facial hair, clothing, shoes, hats, glasses, earrings, and bows
- 🎨 **Color Customization** - Change colors for skin, hair, clothing, eyes, and accessories
- 🎭 **Photo Booth Mode** - Switch between different poses (Idle, Chill, Cool, Punch, Ninja, King, Busy)
- 📸 **Screenshot & Export** - Capture and download your customized avatar
- 🎲 **Randomize** - Generate random character combinations with one click
- 💾 **Local Data Storage** - All assets and data stored locally, no backend required
- 🖼️ **High-Quality Thumbnails** - PNG thumbnails for all customization options

## Tech Stack

- **React 18** - UI framework
- **React Three Fiber** - 3D rendering
- **Zustand** - State management
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **GLTF Transform** - 3D model processing
- **Material Symbols** - Icons

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd r3f-ultimate-character-configurator-main
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
├── public/
│   ├── assets/Assets/     # 3D models (.glb) and thumbnails (.png)
│   └── models/            # Core models (Armature, Poses)
├── src/
│   ├── components/
│   │   ├── Avatar.jsx     # 3D avatar rendering
│   │   ├── UI.jsx         # Main UI interface
│   │   ├── Experience.jsx # 3D scene setup
│   │   └── ...
│   ├── store.js           # Zustand state management
│   ├── localData.js       # Local asset definitions
│   └── ...
```

## Customization Options

### Categories
- **Head** - Multiple head shapes with skin tone colors
- **Hair** - Various hairstyles with color options
- **Eyebrows** - Different eyebrow styles
- **Eyes** - Eye variations with color customization
- **Nose** - Nose shape options
- **Face** - Face shape variations
- **Facial Hair** - Mustache and beard options
- **Top** - Shirts, tops, and full outfits
- **Bottom** - Pants and bottoms
- **Shoes** - Footwear options
- **Hat** - Headwear including crowns and special items
- **Glasses** - Eyewear options
- **Earring** - Earring accessories
- **Bow** - Bow accessories

### Color System
- **Head Color** - Automatically syncs to Face, Eyes, and Nose
- **Hair Color** - Applies to hair and eyebrows
- **Clothing Colors** - Customizable for tops, bottoms, and shoes
- **Accent Colors** - For accessories like hats, glasses, earrings, and bows

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

## Notes

- All assets are stored locally in `public/assets/Assets/`
- No backend or database required - everything runs client-side
- Thumbnails are PNG files matching the GLB model names
- Outfit selection automatically removes bottom clothing items
- Color changes in Head category sync to Face, Eyes, and Nose

## License

This project is for educational purposes.

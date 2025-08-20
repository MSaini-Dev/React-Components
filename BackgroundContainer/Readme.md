# BackgroundContainer

A flexible and reusable React component for creating beautiful background containers with optional mask overlays and custom styling.

## Features

- 🖼️ **Custom Background Images** - Set any image as the background
- 🎭 **Mask Overlay Support** - Apply creative masks with both `mask-image` and `-webkit-mask-image`
- 📐 **Flexible Positioning** - Control background sizing and positioning
- 🔧 **TypeScript Ready** - Full TypeScript support with proper typing
- 🎨 **Tailwind Compatible** - Works seamlessly with Tailwind CSS
- ⚡ **Lightweight** - Minimal footprint with maximum flexibility

## Installation

### Option 1: Clone Repository
```bash
git clone https://github.com/<your-username>/background-container.git
cd background-container
npm install
```

### Option 2: Copy Component
Simply copy the `BackgroundContainer.tsx` file into your project's components directory.

## Quick Start

```tsx
import React from "react";
import BackgroundContainer from "./components/BackgroundContainer";

function App() {
  return (
    <BackgroundContainer
      bg="/assets/hero-bg.jpg"
      mask="/assets/gradient-mask.png"
      zIndex="10"
      className="h-screen w-full"
    >
      <div className="flex items-center justify-center h-full">
        <h1 className="text-white text-5xl font-bold drop-shadow-lg">
          Welcome to My App
        </h1>
      </div>
    </BackgroundContainer>
  );
}

export default App;
```

## API Reference

### Props

| Property    | Type        | Required | Default     | Description |
|-------------|-------------|----------|-------------|-------------|
| `bg`        | `string`    | ✅       | —           | URL or path to the background image |
| `zIndex`    | `string`    | ✅       | —           | CSS z-index value for layering control |
| `mask`      | `string`    | ❌       | `undefined` | URL or path to the mask image (optional) |
| `className` | `string`    | ❌       | `""`        | Additional CSS classes (Tailwind supported) |
| `children`  | `ReactNode` | ❌       | `undefined` | Content to render inside the container |

### TypeScript Interface

```tsx
interface BackgroundContainerProps {
  bg: string;
  zIndex: string;
  mask?: string;
  className?: string;
  children?: React.ReactNode;
}
```

## Usage Examples

### Basic Background
```tsx
<BackgroundContainer
  bg="/images/landscape.jpg"
  zIndex="1"
  className="h-96 w-full"
>
  <h2 className="text-white text-center">Beautiful Landscape</h2>
</BackgroundContainer>
```

### With Mask Overlay
```tsx
<BackgroundContainer
  bg="/images/city-skyline.jpg"
  mask="/masks/circular-fade.png"
  zIndex="5"
  className="h-screen w-screen"
>
  <div className="flex flex-col items-center justify-center h-full space-y-4">
    <h1 className="text-4xl font-bold text-white">City Life</h1>
    <p className="text-lg text-gray-200">Experience urban beauty</p>
  </div>
</BackgroundContainer>
```

### Multiple Layers
```tsx
<div className="relative">
  <BackgroundContainer
    bg="/images/bg-layer-1.jpg"
    zIndex="1"
    className="absolute inset-0"
  />
  
  <BackgroundContainer
    bg="/images/bg-layer-2.png"
    mask="/masks/blend-mask.png"
    zIndex="2"
    className="absolute inset-0"
  >
    <div className="relative z-10 p-8">
      <h1>Layered Content</h1>
    </div>
  </BackgroundContainer>
</div>
```

## Styling Guide

### Background Positioning
The component uses `background-size: cover` and `background-position: center` by default, ensuring your images fill the container beautifully.

### Mask Effects
Masks are applied using both `-webkit-mask-image` and `mask-image` for maximum browser compatibility:
- **Black areas** in the mask = visible content
- **Transparent areas** = hidden content
- **Gray areas** = partially visible content

### Z-Index Management
Use the `zIndex` prop to control layer stacking:
```tsx
// Background layer
<BackgroundContainer bg="bg.jpg" zIndex="1" />

// Overlay layer
<BackgroundContainer bg="overlay.png" zIndex="5" />

// Content layer (children have relative z-index)
```

## Best Practices

### Performance
- Optimize images for web (WebP, AVIF formats recommended)
- Use appropriate image dimensions for your use case
- Consider lazy loading for off-screen containers

### Accessibility
- Ensure sufficient contrast between background and text content
- Provide alternative text context when backgrounds convey meaning
- Test with screen readers and keyboard navigation

### Responsive Design
```tsx
<BackgroundContainer
  bg="/images/hero-mobile.jpg"
  zIndex="1"
  className="h-screen w-full md:bg-hero-desktop"
>
  {/* Responsive content */}
</BackgroundContainer>
```

## Browser Support

| Browser | Background Images | Mask Support |
|---------|-------------------|--------------|
| Chrome  | ✅                | ✅           |
| Firefox | ✅                | ✅           |
| Safari  | ✅                | ✅           |
| Edge    | ✅                | ✅           |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you find this component helpful, please consider:
- ⭐ Starring the repository
- 🐛 Reporting issues
- 💡 Suggesting improvements
- 📢 Sharing with others

---

**Made with ❤️ for the React community**
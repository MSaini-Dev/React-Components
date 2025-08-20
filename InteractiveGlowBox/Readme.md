# InteractiveGlowBox

A stunning React component that creates an interactive spotlight effect on background images. Features smooth mouse-following radial gradients with customizable styling and blend modes.

## Features

- ✨ **Interactive Spotlight** - Dynamic radial gradient follows mouse movement
- 🖼️ **Background Image Support** - Any image URL or imported asset
- 🎭 **Blend Mode Effects** - Uses CSS `mix-blend-multiply` for creative visuals
- 🎯 **Smooth Animations** - Fluid transitions with customizable timing
- 📱 **Responsive Design** - Adapts to different container sizes
- 🔧 **Highly Customizable** - Custom classes and styling options
- ⚡ **Lightweight** - Pure React with minimal dependencies
- 🎨 **Creative Potential** - Perfect for hero sections, portfolios, and interactive galleries

## Installation

### Prerequisites
- React project with TypeScript support
- Modern browser with CSS blend mode support

### Setup
1. Copy `InteractiveGlowBox.tsx` to your `components/` directory
2. Import and use in your project

```bash
# If cloning the repository
git clone https://github.com/<your-username>/interactive-glow-box.git
cd interactive-glow-box
npm install
```

## Quick Start

```tsx
import React from "react";
import InteractiveGlowBox from "./components/InteractiveGlowBox";

function App() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-8">
      <InteractiveGlowBox
        backgroundImage="/assets/hero-image.jpg"
        className="w-96 h-96"
      />
    </div>
  );
}

export default App;
```

## API Reference

### Props

| Property          | Type     | Required | Default | Description |
|-------------------|----------|----------|---------|-------------|
| `backgroundImage` | `string` | ✅       | —       | URL path to the background image |
| `className`       | `string` | ❌       | `""`    | Additional CSS classes for styling |

### TypeScript Interface

```tsx
interface InteractiveGlowBoxProps {
  backgroundImage: string;
  className?: string;
}
```

## Usage Examples

### Basic Implementation
```tsx
<InteractiveGlowBox
  backgroundImage="https://picsum.photos/800/600"
/>
```

### Custom Sizing
```tsx
<InteractiveGlowBox
  backgroundImage="/images/portfolio-bg.jpg"
  className="w-full h-screen"
/>
```

### Card Layout
```tsx
<InteractiveGlowBox
  backgroundImage="/images/product-shot.jpg"
  className="w-80 h-48 rounded-lg shadow-2xl"
/>
```

### Hero Section
```tsx
<section className="relative">
  <InteractiveGlowBox
    backgroundImage="/images/hero-background.jpg"
    className="w-full h-[60vh] rounded-2xl"
  />
  <div className="absolute inset-0 flex items-center justify-center">
    <h1 className="text-6xl font-bold text-white z-30">
      Interactive Design
    </h1>
  </div>
</section>
```

### Portfolio Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {portfolioItems.map((item, index) => (
    <InteractiveGlowBox
      key={index}
      backgroundImage={item.image}
      className="aspect-square rounded-xl hover:scale-105 transition-transform duration-300"
    />
  ))}
</div>
```

### Product Showcase
```tsx
<div className="flex flex-wrap gap-6 justify-center">
  <InteractiveGlowBox
    backgroundImage="/products/product-1.jpg"
    className="w-64 h-64 rounded-lg border-2 border-gray-200"
  />
  <InteractiveGlowBox
    backgroundImage="/products/product-2.jpg"
    className="w-64 h-64 rounded-lg border-2 border-gray-200"
  />
</div>
```

## Styling Guide

### Size Variations

#### Small Cards
```tsx
<InteractiveGlowBox
  backgroundImage="/images/thumbnail.jpg"
  className="w-32 h-32"
/>
```

#### Medium Containers
```tsx
<InteractiveGlowBox
  backgroundImage="/images/gallery-item.jpg"
  className="w-64 h-48"
/>
```

#### Large Displays
```tsx
<InteractiveGlowBox
  backgroundImage="/images/hero-bg.jpg"
  className="w-full h-screen"
/>
```

### Shape Variations
```tsx
{/* Circular */}
<InteractiveGlowBox
  backgroundImage="/images/profile.jpg"
  className="w-48 h-48 rounded-full"
/>

{/* Rounded Rectangle */}
<InteractiveGlowBox
  backgroundImage="/images/card-bg.jpg"
  className="w-80 h-52 rounded-2xl"
/>

{/* Sharp Edges */}
<InteractiveGlowBox
  backgroundImage="/images/artwork.jpg"
  className="w-72 h-72 rounded-none"
/>
```

### Layout Integration
```tsx
{/* Flex Layout */}
<div className="flex items-center justify-center space-x-8">
  <InteractiveGlowBox
    backgroundImage="/images/option-1.jpg"
    className="w-48 h-64"
  />
  <InteractiveGlowBox
    backgroundImage="/images/option-2.jpg"
    className="w-48 h-64"
  />
</div>

{/* Grid Layout */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
  {images.map((img, i) => (
    <InteractiveGlowBox
      key={i}
      backgroundImage={img}
      className="aspect-square"
    />
  ))}
</div>
```

## Advanced Customization

### Custom Glow Effects

The component uses CSS custom properties for easy customization:

```css
/* Override glow colors */
.custom-glow .mix-blend-multiply {
  background: radial-gradient(circle, transparent 0%, rgba(255,0,0,0.3) 30%, black 50%) !important;
}

/* Custom transition timing */
.custom-glow [style*="transition"] {
  transition: background 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
}
```

### Blend Mode Alternatives
```css
/* Different blend modes for various effects */
.blend-screen .mix-blend-multiply { mix-blend-mode: screen; }
.blend-overlay .mix-blend-multiply { mix-blend-mode: overlay; }
.blend-soft-light .mix-blend-multiply { mix-blend-mode: soft-light; }
.blend-hard-light .mix-blend-multiply { mix-blend-mode: hard-light; }
```

### Custom Hover Text
The component displays "Hover" by default. You can customize this by modifying the component:

```tsx
// Custom text example
<div
  ref={glowRef}
  className="absolute inset-[-1px] bg-black rounded-2xl flex justify-center items-center mix-blend-multiply font-semibold text-3xl"
>
  Explore
</div>
```

## Integration Examples

### React Router Navigation
```tsx
import { useNavigate } from 'react-router-dom';

function GalleryItem({ image, route }) {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(route)}
      className="cursor-pointer transition-transform hover:scale-105"
    >
      <InteractiveGlowBox
        backgroundImage={image}
        className="w-80 h-60 rounded-lg"
      />
    </div>
  );
}
```

### Modal Trigger
```tsx
function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {images.map((img, index) => (
          <div 
            key={index}
            onClick={() => setSelectedImage(img)}
            className="cursor-pointer"
          >
            <InteractiveGlowBox
              backgroundImage={img.thumbnail}
              className="aspect-square"
            />
          </div>
        ))}
      </div>
      
      {selectedImage && (
        <Modal image={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </>
  );
}
```

### Content Overlay
```tsx
function FeatureCard({ image, title, description }) {
  return (
    <div className="relative group">
      <InteractiveGlowBox
        backgroundImage={image}
        className="w-full h-64 rounded-xl"
      />
      
      {/* Overlay content */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex flex-col justify-end p-6 z-40">
        <h3 className="text-white text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-200 text-sm">{description}</p>
      </div>
    </div>
  );
}
```

## Animation Patterns

### Entrance Animations
```tsx
<div className="animate-fade-in-up">
  <InteractiveGlowBox
    backgroundImage="/images/hero.jpg"
    className="w-full h-96"
  />
</div>
```

### Hover Enhancements
```tsx
<div className="group">
  <InteractiveGlowBox
    backgroundImage="/images/project.jpg"
    className="w-80 h-60 transition-all duration-500 group-hover:shadow-2xl group-hover:scale-105"
  />
</div>
```

### Loading States
```tsx
function LoadingGlowBox({ src, alt }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative">
      {!loaded && (
        <div className="absolute inset-0 bg-gray-300 animate-pulse rounded-2xl" />
      )}
      <InteractiveGlowBox
        backgroundImage={src}
        className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
      <img 
        src={src} 
        alt={alt}
        onLoad={() => setLoaded(true)}
        className="hidden"
      />
    </div>
  );
}
```

## Performance Optimization

### Image Loading Best Practices
```tsx
// Lazy loading with Intersection Observer
function LazyGlowBox({ src, ...props }) {
  const [imageSrc, setImageSrc] = useState('');
  const [inView, setInView] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (inView) setImageSrc(src);
  }, [inView, src]);

  return (
    <div ref={ref}>
      <InteractiveGlowBox backgroundImage={imageSrc} {...props} />
    </div>
  );
}
```

### Memory Management
```tsx
// Cleanup on unmount
useEffect(() => {
  const glowElement = glowRef.current;
  
  return () => {
    if (glowElement) {
      glowElement.style.background = '';
    }
  };
}, []);
```

## Responsive Design

### Mobile-First Approach
```tsx
<InteractiveGlowBox
  backgroundImage="/images/responsive.jpg"
  className="w-full h-48 sm:h-64 md:h-80 lg:h-96 xl:h-screen"
/>
```

### Breakpoint-Specific Styling
```tsx
<InteractiveGlowBox
  backgroundImage="/images/adaptive.jpg"
  className="
    w-full h-40
    sm:w-80 sm:h-60
    md:w-96 md:h-72
    lg:w-[32rem] lg:h-80
    xl:w-[36rem] xl:h-96
  "
/>
```

## Browser Support

| Browser | Radial Gradients | Mix Blend Modes | Mouse Events | Overall Support |
|---------|------------------|-----------------|--------------|-----------------|
| Chrome  | ✅                | ✅               | ✅            | ✅               |
| Firefox | ✅                | ✅               | ✅            | ✅               |
| Safari  | ✅                | ✅               | ✅            | ✅               |
| Edge    | ✅                | ✅               | ✅            | ✅               |
| IE 11   | ⚠️                | ❌               | ✅            | ❌               |

**Fallback**: On browsers without blend mode support, the component will show a standard image without the glow effect.

## Accessibility Considerations

### Screen Reader Support
```tsx
<InteractiveGlowBox
  backgroundImage="/images/content.jpg"
  className="w-80 h-60"
  // Add ARIA attributes for decorative images
  role="img"
  aria-label="Interactive portfolio showcase"
/>
```

### Keyboard Navigation
```tsx
<div 
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleInteraction();
    }
  }}
  role="button"
  aria-label="Explore project details"
>
  <InteractiveGlowBox
    backgroundImage="/images/accessible.jpg"
    className="w-72 h-48"
  />
</div>
```

### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  .interactive-glow-box [style*="transition"] {
    transition: none !important;
  }
}
```

## Common Use Cases

### Portfolio Galleries
Perfect for showcasing creative work with an interactive twist.

### Product Catalogs
Highlight product features with engaging hover effects.

### Hero Sections
Create memorable landing page experiences.

### Team Member Cards
Add personality to team introductions.

### Blog Post Previews
Make content discovery more engaging.

### Art Exhibitions
Showcase artwork with museum-quality presentation.

## Troubleshooting

### Common Issues

**Glow effect not visible:**
```tsx
// Ensure proper z-index stacking
<div className="relative z-0">
  <InteractiveGlowBox
    backgroundImage="/images/bg.jpg"
    className="relative z-10"
  />
</div>
```

**Image not loading:**
```tsx
// Check image path and CORS settings
<InteractiveGlowBox
  backgroundImage="/public/images/photo.jpg" // ❌ Wrong
  backgroundImage="/images/photo.jpg"        // ✅ Correct
/>
```

**Performance issues:**
```tsx
// Optimize images for web
// Use WebP format when possible
// Implement lazy loading for large galleries
```

### Debug Mode
```tsx
// Add debugging styles
<InteractiveGlowBox
  backgroundImage="/images/debug.jpg"
  className="border-2 border-red-500 bg-yellow-100"
/>
```

## Testing

### Unit Testing Example
```tsx
import { render, fireEvent, screen } from '@testing-library/react';
import InteractiveGlowBox from './InteractiveGlowBox';

test('updates glow position on mouse move', () => {
  render(
    <InteractiveGlowBox 
      backgroundImage="/test-image.jpg" 
      data-testid="glow-box"
    />
  );
  
  const glowBox = screen.getByTestId('glow-box');
  
  fireEvent.mouseMove(glowBox, { clientX: 100, clientY: 100 });
  
  // Assert glow position updated
  expect(glowBox.querySelector('[ref="glowRef"]')).toHaveStyle(
    'background: radial-gradient(circle at 100px 100px, ...)'
  );
});
```

## Contributing

We welcome contributions! Here's how you can help:

1. 🐛 **Report Bugs** - File detailed bug reports
2. 💡 **Suggest Features** - Share enhancement ideas
3. 🔧 **Submit PRs** - Contribute code improvements
4. 📚 **Improve Documentation** - Help make docs clearer
5. 🎨 **Share Examples** - Show creative implementations

### Development Setup
```bash
git clone <repository-url>
cd interactive-glow-box
npm install
npm run dev
```

## License

MIT License - free for personal and commercial use.

## Changelog

### v1.0.0
- Initial release with interactive glow effects
- Background image support
- Mouse tracking functionality
- Blend mode effects
- TypeScript support

## Support

If you find InteractiveGlowBox useful:
- ⭐ **Star the repository**
- 🐦 **Share your creations** on social media
- 💬 **Join discussions** in issues
- ☕ **Support development** (optional)

---

**Built with ✨ for developers who love interactive and engaging user interfaces**
# InfiniteLogoScroll

A beautiful, infinite-scrolling technology showcase component for React that displays tech stack icons with smooth animations and hover effects.

## Features

- 🔄 **Infinite Scroll** - Seamless horizontal scrolling animation
- ⏸️ **Hover Interactions** - Pause on hover with scale effects
- 🎨 **Fully Customizable** - Colors, sizing, spacing, and animation speed
- 🔧 **Devicons Integration** - Powered by [Devicons](https://devicon.dev/) for 150+ tech logos
- 📱 **Responsive Design** - Works perfectly on all screen sizes
- ⚡ **Lightweight** - No external dependencies except React and Tailwind
- 🎯 **TypeScript Ready** - Full TypeScript support with proper interfaces

## Installation

### Prerequisites
- React project with Tailwind CSS configured
- Modern browser with CSS animation support

### Option 1: Copy Component
1. Copy `InfiniteLogoScroll.tsx` to your `components/` directory
2. Import and use in your project

### Option 2: Clone Repository
```bash
git clone https://github.com/<your-username>/tech-slider.git
cd tech-slider
npm install
```

## Quick Start

```tsx
import React from "react";
import InfiniteLogoScroll from "./components/InfiniteLogoScroll";

function App() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          My Tech Stack
        </h1>
        <InfiniteLogoScroll />
      </div>
    </div>
  );
}

export default App;
```

## API Reference

### Props

| Property    | Type       | Required | Default                    | Description |
|-------------|------------|----------|----------------------------|-------------|
| `icons`     | `string[]` | ❌       | React, HTML5, CSS3, JS... | Array of Devicon class names |
| `speed`     | `number`   | ❌       | `30`                       | Animation duration in seconds |
| `size`      | `string`   | ❌       | `"text-6xl"`               | Tailwind text size class |
| `bgColor`   | `string`   | ❌       | `"bg-gray-200"`            | Background color for icon containers |
| `textColor` | `string`   | ❌       | `"text-black"`             | Icon color class |
| `gap`       | `string`   | ❌       | `"gap-8"`                  | Spacing between icons (Tailwind gap) |

### TypeScript Interface

```tsx
interface InfiniteLogoScrollProps {
  icons?: string[];
  speed?: number;
  size?: string;
  bgColor?: string;
  textColor?: string;
  gap?: string;
}
```

## Usage Examples

### Default Configuration
```tsx
<InfiniteLogoScroll />
```

### Custom Tech Stack
```tsx
<InfiniteLogoScroll
  icons={[
    "devicon-python-plain",
    "devicon-django-plain",
    "devicon-postgresql-plain",
    "devicon-docker-plain",
    "devicon-kubernetes-plain",
    "devicon-aws-original"
  ]}
  speed={25}
  size="text-5xl"
/>
```

### Dark Theme Setup
```tsx
<InfiniteLogoScroll
  icons={[
    "devicon-nextjs-original",
    "devicon-typescript-plain",
    "devicon-graphql-plain",
    "devicon-prisma-original"
  ]}
  bgColor="bg-slate-800"
  textColor="text-white"
  speed={20}
  gap="gap-12"
/>
```

### Fast Animation
```tsx
<InfiniteLogoScroll
  speed={15}
  size="text-4xl"
  gap="gap-6"
/>
```

### Large Icons with Custom Styling
```tsx
<InfiniteLogoScroll
  size="text-8xl"
  bgColor="bg-gradient-to-br from-blue-500 to-purple-600"
  textColor="text-white"
  gap="gap-16"
  speed={40}
/>
```

## Available Devicons

The component supports all [Devicons](https://devicon.dev/) technology logos. Here are some popular ones:

### Frontend
```tsx
const frontendIcons = [
  "devicon-react-original",
  "devicon-vuejs-plain",
  "devicon-angular-plain",
  "devicon-svelte-plain",
  "devicon-nextjs-original",
  "devicon-nuxtjs-plain"
];
```

### Backend
```tsx
const backendIcons = [
  "devicon-nodejs-plain",
  "devicon-express-original",
  "devicon-django-plain",
  "devicon-flask-original",
  "devicon-spring-plain",
  "devicon-laravel-plain"
];
```

### Databases
```tsx
const databaseIcons = [
  "devicon-mongodb-plain",
  "devicon-postgresql-plain",
  "devicon-mysql-plain",
  "devicon-redis-plain",
  "devicon-firebase-plain"
];
```

### Languages
```tsx
const languageIcons = [
  "devicon-javascript-plain",
  "devicon-typescript-plain",
  "devicon-python-plain",
  "devicon-java-plain",
  "devicon-csharp-plain",
  "devicon-go-plain"
];
```

### DevOps & Tools
```tsx
const toolIcons = [
  "devicon-docker-plain",
  "devicon-kubernetes-plain",
  "devicon-git-plain",
  "devicon-github-original",
  "devicon-aws-original",
  "devicon-googlecloud-plain"
];
```

## Customization Guide

### Animation Speed
- **Slow**: `speed={45}` - Relaxed, easy to read
- **Medium**: `speed={30}` - Default balanced speed
- **Fast**: `speed={15}` - Dynamic, attention-grabbing

### Icon Sizing
```tsx
// Small icons
<InfiniteLogoScroll size="text-3xl" gap="gap-4" />

// Medium icons (default)
<InfiniteLogoScroll size="text-6xl" gap="gap-8" />

// Large icons
<InfiniteLogoScroll size="text-9xl" gap="gap-16" />
```

### Color Themes

#### Light Theme
```tsx
<InfiniteLogoScroll
  bgColor="bg-white"
  textColor="text-slate-700"
/>
```

#### Dark Theme
```tsx
<InfiniteLogoScroll
  bgColor="bg-slate-900"
  textColor="text-white"
/>
```

#### Gradient Theme
```tsx
<InfiniteLogoScroll
  bgColor="bg-gradient-to-r from-purple-500 to-pink-500"
  textColor="text-white"
/>
```

## Styling Customization

### Custom CSS Classes
The component generates these CSS classes you can override:

```css
/* Custom animation timing */
.scroll-animation {
  animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
}

/* Custom hover effects */
.scroll-animation:hover {
  animation-play-state: paused;
  filter: brightness(1.1);
}

/* Icon container styling */
.tech-icon {
  transition: all 0.3s ease-in-out;
  border-radius: 12px;
}
```

### Responsive Design
```tsx
<InfiniteLogoScroll
  size="text-4xl md:text-6xl lg:text-8xl"
  gap="gap-4 md:gap-8 lg:gap-12"
/>
```

## Advanced Usage

### Multiple Sliders with Different Speeds
```tsx
<div className="space-y-8">
  {/* Fast slider */}
  <InfiniteLogoScroll
    icons={frontendIcons}
    speed={20}
    size="text-5xl"
  />
  
  {/* Slow slider (opposite direction via CSS) */}
  <div className="[&_.scroll-animation]:reverse">
    <InfiniteLogoScroll
      icons={backendIcons}
      speed={35}
      size="text-4xl"
    />
  </div>
</div>
```

### Integration with Sections
```tsx
<section className="py-16 bg-slate-900">
  <div className="max-w-6xl mx-auto px-4">
    <h2 className="text-3xl font-bold text-center text-white mb-12">
      Technologies I Work With
    </h2>
    <InfiniteLogoScroll
      bgColor="bg-slate-800"
      textColor="text-blue-400"
      speed={25}
    />
  </div>
</section>
```

## Performance Considerations

- **Icon Loading**: Devicons CSS is loaded once per component instance
- **Animation Performance**: Uses CSS transforms for smooth 60fps animations
- **Memory Usage**: Lightweight - only renders visible icons + duplicates
- **Bundle Size**: Zero JavaScript dependencies beyond React

## Browser Support

| Browser | CSS Animations | Devicons | Overall Support |
|---------|----------------|----------|-----------------|
| Chrome  | ✅              | ✅        | ✅               |
| Firefox | ✅              | ✅        | ✅               |
| Safari  | ✅              | ✅        | ✅               |
| Edge    | ✅              | ✅        | ✅               |
| IE 11   | ❌              | ❌        | ❌               |

## Troubleshooting

### Icons Not Displaying
1. Check that Devicon CSS is loading properly
2. Verify icon class names on [devicon.dev](https://devicon.dev/)
3. Ensure proper internet connection for CDN

### Animation Issues
1. Confirm Tailwind CSS is configured
2. Check for conflicting CSS animations
3. Verify browser support for CSS transforms

### Performance Problems
1. Reduce the number of icons
2. Increase animation speed (lower number)
3. Use smaller icon sizes

## Contributing

We welcome contributions! Here's how you can help:

1. 🐛 **Report Bugs** - Open issues for any problems
2. 💡 **Suggest Features** - Share your ideas for improvements
3. 🔧 **Submit PRs** - Fix bugs or add new features
4. 📖 **Improve Docs** - Help make documentation clearer

### Development Setup
```bash
git clone <your-repo>
cd tech-slider
npm install
npm run dev
```

## License

MIT License - feel free to use in personal and commercial projects.

## Support

If you find InfiniteLogoScroll helpful:
- ⭐ **Star the repository**
- 🐦 **Share on social media**
- 💬 **Join the discussion** in issues
- ☕ **Buy me a coffee** (optional)

## Changelog

### v1.0.0
- Initial release with infinite scroll
- Devicons integration
- Hover pause functionality
- Full TypeScript support

---

**Built with ❤️ for developers who love to showcase their tech stack**
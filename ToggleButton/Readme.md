# ToggleSwitch

A sleek, accessible toggle switch component for React with smooth animations and customizable styling. Perfect for theme switchers, settings toggles, and binary option selections.

## Features

- 🎯 **Smooth Animations** - Customizable transition duration with CSS easing
- ♿ **Fully Accessible** - WCAG compliant with keyboard navigation and ARIA support
- 🎨 **Highly Customizable** - Colors, labels, timing, and styling options
- 📱 **Responsive Design** - Adapts beautifully to different screen sizes
- ⚡ **Lightweight** - Zero dependencies, pure React with Tailwind CSS
- 🔧 **TypeScript Ready** - Complete TypeScript support with proper interfaces
- 🎭 **Visual Effects** - Uses CSS `mix-blend-mode` for smooth color transitions

## Installation

### Prerequisites
- React project with Tailwind CSS configured
- Modern browser with CSS blend mode support

### Setup
1. Copy `ToggleButton.tsx` to your `components/` directory
2. Import and use in your project

```bash
# If cloning the repository
git clone https://github.com/<your-username>/toggle-switch.git
cd toggle-switch
npm install
```

## Quick Start

```tsx
import React, { useState } from "react";
import ToggleSwitch from "./components/ToggleSwitch";

function App() {
  const [theme, setTheme] = useState("dark");

  const handleThemeToggle = (position: number) => {
    setTheme(position === 0 ? "dark" : "light");
    // Apply theme logic here
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Current theme: {theme}
        </h1>
        <ToggleSwitch
          option1="Dark"
          option2="Light"
          onToggle={handleThemeToggle}
        />
      </div>
    </div>
  );
}

export default App;
```

## API Reference

### Props

| Property    | Type                      | Required | Default     | Description |
|-------------|---------------------------|----------|-------------|-------------|
| `option1`   | `string`                  | ❌       | `"Dark"`    | Label for the left/first option |
| `option2`   | `string`                  | ❌       | `"Light"`   | Label for the right/second option |
| `duration`  | `number`                  | ❌       | `300`       | Animation duration in milliseconds |
| `onToggle`  | `(position: number) => void` | ❌    | `() => {}`  | Callback function with position (0 or 1) |
| `bgColor`   | `string`                  | ❌       | `"bg-white"` | Tailwind background color class |
| `textColor` | `string`                  | ❌       | `"text-black"` | Tailwind text color class |

### TypeScript Interface

```tsx
interface ToggleSwitchProps {
  option1?: string;
  option2?: string;
  duration?: number;
  onToggle?: (pos: number) => void;
  bgColor?: string;
  textColor?: string;
}
```

### Return Values

The `onToggle` callback receives:
- `0` - Left option (option1) is selected
- `1` - Right option (option2) is selected

## Usage Examples

### Basic Toggle
```tsx
<ToggleSwitch />
```

### Custom Labels
```tsx
<ToggleSwitch
  option1="ON"
  option2="OFF"
  onToggle={(pos) => console.log(pos === 0 ? "ON" : "OFF")}
/>
```

### Theme Switcher
```tsx
<ToggleSwitch
  option1="🌙 Dark"
  option2="☀️ Light"
  bgColor="bg-slate-800"
  textColor="text-white"
  duration={400}
  onToggle={handleThemeChange}
/>
```

### Settings Toggle
```tsx
<ToggleSwitch
  option1="Enabled"
  option2="Disabled"
  bgColor="bg-green-100"
  textColor="text-green-800"
  onToggle={(pos) => {
    updateSettings({ notifications: pos === 0 });
  }}
/>
```

### Language Switcher
```tsx
<ToggleSwitch
  option1="EN"
  option2="ES"
  duration={200}
  bgColor="bg-blue-500"
  textColor="text-white"
  onToggle={(pos) => {
    setLanguage(pos === 0 ? "en" : "es");
  }}
/>
```

### Fast Animation
```tsx
<ToggleSwitch
  option1="Fast"
  option2="Slow"
  duration={150}
/>
```

### Slow Animation
```tsx
<ToggleSwitch
  option1="Smooth"
  option2="Elegant"
  duration={600}
/>
```

## Styling Guide

### Color Themes

#### Dark Theme
```tsx
<ToggleSwitch
  bgColor="bg-gray-900"
  textColor="text-gray-100"
  option1="Dark Mode"
  option2="Light Mode"
/>
```

#### Colorful Theme
```tsx
<ToggleSwitch
  bgColor="bg-gradient-to-r from-purple-500 to-pink-500"
  textColor="text-white"
  option1="Creative"
  option2="Professional"
/>
```

#### Minimal Theme
```tsx
<ToggleSwitch
  bgColor="bg-gray-100"
  textColor="text-gray-600"
  option1="Simple"
  option2="Clean"
/>
```

### Size Variations

The component automatically adapts its size based on content and screen size:
- **Mobile**: `text-2xl` (smaller, touch-friendly)
- **Desktop**: `text-4xl` (larger, more prominent)

### Custom Styling

You can wrap the component for additional styling:

```tsx
<div className="shadow-lg rounded-lg overflow-hidden">
  <ToggleSwitch
    bgColor="bg-white"
    textColor="text-slate-700"
  />
</div>
```

## Animation Timing

Choose the right duration for your use case:

- **Instant**: `duration={0}` - No animation
- **Snappy**: `duration={150}` - Quick, responsive feel
- **Default**: `duration={300}` - Balanced, pleasant
- **Smooth**: `duration={500}` - Elegant, deliberate
- **Slow**: `duration={800}` - Dramatic, attention-grabbing

## Accessibility Features

### Keyboard Navigation
- **Tab**: Focus the toggle switch
- **Enter** or **Space**: Activate the toggle
- **Escape**: Remove focus (browser default)

### Screen Reader Support
- `role="switch"` for proper semantics
- `aria-checked` indicates current state
- `tabIndex={0}` enables keyboard focus

### WCAG Compliance
- ✅ **2.1.1**: Keyboard accessible
- ✅ **2.1.2**: No keyboard traps
- ✅ **4.1.2**: Proper ARIA attributes
- ✅ **3.2.2**: Predictable functionality

## Integration Examples

### React State Management
```tsx
function SettingsPanel() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <label>Dark Mode</label>
        <ToggleSwitch
          option1="Off"
          option2="On"
          onToggle={(pos) => setDarkMode(pos === 1)}
        />
      </div>
      
      <div className="flex justify-between items-center">
        <label>Notifications</label>
        <ToggleSwitch
          option1="Off"
          option2="On"
          onToggle={(pos) => setNotifications(pos === 1)}
        />
      </div>
    </div>
  );
}
```

### Form Integration
```tsx
function ProfileForm() {
  const [formData, setFormData] = useState({
    isPublic: false,
    emailNotifications: true
  });

  return (
    <form className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">
          Profile Visibility
        </label>
        <ToggleSwitch
          option1="Private"
          option2="Public"
          onToggle={(pos) => 
            setFormData(prev => ({ ...prev, isPublic: pos === 1 }))
          }
        />
      </div>
    </form>
  );
}
```

### Context API Integration
```tsx
const ThemeContext = createContext();

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      <Header>
        <ToggleSwitch
          option1="🌙"
          option2="☀️"
          onToggle={(pos) => setIsDark(pos === 0)}
        />
      </Header>
    </ThemeContext.Provider>
  );
}
```

## Advanced Customization

### Custom Blend Modes
The component uses `mix-blend-difference` by default. You can customize this:

```tsx
// Override in your CSS
.custom-toggle .mix-blend-difference {
  mix-blend-mode: multiply;
  /* or: exclusion, overlay, soft-light, etc. */
}
```

### Custom Transitions
```tsx
// Add custom easing functions
.custom-toggle [style*="transition"] {
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important;
}
```

### Responsive Breakpoints
```tsx
<div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">
  <ToggleSwitch />
</div>
```

## Common Use Cases

### Theme Switcher
```tsx
const ThemeToggle = () => (
  <ToggleSwitch
    option1="🌙 Dark"
    option2="☀️ Light"
    bgColor="bg-slate-200 dark:bg-slate-700"
    textColor="text-slate-800 dark:text-slate-200"
    onToggle={(pos) => {
      document.documentElement.classList.toggle('dark', pos === 0);
    }}
  />
);
```

### Language Selector
```tsx
const LanguageToggle = () => (
  <ToggleSwitch
    option1="🇺🇸 EN"
    option2="🇪🇸 ES"
    onToggle={(pos) => {
      i18n.changeLanguage(pos === 0 ? 'en' : 'es');
    }}
  />
);
```

### Feature Toggle
```tsx
const FeatureToggle = ({ feature, onUpdate }) => (
  <ToggleSwitch
    option1="Disabled"
    option2="Enabled"
    bgColor={feature.enabled ? "bg-green-100" : "bg-red-100"}
    textColor={feature.enabled ? "text-green-800" : "text-red-800"}
    onToggle={(pos) => onUpdate({ ...feature, enabled: pos === 1 })}
  />
);
```

## Browser Support

| Browser | CSS Blend Modes | Animations | Overall Support |
|---------|-----------------|------------|-----------------|
| Chrome  | ✅               | ✅          | ✅               |
| Firefox | ✅               | ✅          | ✅               |
| Safari  | ✅               | ✅          | ✅               |
| Edge    | ✅               | ✅          | ✅               |
| IE 11   | ❌               | ⚠️          | ❌               |

**Note**: On browsers without blend mode support, the toggle will still function but with a simpler visual effect.

## Performance Considerations

- **Lightweight**: ~2KB minified
- **No Dependencies**: Only React + Tailwind
- **Optimized Animations**: Uses CSS transforms for 60fps performance
- **Memory Efficient**: No memory leaks or listeners

## Troubleshooting

### Common Issues

**Toggle not visible:**
```tsx
// Ensure container has proper dimensions
<div className="w-64 h-16">
  <ToggleSwitch />
</div>
```

**Colors not working:**
```tsx
// Make sure Tailwind classes are available
<ToggleSwitch bgColor="bg-blue-500" textColor="text-white" />
```

**Animation stuttering:**
```tsx
// Try adjusting duration or using hardware acceleration
<ToggleSwitch duration={200} />
```

### Debug Mode
```tsx
<ToggleSwitch
  onToggle={(pos) => {
    console.log('Toggle position:', pos);
    console.log('Selected option:', pos === 0 ? 'option1' : 'option2');
  }}
/>
```

## Testing

### Unit Testing Example (Jest + React Testing Library)
```tsx
import { render, fireEvent, screen } from '@testing-library/react';
import ToggleSwitch from './ToggleSwitch';

test('calls onToggle with correct position', () => {
  const mockToggle = jest.fn();
  render(<ToggleSwitch onToggle={mockToggle} />);
  
  const toggle = screen.getByRole('switch');
  fireEvent.click(toggle);
  
  expect(mockToggle).toHaveBeenCalledWith(1);
});
```

## Contributing

We welcome contributions! Here's how you can help:

1. 🐛 **Report Bugs** - File issues with detailed descriptions
2. 💡 **Request Features** - Share ideas for improvements
3. 🔧 **Submit PRs** - Fix bugs or add new functionality
4. 📚 **Improve Docs** - Help make documentation clearer

### Development Setup
```bash
git clone <repository-url>
cd toggle-switch
npm install
npm run dev
```

## License

MIT License - feel free to use in personal and commercial projects.

## Changelog

### v1.0.0
- Initial release with smooth animations
- Full accessibility support
- TypeScript integration
- Customizable styling options

## Support

If you find ToggleSwitch useful:
- ⭐ **Star the repository**
- 🐦 **Share on social media**
- 💬 **Join discussions** in issues
- ☕ **Support development** (optional)

---

**Built with ❤️ for developers who value accessibility and smooth user experiences**
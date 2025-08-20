# ⚡ TechSlider – Reusable React Component

A **scrolling technology slider** built with **React + TailwindCSS** that uses [Devicons](https://devicon.dev/) for tech logos.  
It automatically scrolls icons horizontally with hover pause effect.  

---

## 🚀 Features
- 🔁 Infinite horizontal scroll
- ⏸️ Pause on hover
- 🎨 Customizable colors, gap, and icon size
- ⚡ Uses [Devicon](https://devicon.dev/) for technology logos
- 📱 Responsive and lightweight

---

## 📦 Installation

1. Install **TailwindCSS** in your project (if not already).
2. Copy `TechSlider.tsx` into your `components/` folder.
3. That’s it 🎉

---

## 🔧 Usage

```tsx
import TechSlider from "./components/TechSlider";

function App() {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-900">
      <TechSlider />
    </div>
  );
}

export default App;

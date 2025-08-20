import { useState, KeyboardEvent } from "react";

interface ToggleSwitchProps {
  option1?: string;             // First label (e.g., "Dark")
  option2?: string;             // Second label (e.g., "Light")
  duration?: number;            // Transition duration in ms
  onToggle?: (pos: number) => void; // Callback with 0 or 1
  bgColor?: string;             // Background color for container
  textColor?: string;           // Text color (default: black)
}

export default function ToggleSwitch({
  option1 = "Dark",
  option2 = "Light",
  duration = 300,
  onToggle = () => {},
  bgColor = "bg-white",
  textColor = "text-black",
}: ToggleSwitchProps) {
  const [pos, setPos] = useState(0); // 0 = left, 1 = right

  function handleToggle() {
    setPos((prev) => {
      const nextPos = prev === 0 ? 1 : 0;
      onToggle(nextPos); // ✅ pass state to parent
      return nextPos;
    });
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToggle();
    }
  }

  return (
    <div className="w-full h-full flex justify-center items-center">
      <div
        role="switch"
        aria-checked={pos === 1}
        tabIndex={0}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={`relative w-fit h-fit py-3 px-4 flex justify-center items-center gap-6 ${bgColor} ${textColor} rounded-md text-2xl sm:text-4xl cursor-pointer select-none`}
      >
        {/* Toggle cover */}
        <div
          className={`absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] ${bgColor} mix-blend-difference z-20 rounded-sm`}
          style={{
            transform: pos === 0 ? "translateX(0)" : "translateX(100%)",
            transition: `transform ${duration}ms ease`,
          }}
        ></div>

        {/* Labels */}
        <p>{option1}</p>
        <p>{option2}</p>
      </div>
    </div>
  );
}

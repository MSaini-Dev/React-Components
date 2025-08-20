import React from "react";

interface TechSliderProps {
  icons?: string[];       // Array of Devicon class names
  speed?: number;         // Animation speed (seconds)
  size?: string;          // Icon size (Tailwind text size, e.g., "text-6xl")
  bgColor?: string;       // Background color for icons
  textColor?: string;     // Icon color
  gap?: string;           // Gap between icons (Tailwind spacing)
}

const TechSlider: React.FC<TechSliderProps> = ({
  icons = [
    "devicon-react-original",
    "devicon-html5-plain",
    "devicon-css3-plain",
    "devicon-javascript-plain",
    "devicon-tailwindcss-plain",
    "devicon-nodejs-plain",
    "devicon-express-original",
    "devicon-mongodb-plain",
    "devicon-git-plain",
    "devicon-github-original",
  ],
  speed = 30,
  size = "text-6xl",
  bgColor = "bg-gray-200",
  textColor = "text-black",
  gap = "gap-8",
}) => {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Devicons CSS */}
      <link
        rel="stylesheet"
        type="text/css"
        href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
      />

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .scroll-animation {
          display: flex;
          animation: scroll ${speed}s linear infinite;
        }
        .scroll-animation:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Gradient overlay for fade effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-30 pointer-events-none"></div>

      {/* Scrolling container */}
      <div className="flex items-center">
        <div className="scroll-animation">
          {/* First set of icons */}
          <div className={`flex ${gap} py-8`}>
            {icons.map((icon, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 transform hover:scale-110 transition-transform duration-300"
              >
                <i
                  className={`${icon} ${size} h-fit w-fit p-4 ${textColor} ${bgColor} rounded-lg shadow-lg hover:shadow-2xl`}
                ></i>
              </div>
            ))}
          </div>

          {/* Second set (duplicate for seamless loop) */}
          <div className={`flex ${gap} py-8`}>
            {icons.map((icon, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 transform hover:scale-110 transition-transform duration-300"
              >
                <i
                  className={`${icon} ${size} h-fit w-fit p-4 ${textColor} ${bgColor} rounded-lg shadow-lg hover:shadow-2xl`}
                ></i>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechSlider;

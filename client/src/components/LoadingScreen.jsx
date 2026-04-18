import { useEffect, useState } from "react";

const MESSAGES = [
  "Analyzing your room layout...",
  "Applying design principles...",
  "Selecting furniture and decor...",
  "Adjusting lighting and colors...",
  "Adding finishing touches...",
  "Almost there...",
];

export default function LoadingScreen({ style }) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex((i) => (i + 1) % MESSAGES.length);
    }, 4000);

    const progressInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 92) return p;
        return p + Math.random() * 3;
      });
    }, 800);

    return () => {
      clearInterval(msgInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-10 animate-fade-in">
      {/* Animated icon */}
      <div className="relative">
        <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-brand-600 to-purple-700 flex items-center justify-center text-5xl shadow-2xl shadow-brand-900/60 animate-pulse">
          {style?.emoji || "🏠"}
        </div>
        {/* Orbiting dots */}
        <div className="absolute inset-0 animate-spin-slow">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-brand-400" />
        </div>
        <div className="absolute inset-0 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "2s" }}>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-purple-400" />
        </div>
      </div>

      {/* Text */}
      <div className="text-center space-y-3">
        <h3 className="font-display text-2xl font-bold">
          Creating your{" "}
          <span className="gradient-text">{style?.label || "Custom"}</span> design
        </h3>
        <p className="text-white/50 text-sm animate-pulse min-h-[20px]">
          {MESSAGES[msgIndex]}
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-sm space-y-2">
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-500 to-purple-500 rounded-full transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-right text-xs text-white/30">{Math.round(progress)}%</p>
      </div>

      <p className="text-white/30 text-xs text-center max-w-xs">
        AI image generation typically takes 20–60 seconds. Please wait...
      </p>
    </div>
  );
}

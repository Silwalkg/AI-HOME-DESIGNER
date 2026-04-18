import { useState, useRef, useCallback } from "react";
import toast from "react-hot-toast";

export default function ResultView({ result, onReset, onNewStyle }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const updateSlider = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  }, []);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    updateSlider(e.clientX);
  };

  const handleMouseMove = useCallback(
    (e) => {
      if (!isDragging) return;
      updateSlider(e.clientX);
    },
    [isDragging, updateSlider]
  );

  const handleMouseUp = () => setIsDragging(false);

  const handleTouchMove = (e) => {
    updateSlider(e.touches[0].clientX);
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(result.imageUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ai-home-design-${result.style.toLowerCase()}.jpg`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Image downloaded!");
    } catch {
      // Fallback: open in new tab
      window.open(result.imageUrl, "_blank");
    }
  };

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm text-brand-300 mb-3">
          ✨ Design Complete
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          Your <span className="gradient-text">{result.style}</span> Redesign
        </h2>
        <p className="text-white/50">
          Drag the slider to compare before & after
        </p>
      </div>

      {/* Comparison Slider */}
      <div
        ref={containerRef}
        className="comparison-slider select-none glow-purple-strong"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={(e) => updateSlider(e.touches[0].clientX)}
        onTouchMove={handleTouchMove}
        style={{ cursor: isDragging ? "col-resize" : "col-resize" }}
      >
        {/* After image (full width, behind) */}
        <img
          src={result.imageUrl}
          alt="AI redesigned room"
          className="w-full max-h-[500px] object-cover"
          draggable={false}
        />

        {/* Before image (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={result.originalPreview}
            alt="Original room"
            className="w-full max-h-[500px] object-cover"
            style={{ width: `${10000 / sliderPos}%`, maxWidth: "none" }}
            draggable={false}
          />
        </div>

        {/* Slider handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7 4L3 10L7 16" stroke="#6b21a8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13 4L17 10L13 16" stroke="#6b21a8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-3 left-3 glass rounded-lg px-3 py-1 text-xs font-medium text-white/80 pointer-events-none">
          Before
        </div>
        <div className="absolute top-3 right-3 glass rounded-lg px-3 py-1 text-xs font-medium text-brand-300 pointer-events-none">
          After ✨
        </div>
      </div>

      {/* Side by side thumbnails */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <p className="text-xs text-white/40 font-medium uppercase tracking-wider">Original</p>
          <img
            src={result.originalPreview}
            alt="Original"
            className="w-full h-40 object-cover rounded-xl border border-white/10"
          />
        </div>
        <div className="space-y-2">
          <p className="text-xs text-brand-400 font-medium uppercase tracking-wider">AI Redesign ✨</p>
          <img
            src={result.imageUrl}
            alt="Redesigned"
            className="w-full h-40 object-cover rounded-xl border border-brand-500/40 glow-purple"
          />
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-3 justify-center">
        <button onClick={handleDownload} className="btn-primary flex items-center gap-2">
          ⬇️ Download Design
        </button>
        <button
          onClick={onNewStyle}
          className="glass glass-hover rounded-xl px-6 py-3 font-semibold text-white/80 flex items-center gap-2"
        >
          🎨 Try Another Style
        </button>
        <button
          onClick={onReset}
          className="glass glass-hover rounded-xl px-6 py-3 font-semibold text-white/60 flex items-center gap-2"
        >
          📸 New Photo
        </button>
      </div>
    </div>
  );
}

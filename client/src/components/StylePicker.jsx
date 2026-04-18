export default function StylePicker({ styles, selected, onSelect }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {styles.map((style) => (
        <button
          key={style.id}
          onClick={() => onSelect(style.id)}
          className={`
            relative p-4 rounded-xl border text-left transition-all duration-200 group
            ${
              selected === style.id
                ? "border-brand-500 bg-brand-900/40 shadow-lg shadow-brand-900/30 scale-[1.02]"
                : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
            }
          `}
        >
          {/* Selected indicator */}
          {selected === style.id && (
            <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-brand-500 flex items-center justify-center text-xs">
              ✓
            </div>
          )}

          <div className="text-2xl mb-2">{style.emoji}</div>
          <div className="font-semibold text-sm text-white/90">{style.label}</div>
          <div className="text-xs text-white/40 mt-0.5 leading-relaxed">{style.desc}</div>
        </button>
      ))}
    </div>
  );
}

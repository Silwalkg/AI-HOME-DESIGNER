export default function Header() {
  return (
    <header className="border-b border-white/5 backdrop-blur-sm sticky top-0 z-50 bg-[#0d0b1a]/80">
      <div className="container mx-auto px-4 max-w-6xl h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-lg shadow-lg shadow-brand-900/50">
            🏠
          </div>
          <div>
            <span className="font-display font-bold text-lg gradient-text">
              AI Home Designer
            </span>
          </div>
        </div>

        {/* Badge */}
        <div className="hidden sm:flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm text-white/60">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Powered by Replicate AI
        </div>
      </div>
    </header>
  );
}

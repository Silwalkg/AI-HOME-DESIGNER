export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-6 mt-10">
      <div className="container mx-auto px-4 max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/30">
        <div className="flex items-center gap-2">
          <span>🏠</span>
          <span>AI Home Designer</span>
        </div>
        <p>Powered by Replicate · Interior Design AI Model</p>
        <p>© {new Date().getFullYear()} All rights reserved</p>
      </div>
    </footer>
  );
}

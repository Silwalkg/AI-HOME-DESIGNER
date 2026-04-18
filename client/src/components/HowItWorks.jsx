const STEPS = [
  {
    icon: "📸",
    title: "Upload a Photo",
    desc: "Take a photo of any room — living room, bedroom, kitchen, office. Any angle works.",
  },
  {
    icon: "🎨",
    title: "Pick a Style",
    desc: "Choose from 8 curated design styles, from sleek Modern to cozy Scandinavian.",
  },
  {
    icon: "🤖",
    title: "AI Redesigns It",
    desc: "Our AI analyzes your space and generates a fully decorated version in your chosen style.",
  },
  {
    icon: "✨",
    title: "Compare & Download",
    desc: "Use the before/after slider to compare, then download your new design.",
  },
];

export default function HowItWorks() {
  return (
    <section className="space-y-6">
      <h3 className="font-display text-2xl font-bold text-center text-white/80">
        How It Works
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {STEPS.map((step, i) => (
          <div
            key={i}
            className="glass rounded-xl p-5 space-y-3 hover:bg-white/8 transition-colors"
          >
            <div className="text-3xl">{step.icon}</div>
            <div>
              <p className="font-semibold text-white/90 text-sm">{step.title}</p>
              <p className="text-white/40 text-xs mt-1 leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { useState } from "react";
import Header from "./components/Header.jsx";
import UploadZone from "./components/UploadZone.jsx";
import StylePicker from "./components/StylePicker.jsx";
import ResultView from "./components/ResultView.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Footer from "./components/Footer.jsx";
import toast from "react-hot-toast";

const STYLES = [
  { id: "modern", label: "Modern", emoji: "🏙️", desc: "Clean lines, neutral palette, minimalist" },
  { id: "scandinavian", label: "Scandinavian", emoji: "🌿", desc: "Light wood, cozy textiles, hygge" },
  { id: "industrial", label: "Industrial", emoji: "🔩", desc: "Exposed brick, metal, raw textures" },
  { id: "bohemian", label: "Bohemian", emoji: "🌸", desc: "Eclectic, colorful, layered textiles" },
  { id: "luxury", label: "Luxury", emoji: "👑", desc: "Marble, gold accents, velvet, opulent" },
  { id: "japandi", label: "Japandi", emoji: "🎋", desc: "Zen minimalism, natural materials" },
  { id: "mediterranean", label: "Mediterranean", emoji: "🌊", desc: "Terracotta, whitewash, coastal warmth" },
  { id: "futuristic", label: "Futuristic", emoji: "🚀", desc: "Smart home, LED, ultra-modern" },
];

export default function App() {
  const [uploadedImage, setUploadedImage] = useState(null); // { file, preview }
  const [selectedStyle, setSelectedStyle] = useState("modern");
  const [result, setResult] = useState(null); // { imageUrl, style }
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!uploadedImage) {
      toast.error("Please upload a room photo first");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("image", uploadedImage.file);
      formData.append("style", selectedStyle);

      const res = await fetch("/api/redesign", {
        method: "POST",
        body: formData,
      });

      // Safely parse JSON — server might return empty body on crash
      let data;
      const text = await res.text();
      try {
        data = JSON.parse(text);
      } catch {
        console.error("Server response (not JSON):", text);
        throw new Error("Server error — check that the backend is running on port 3001");
      }

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult({
        imageUrl: data.imageUrl,
        style: data.style,
        originalPreview: uploadedImage.preview,
      });

      toast.success(`${data.style} redesign complete! ✨`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setUploadedImage(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[#0d0b1a]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-900/30 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-pink-900/20 rounded-full blur-3xl" />
      </div>

      <Header />

      <main className="flex-1 container mx-auto px-4 py-10 max-w-6xl">
        {loading ? (
          <LoadingScreen style={STYLES.find((s) => s.id === selectedStyle)} />
        ) : result ? (
          <ResultView result={result} onReset={handleReset} onNewStyle={() => setResult(null)} />
        ) : (
          <div className="space-y-10 animate-fade-in">
            {/* Hero */}
            <div className="text-center space-y-4">
              <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
                Transform Your Space with{" "}
                <span className="gradient-text">AI Design</span>
              </h2>
              <p className="text-white/60 text-lg max-w-xl mx-auto">
                Upload a photo of any room and watch AI reimagine it in your
                chosen style — in seconds.
              </p>
            </div>

            {/* Main card */}
            <div className="glass rounded-2xl p-6 md:p-8 glow-purple space-y-8">
              {/* Step 1 */}
              <div>
                <StepLabel number={1} text="Upload your room photo" />
                <UploadZone
                  uploadedImage={uploadedImage}
                  onUpload={setUploadedImage}
                />
              </div>

              {/* Step 2 */}
              <div>
                <StepLabel number={2} text="Choose a design style" />
                <StylePicker
                  styles={STYLES}
                  selected={selectedStyle}
                  onSelect={setSelectedStyle}
                />
              </div>

              {/* Generate button */}
              <div className="flex justify-center pt-2">
                <button
                  onClick={handleGenerate}
                  disabled={!uploadedImage}
                  className="btn-primary text-lg px-10 py-4 flex items-center gap-3"
                >
                  <span>✨</span>
                  Generate AI Design
                  <span>→</span>
                </button>
              </div>
            </div>

            <HowItWorks />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

function StepLabel({ number, text }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-sm font-bold shrink-0">
        {number}
      </div>
      <span className="font-semibold text-white/90">{text}</span>
    </div>
  );
}

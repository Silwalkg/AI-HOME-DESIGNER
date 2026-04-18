import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

// Multer: store uploaded images in memory (max 10MB)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed"));
    }
    cb(null, true);
  },
});

app.use(cors());
app.use(express.json());

// ─── Style prompts ────────────────────────────────────────────────────────────
const STYLE_PROMPTS = {
  modern: {
    label: "Modern",
    prompt: "Make it a modern interior design room. Clean lines, neutral palette, minimalist furniture, recessed lighting, hardwood floors, contemporary decor.",
  },
  scandinavian: {
    label: "Scandinavian",
    prompt: "Make it a Scandinavian interior design room. Light wood furniture, white walls, cozy textiles, hygge atmosphere, natural light, indoor plants.",
  },
  industrial: {
    label: "Industrial",
    prompt: "Make it an industrial interior design room. Exposed brick walls, metal accents, Edison bulb lighting, reclaimed wood, concrete floors, dark moody palette.",
  },
  bohemian: {
    label: "Bohemian",
    prompt: "Make it a bohemian interior design room. Rich layered textiles, eclectic patterns, warm earthy tones, macrame, rattan furniture, colorful rugs.",
  },
  luxury: {
    label: "Luxury",
    prompt: "Make it a luxury interior design room. Marble surfaces, gold accents, velvet upholstery, crystal chandelier, rich jewel tones, opulent finishes.",
  },
  japandi: {
    label: "Japandi",
    prompt: "Make it a Japandi interior design room. Japanese and Scandinavian fusion, natural materials, muted earthy palette, zen minimalism, bamboo textures.",
  },
  mediterranean: {
    label: "Mediterranean",
    prompt: "Make it a Mediterranean interior design room. Terracotta tiles, whitewashed walls, arched doorways, warm sandy tones with blue accents, rustic wooden beams.",
  },
  futuristic: {
    label: "Futuristic",
    prompt: "Make it a futuristic smart home interior. Sleek white surfaces, LED lighting strips, floating furniture, metallic finishes, ultra-modern sci-fi aesthetic.",
  },
};

// ─── Health check ─────────────────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.HF_TOKEN,
  });
});

// ─── Get available styles ─────────────────────────────────────────────────────
app.get("/api/styles", (req, res) => {
  const styles = Object.entries(STYLE_PROMPTS).map(([key, val]) => ({
    id: key,
    label: val.label,
  }));
  res.json(styles);
});

// ─── Helper: call HF with retries ────────────────────────────────────────────
async function callHuggingFace(imageBuffer, prompt, retries = 3) {
  const HF_TOKEN = process.env.HF_TOKEN;

  // instruct-pix2pix: best free image-to-image model for room redesign
  const MODEL_URL =
    "https://api-inference.huggingface.co/models/timbrooks/instruct-pix2pix";

  for (let attempt = 1; attempt <= retries; attempt++) {
    console.log(`🤖 Attempt ${attempt}/${retries} — calling Hugging Face...`);

    const response = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: imageBuffer.toString("base64"),
        parameters: {
          prompt: prompt,
          negative_prompt: "blurry, ugly, deformed, watermark, text, lowres",
          num_inference_steps: 20,
          image_guidance_scale: 1.5,
          guidance_scale: 7.5,
        },
      }),
    });

    // Model loading — wait and retry
    if (response.status === 503) {
      const json = await response.json().catch(() => ({}));
      const waitTime = (json.estimated_time || 20) * 1000;
      console.log(`⏳ Model loading, waiting ${Math.round(waitTime / 1000)}s...`);
      await new Promise((r) => setTimeout(r, Math.min(waitTime, 30000)));
      continue;
    }

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`HuggingFace API error ${response.status}: ${errText}`);
    }

    // Success — returns raw image bytes
    const imageBytes = await response.buffer();
    return imageBytes;
  }

  throw new Error("Model is still loading after retries. Please try again in 1 minute.");
}

// ─── Main redesign endpoint ───────────────────────────────────────────────────
app.post("/api/redesign", (req, res) => {
  upload.single("image")(req, res, async (uploadErr) => {
    try {
      if (uploadErr) {
        return res.status(400).json({ error: uploadErr.message });
      }

      if (!process.env.HF_TOKEN) {
        return res.status(500).json({
          error: "HF_TOKEN not configured. Add your Hugging Face token to server/.env",
        });
      }

      if (!req.file) {
        return res.status(400).json({ error: "No image uploaded" });
      }

      const style = req.body.style || "modern";
      const styleConfig = STYLE_PROMPTS[style];

      if (!styleConfig) {
        return res.status(400).json({ error: "Invalid style selected" });
      }

      console.log(`📦 Image: ${(req.file.size / 1024).toFixed(1)} KB`);
      console.log(`🎨 Style: ${styleConfig.label}`);
      console.log(`💬 Prompt: ${styleConfig.prompt}`);

      const imageBytes = await callHuggingFace(req.file.buffer, styleConfig.prompt);

      // Convert result bytes to base64 data URI
      const base64Result = `data:image/jpeg;base64,${imageBytes.toString("base64")}`;

      console.log(`✅ Done! Image size: ${(imageBytes.length / 1024).toFixed(1)} KB`);

      return res.json({
        success: true,
        imageUrl: base64Result,
        style: styleConfig.label,
      });

    } catch (err) {
      console.error("❌ Error:", err.message);
      return res.status(500).json({ error: err.message });
    }
  });
});

// ─── Global error handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("Global error:", err.message);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`🏠 AI Home Designer server running on http://localhost:${PORT}`);
  console.log(`🔑 HF Token: ${process.env.HF_TOKEN ? "✅ configured" : "❌ MISSING — add HF_TOKEN to server/.env"}`);
});

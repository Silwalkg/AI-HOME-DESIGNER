# 🏠 AI Home Designer

Transform any room photo into a beautifully decorated space using AI. Upload a photo, pick a style, and watch the magic happen.

## ✨ Features

- **8 Design Styles** — Modern, Scandinavian, Industrial, Bohemian, Luxury, Japandi, Mediterranean, Futuristic
- **Before/After Slider** — Drag to compare original vs AI redesign
- **Download Results** — Save your AI-generated design
- **Fast & Beautiful UI** — Dark glassmorphism design with smooth animations

## 🚀 Quick Start

### 1. Get a Replicate API Token

1. Sign up at [replicate.com](https://replicate.com) (free account available)
2. Go to [replicate.com/account/api-tokens](https://replicate.com/account/api-tokens)
3. Create a new token and copy it

### 2. Configure the API Key

```bash
# Copy the example env file
cp server/.env.example server/.env

# Edit server/.env and paste your token:
# REPLICATE_API_TOKEN=r8_your_token_here
```

### 3. Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..

# Install server dependencies
cd server && npm install && cd ..
```

### 4. Run the App

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
ai-home-designer/
├── client/                 # React frontend (Vite + Tailwind)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── UploadZone.jsx      # Drag & drop image upload
│   │   │   ├── StylePicker.jsx     # 8 design style cards
│   │   │   ├── LoadingScreen.jsx   # Animated loading state
│   │   │   ├── ResultView.jsx      # Before/after comparison slider
│   │   │   ├── HowItWorks.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── server/                 # Node.js + Express backend
│   ├── index.js            # API server with Replicate integration
│   ├── .env.example        # Environment variable template
│   └── package.json
│
└── README.md
```

## 🎨 Design Styles

| Style | Description |
|-------|-------------|
| 🏙️ Modern | Clean lines, neutral palette, minimalist furniture |
| 🌿 Scandinavian | Light wood, cozy textiles, hygge atmosphere |
| 🔩 Industrial | Exposed brick, metal accents, raw textures |
| 🌸 Bohemian | Eclectic, colorful, layered textiles |
| 👑 Luxury | Marble, gold accents, velvet upholstery |
| 🎋 Japandi | Zen minimalism, natural materials, wabi-sabi |
| 🌊 Mediterranean | Terracotta, whitewash, coastal warmth |
| 🚀 Futuristic | Smart home, LED lighting, ultra-modern |

## 🔧 Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, react-dropzone
- **Backend:** Node.js, Express, Multer
- **AI:** [Replicate](https://replicate.com) — `adirik/interior-design` model
- **Fonts:** Inter + Playfair Display (Google Fonts)

## 💡 Tips for Best Results

- Use well-lit photos with the full room visible
- Landscape orientation works best
- Avoid very dark or blurry photos
- The AI preserves the room's basic layout and structure

## 📝 Notes

- Image generation takes ~20–60 seconds (AI processing time)
- Replicate free tier includes some free predictions
- Images are processed server-side; your photos are not stored

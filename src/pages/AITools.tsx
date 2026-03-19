import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Image as ImageIcon, Video, Brain, Loader2, KeyRound } from 'lucide-react';
import Markdown from 'react-markdown';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

// Helper to get standard client
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("API Key is missing");
  return new GoogleGenAI({ apiKey });
};

// Helper to get paid client
const getPaidAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("Paid API Key is missing");
  return new GoogleGenAI({ apiKey });
};

export default function AITools() {
  const [activeTab, setActiveTab] = useState<'search' | 'image' | 'video' | 'think'>('search');
  const [hasPaidKey, setHasPaidKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setHasPaidKey(hasKey);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      // Assume success after dialog closes
      setHasPaidKey(true);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">AI Tools untuk Pemasaran Properti</h1>
        <p className="text-slate-600 max-w-2xl">
          Tingkatkan strategi pemasaran properti Anda dengan rangkaian alat AI canggih. Lakukan riset pasar, buat aset visual, dan susun strategi dengan bantuan kecerdasan buatan.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <nav className="flex flex-col gap-2">
            <TabButton 
              active={activeTab === 'search'} 
              onClick={() => setActiveTab('search')} 
              icon={<Search className="w-5 h-5" />}
              label="Riset Pasar (Search)"
            />
            <TabButton 
              active={activeTab === 'image'} 
              onClick={() => setActiveTab('image')} 
              icon={<ImageIcon className="w-5 h-5" />}
              label="Generator Gambar"
            />
            <TabButton 
              active={activeTab === 'video'} 
              onClick={() => setActiveTab('video')} 
              icon={<Video className="w-5 h-5" />}
              label="Generator Video"
            />
            <TabButton 
              active={activeTab === 'think'} 
              onClick={() => setActiveTab('think')} 
              icon={<Brain className="w-5 h-5" />}
              label="Asisten Strategi (Think)"
            />
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === 'search' && <SearchTool key="search" />}
            {activeTab === 'image' && <ImageTool key="image" hasPaidKey={hasPaidKey} onSelectKey={handleSelectKey} />}
            {activeTab === 'video' && <VideoTool key="video" hasPaidKey={hasPaidKey} onSelectKey={handleSelectKey} />}
            {activeTab === 'think' && <ThinkTool key="think" />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
        active 
          ? 'bg-indigo-50 text-indigo-700' 
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

// --- Tool Components ---

function SearchTool() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult('');
    try {
      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: query,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });
      setResult(response.text || "Tidak ada hasil.");
    } catch (error: any) {
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-full">
      <h2 className="text-xl font-bold mb-4">Riset Pasar Properti dengan Google Search</h2>
      <p className="text-sm text-slate-500 mb-6">Gunakan AI yang terhubung dengan Google Search untuk mencari tren harga properti terbaru, berita infrastruktur, atau analisis pasar.</p>
      
      <div className="flex gap-2 mb-6">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Contoh: Berapa rata-rata harga rumah di Sawangan Depok tahun 2026?"
          className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button 
          onClick={handleSearch}
          disabled={loading || !query.trim()}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          Cari
        </button>
      </div>

      <div className="flex-1 bg-slate-50 rounded-xl border border-slate-200 p-6 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center h-full text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : result ? (
          <div className="markdown-body prose prose-slate max-w-none">
            <Markdown>{result}</Markdown>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400">
            Hasil pencarian akan muncul di sini.
          </div>
        )}
      </div>
    </motion.div>
  );
}

function ImageTool({ hasPaidKey, onSelectKey }: { hasPaidKey: boolean, onSelectKey: () => void }) {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState('1K');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setImageUrl('');
    try {
      const ai = getPaidAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio as any,
            imageSize: size as any
          }
        },
      });
      
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setImageUrl(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error: any) {
      console.error(error);
      alert(`Error: ${error.message}`);
      if (error.message.includes("Requested entity was not found")) {
        onSelectKey();
      }
    } finally {
      setLoading(false);
    }
  };

  if (!hasPaidKey) {
    return <KeyRequiredMessage onSelectKey={onSelectKey} feature="Generator Gambar" />;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-full">
      <h2 className="text-xl font-bold mb-4">Generator Gambar Properti (Nano Banana Pro)</h2>
      <p className="text-sm text-slate-500 mb-6">Buat visualisasi properti, desain interior, atau aset pemasaran berkualitas tinggi dengan AI.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="md:col-span-3">
          <label className="block text-sm font-medium text-slate-700 mb-1">Prompt</label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Contoh: Rumah minimalis modern 2 lantai dengan taman tropis di depan, pencahayaan sore hari yang hangat, resolusi tinggi, fotorealistik."
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none h-24"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Ukuran (Resolusi)</label>
          <select 
            value={size} 
            onChange={(e) => setSize(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
          >
            <option value="1K">1K</option>
            <option value="2K">2K</option>
            <option value="4K">4K</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Rasio Aspek</label>
          <select 
            value={aspectRatio} 
            onChange={(e) => setAspectRatio(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
          >
            <option value="1:1">1:1 (Square)</option>
            <option value="2:3">2:3 (Portrait)</option>
            <option value="3:2">3:2 (Landscape)</option>
            <option value="3:4">3:4 (Portrait)</option>
            <option value="4:3">4:3 (Landscape)</option>
            <option value="9:16">9:16 (Stories/Reels)</option>
            <option value="16:9">16:9 (Widescreen)</option>
            <option value="21:9">21:9 (Cinematic)</option>
          </select>
        </div>

        <div className="flex items-end">
          <button 
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="w-full py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
            Generate Gambar
          </button>
        </div>
      </div>

      <div className="flex-1 bg-slate-50 rounded-xl border border-slate-200 p-4 flex items-center justify-center overflow-hidden min-h-[300px]">
        {loading ? (
          <div className="flex flex-col items-center text-slate-400 gap-3">
            <Loader2 className="w-8 h-8 animate-spin" />
            <span className="text-sm">Membuat gambar... (Bisa memakan waktu beberapa detik)</span>
          </div>
        ) : imageUrl ? (
          <img src={imageUrl} alt="Generated Property" className="max-w-full max-h-full object-contain rounded-lg shadow-md" />
        ) : (
          <div className="text-slate-400 text-sm">
            Gambar yang dihasilkan akan muncul di sini.
          </div>
        )}
      </div>
    </motion.div>
  );
}

function VideoTool({ hasPaidKey, onSelectKey }: { hasPaidKey: boolean, onSelectKey: () => void }) {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setVideoUrl('');
    setStatus('Memulai proses generasi video...');
    
    try {
      const ai = getPaidAiClient();
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: '1080p',
          aspectRatio: aspectRatio as any
        }
      });

      setStatus('Video sedang diproses. Ini bisa memakan waktu beberapa menit...');

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({operation: operation});
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        setStatus('Mengunduh video...');
        const apiKey = process.env.API_KEY!;
        const response = await fetch(downloadLink, {
          method: 'GET',
          headers: {
            'x-goog-api-key': apiKey,
          },
        });
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        setStatus('');
      } else {
        setStatus('Gagal mendapatkan link video.');
      }
    } catch (error: any) {
      console.error(error);
      setStatus(`Error: ${error.message}`);
      if (error.message.includes("Requested entity was not found")) {
        onSelectKey();
      }
    } finally {
      setLoading(false);
    }
  };

  if (!hasPaidKey) {
    return <KeyRequiredMessage onSelectKey={onSelectKey} feature="Generator Video" />;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-full">
      <h2 className="text-xl font-bold mb-4">Generator Video Properti (Veo 3)</h2>
      <p className="text-sm text-slate-500 mb-6">Buat video tur properti atau aset promosi dinamis hanya dari teks.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Prompt Video</label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Contoh: Tur sinematik melintasi ruang tamu mewah dengan jendela besar menghadap pemandangan kota di malam hari."
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none h-24"
          />
        </div>
        
        <div className="flex flex-col justify-between">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Rasio Aspek</label>
            <select 
              value={aspectRatio} 
              onChange={(e) => setAspectRatio(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white mb-4"
            >
              <option value="16:9">16:9 (Landscape / YouTube)</option>
              <option value="9:16">9:16 (Portrait / Reels / TikTok)</option>
            </select>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="w-full py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Video className="w-4 h-4" />}
            Generate Video
          </button>
        </div>
      </div>

      <div className="flex-1 bg-slate-50 rounded-xl border border-slate-200 p-4 flex items-center justify-center overflow-hidden min-h-[300px]">
        {loading ? (
          <div className="flex flex-col items-center text-slate-500 gap-4 text-center max-w-sm">
            <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
            <p className="font-medium">{status}</p>
            <p className="text-xs text-slate-400">Proses ini membutuhkan waktu komputasi yang tinggi dan dapat memakan waktu beberapa menit. Harap bersabar.</p>
          </div>
        ) : videoUrl ? (
          <video src={videoUrl} controls autoPlay loop className="max-w-full max-h-full rounded-lg shadow-md" />
        ) : (
          <div className="text-slate-400 text-sm flex flex-col items-center gap-2">
            {status ? <span className="text-red-500">{status}</span> : "Video yang dihasilkan akan muncul di sini."}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function ThinkTool() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleThink = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult('');
    try {
      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: query,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
          systemInstruction: "Anda adalah pakar strategi pemasaran properti dan real estat senior. Berikan analisis mendalam, strategi komprehensif, dan solusi kreatif untuk masalah pemasaran properti."
        },
      });
      setResult(response.text || "Tidak ada hasil.");
    } catch (error: any) {
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-full">
      <h2 className="text-xl font-bold mb-4">Asisten Strategi Pemasaran (Deep Think)</h2>
      <p className="text-sm text-slate-500 mb-6">Gunakan model penalaran tingkat tinggi untuk memecahkan masalah pemasaran yang kompleks, menyusun kampanye, atau menganalisis audiens target.</p>
      
      <div className="flex flex-col gap-4 mb-6">
        <textarea 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Contoh: Buatkan strategi pemasaran digital komprehensif selama 3 bulan untuk peluncuran cluster perumahan baru di Sawangan yang menargetkan milenial dengan gaji UMR Jakarta. Sertakan alokasi budget dan channel yang tepat."
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none h-32"
        />
        <div className="flex justify-end">
          <button 
            onClick={handleThink}
            disabled={loading || !query.trim()}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
            Mulai Analisis
          </button>
        </div>
      </div>

      <div className="flex-1 bg-slate-50 rounded-xl border border-slate-200 p-6 overflow-y-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            <span className="text-sm font-medium animate-pulse">AI sedang berpikir mendalam... (Ini mungkin memakan waktu lebih lama)</span>
          </div>
        ) : result ? (
          <div className="markdown-body prose prose-slate max-w-none">
            <Markdown>{result}</Markdown>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400">
            Hasil analisis strategis akan muncul di sini.
          </div>
        )}
      </div>
    </motion.div>
  );
}

function KeyRequiredMessage({ onSelectKey, feature }: { onSelectKey: () => void, feature: string }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full text-center max-w-md mx-auto py-12">
      <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-6">
        <KeyRound className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">API Key Diperlukan</h2>
      <p className="text-slate-600 mb-8">
        Fitur <strong>{feature}</strong> menggunakan model AI premium yang memerlukan API Key Google Cloud yang terhubung dengan akun penagihan (billing).
      </p>
      <button 
        onClick={onSelectKey}
        className="px-6 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2"
      >
        <KeyRound className="w-4 h-4" />
        Pilih API Key
      </button>
      <p className="text-xs text-slate-400 mt-4">
        Anda akan diminta untuk memilih project Google Cloud yang memiliki akses ke model Veo/Imagen.
      </p>
    </motion.div>
  );
}

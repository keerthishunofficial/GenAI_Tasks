"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plane, 
  MapPin, 
  Calendar, 
  Sparkles, 
  Coffee, 
  Compass, 
  Briefcase, 
  CheckCircle, 
  ChevronRight, 
  ChevronLeft, 
  Loader2,
  Trash2,
  Plus,
  ImageOff
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { CrewFlow } from "@/components/CrewFlow";

export default function Home() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [currentAgent, setCurrentAgent] = useState("Researcher");
  const [formData, setFormData] = useState({
    topic: "",
    duration: "3 days",
    style: "Budget",
    intensity: "Relaxed"
  });

  const [result, setResult] = useState<any>(null);
  const [newItem, setNewItem] = useState("");
  const [imageError, setImageError] = useState(false);

  const addChecklistItem = () => {
    if (!newItem.trim()) return;
    setResult((prev: any) => ({
      ...prev,
      checklist: [...(prev.checklist || []), { text: newItem.trim(), checked: false }]
    }));
    setNewItem("");
  };

  const removeChecklistItem = (index: number) => {
    setResult((prev: any) => ({
      ...prev,
      checklist: prev.checklist.filter((_: any, i: number) => i !== index)
    }));
  };

  const toggleChecklistItem = (index: number) => {
    setResult((prev: any) => ({
      ...prev,
      checklist: prev.checklist.map((item: any, i: number) => 
        i === index ? { ...item, checked: !item.checked } : item
      )
    }));
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleGenerate = async () => {
    setLoading(true);
    setStep(3); // Show loading state
    setImageError(false);
    
    // Simulating agent states for UI buzz
    const agentSequence = ["Researcher", "Writer", "Editor"];
    let i = 0;
    const interval = setInterval(() => {
      if (i < agentSequence.length) {
        setCurrentAgent(agentSequence[i]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 4000);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Generation failed");
      }

      // Transform string checklist into objects
      const transformedData = {
        ...data,
        checklist: data.checklist?.map((item: string) => ({ text: item, checked: false })) || []
      };

      setResult(transformedData);
      setStep(4);
    } catch (error: any) {
      console.error("Generation failed:", error);
      alert(error.message || "Something went wrong. Check your API keys.");
      setStep(1);
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-12 md:py-24 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <Compass className="w-10 h-10 text-purple-500" />
          <h1 className="text-4xl md:text-5xl font-bold gradient-text pb-2">Travel Architect</h1>
        </motion.div>
        <p className="text-gray-400 max-w-2xl mx-auto italic text-lg opacity-80">
          "Your journey, curated by AI agents."
        </p>
      </div>

      {/* Wizard Container */}
      <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <AnimatePresence mode="wait">
          
          {/* Step 1: Destination */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold flex items-center gap-2">
                  <MapPin className="text-purple-400" /> Where are we going?
                </h2>
                <input 
                  type="text"
                  placeholder="e.g. Kyoto, Japan or Amalfi Coast"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  value={formData.topic}
                  onChange={(e) => setFormData({...formData, topic: e.target.value})}
                />
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold flex items-center gap-2">
                  <Calendar className="text-purple-400" /> How long is the trip?
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {["2 days", "3 days", "5 days", "1 week"].map((d) => (
                    <button
                      key={d}
                      onClick={() => setFormData({...formData, duration: d})}
                      className={`px-4 py-3 rounded-xl border transition-all ${
                        formData.duration === d 
                        ? "bg-purple-500/20 border-purple-500 text-white shadow-lg shadow-purple-500/20" 
                        : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-6">
                <button 
                  onClick={nextStep}
                  disabled={!formData.topic}
                  className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-purple-900/40"
                >
                  Next: The Vibe <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Vibe */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold flex items-center gap-2">
                  <Sparkles className="text-purple-400" /> Travel Style
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {["Budget", "Luxury", "Backpacker", "Family"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setFormData({...formData, style: s})}
                      className={`px-6 py-4 rounded-xl border transition-all text-left flex items-center justify-between ${
                        formData.style === s 
                        ? "bg-purple-500/20 border-purple-500 text-white" 
                        : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30"
                      }`}
                    >
                      <span>{s}</span>
                      {formData.style === s && <CheckCircle className="w-5 h-5 text-purple-400" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold flex items-center gap-2">
                  <Plane className="text-purple-400" /> Trip Intensity
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {["Relaxed", "Jam-packed"].map((i) => (
                    <button
                      key={i}
                      onClick={() => setFormData({...formData, intensity: i})}
                      className={`px-6 py-4 rounded-xl border transition-all text-left flex items-center justify-between ${
                        formData.intensity === i 
                        ? "bg-purple-500/20 border-purple-500 text-white" 
                        : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30"
                      }`}
                    >
                      <span>{i}</span>
                      {formData.intensity === i && <CheckCircle className="w-5 h-5 text-purple-400" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-6">
                <button onClick={prevStep} className="text-gray-400 hover:text-white flex items-center gap-2 px-4">
                  <ChevronLeft className="w-5 h-5" /> Previous
                </button>
                <button 
                  onClick={handleGenerate}
                  className="bg-purple-600 hover:bg-purple-500 text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-3 transition-all shadow-xl shadow-purple-900/40"
                >
                  Generate My Blog <Sparkles className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Generating */}
          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center space-y-8"
            >
              <div className="relative inline-block">
                <div className="w-32 h-32 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Compass className="w-12 h-12 text-purple-400 animate-pulse-slow" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold animate-pulse">Agents are working...</h3>
                <p className="text-purple-400 text-xl font-mono uppercase tracking-widest">{currentAgent} Agent Active</p>
                <p className="text-gray-500 pt-4 max-w-md mx-auto">
                  Researching destinations, writing the perfect narrative, and generating visuals. This takes about 20-30 seconds.
                </p>
              </div>
            </motion.div>
          )}

          {/* Step 4: Results */}
          {step === 4 && result && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-12"
            >
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight gradient-text">{result.title}</h1>
                <div className="h-1 w-24 bg-purple-500 rounded-full opacity-50"></div>
              </div>

              <div className="grid md:grid-cols-3 gap-12">
                {/* Main Blog */}
                <div className="md:col-span-2 space-y-6 text-gray-300 leading-relaxed text-lg prose prose-invert max-w-none">
                  <ReactMarkdown>{result.blog}</ReactMarkdown>
                  
                  {result.tips && (
                    <div className="bg-purple-500/10 border border-purple-500/20 p-8 rounded-2xl mt-12">
                      <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                        <Sparkles className="text-purple-400" /> Pro Travel Tips
                      </h3>
                      <div className="text-gray-300 italic whitespace-pre-line">
                        {result.tips.replace(/Pro-Tips:/i, "")}
                      </div>
                    </div>
                  )}
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                  <div className="glass p-6 rounded-2xl sticky top-8">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-purple-400">
                      <Briefcase className="w-5 h-5" /> Packing Checklist 🎒
                    </h3>

                    {/* Add Item Input */}
                    <div className="flex gap-2 mb-4">
                      <input 
                        type="text" 
                        placeholder="Add item..."
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500/50"
                        value={newItem}
                        onChange={(e) => setNewItem(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addChecklistItem()}
                      />
                      <button 
                        onClick={addChecklistItem}
                        className="p-2 bg-purple-600/20 text-purple-400 border border-purple-500/30 rounded-lg hover:bg-purple-600/40"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      {result.checklist?.map((item: { text: string, checked: boolean }, idx: number) => (
                        <div 
                          key={idx} 
                          className="flex items-center justify-between gap-3 bg-white/5 p-3 rounded-lg border border-white/5 hover:border-purple-500/30 transition-all group cursor-pointer"
                          onClick={() => toggleChecklistItem(idx)}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded border border-purple-500/50 flex-shrink-0 flex items-center justify-center transition-all ${
                              item.checked ? "bg-purple-500 border-purple-500" : "group-hover:bg-purple-500/10"
                            }`}>
                              {item.checked && <CheckCircle className="w-4 h-4 text-white" />}
                            </div>
                            <span className={`text-sm transition-all ${
                              item.checked ? "text-gray-500 line-through" : "text-gray-300"
                            }`}>
                              {item.text}
                            </span>
                          </div>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              removeChecklistItem(idx);
                            }}
                            className="text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      {!result.checklist?.length && (
                        <p className="text-gray-500 text-sm italic">No checklist items.</p>
                      )}
                    </div>

                    <button 
                      onClick={() => setStep(1)}
                      className="w-full mt-8 bg-white/10 hover:bg-white/20 text-white py-4 rounded-xl font-bold transition-all border border-white/10"
                    >
                      Plan Another Trip
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      <CrewFlow />

      <footer className="mt-24 text-center text-gray-600 pb-12">
        <p>© 2026 AI Travel Architect • Powered by Groq & Pollinations.ai</p>
      </footer>
    </main>
  );
}

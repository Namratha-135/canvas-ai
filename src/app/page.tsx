
"use client";

import { useEffect, useState } from "react";
export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("Image");
  const [isGenerating, setIsGenerating] = useState(false);
  const [agentResponse, setAgentResponse] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");
  const [chatHistory, setChatHistory] = useState<string[]>([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
   
  useEffect(() => {
  const savedHistory = localStorage.getItem("canvas-ai-history");

  if (savedHistory) {
    try {
      const parsedHistory = JSON.parse(savedHistory);

      if (Array.isArray(parsedHistory)) {
        setChatHistory(parsedHistory);
      }
    } catch {
      console.error("Could not load chat history.");
    }
  }

  setHistoryLoaded(true);
}, []);

useEffect(() => {
  if (historyLoaded) {
    localStorage.setItem(
      "canvas-ai-history",
      JSON.stringify(chatHistory)
    );
  }
}, [chatHistory, historyLoaded]);


const handleGenerate = async () => {
  if (!prompt.trim() || isGenerating) return;

  if (demoMode) {
    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsGenerating(false);
    setError("");
setChatHistory((prev) => [
  prompt.trim(),
  ...prev.filter((item) => item !== prompt.trim()),
]);    setAgentResponse(
      "Demo mode: Your prompt was received successfully. This is a sample preview, not a live AI-generated image."
    );
    setImageUrl(
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000"
    );
    return;
  }

  setIsGenerating(true);
  setError("");
  setAgentResponse("");
  setImageUrl("");
setChatHistory((prev) => [
  prompt.trim(),
  ...prev.filter((item) => item !== prompt.trim()),
]);
  try {
    const response = await fetch("/api/agent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: prompt.trim(),
        mode,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Generation failed");
    }

    setImageUrl(data.imageUrl);
    setAgentResponse(data.message || "Image generated successfully!");
    console.log("Full Agent response:", data);

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Something went wrong."
    );
  } finally {
    setIsGenerating(false);
  }
};

  return (
<main className="min-h-screen bg-[#09090f] text-white flex flex-col md:flex-row">      {/* Sidebar */}
<aside className="flex w-full md:w-64 max-h-[45vh] md:max-h-none overflow-y-auto border-b md:border-b-0 md:border-r border-white/10 p-5 flex-col">
<h1 className="text-2xl font-bold tracking-tight">
          ✦ Canvas AI
        </h1>

        <button
  onClick={() => {
    setPrompt("");
    setAgentResponse("");
    setImageUrl("");
    setError("");
  }}
  className="mt-10 ..."
>
  + New Chat
</button> 
        
        <p className="mt-10 text-xs text-gray-500 uppercase tracking-widest">
          Workspace
        </p>

        <button className="text-left mt-5 text-gray-300 hover:text-white">
          ✧ Create
        </button>

        <button className="text-left mt-5 text-gray-300 hover:text-white">
          ◷ History
        </button>
        <div className="mt-4 space-y-2">
  {chatHistory.map((chat, index) => (
  <div key={index} className="flex items-center gap-2">
    <button
      onClick={() => setPrompt(chat)}
      className="flex-1 min-w-0 truncate rounded-lg px-3 py-2 text-left text-sm text-gray-400 hover:bg-white/5"
    >
      {chat}
    </button>

    <button
      onClick={() =>
        setChatHistory((prev) =>
          prev.filter((_, i) => i !== index)
        )
      }
      className="rounded-lg px-2 py-2 text-red-400 hover:bg-red-500/10"
      title="Delete this prompt"
    >
      ✕
    </button>
  </div>
))}  
  {chatHistory.length > 0 && (
  <button
    onClick={() => {
      setChatHistory([]);
      localStorage.removeItem("canvas-ai-history");
    }}
    className="mt-3 w-full rounded-lg px-3 py-2 text-left text-sm text-red-400 hover:bg-red-500/10"
  >
    🗑 Clear History
  </button>
)}
</div>

        <div className="mt-auto border-t border-white/10 pt-5 text-sm text-gray-500">
          AI Creative Studio
          <p className="mt-2">Version 1.0</p>
        </div>
      </aside>

      {/* Main workspace */}
<section className="flex-1 min-w-0 w-full flex flex-col items-center px-4 py-6 sm:px-5 sm:py-8 md:px-12">        <div className="w-full max-w-4xl flex justify-between items-center">
          <span className="text-sm text-gray-400">
            Your creative workspace
          </span>
          <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-gray-400">
            ● AI Studio
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center w-full max-w-3xl">
          <div className="text-5xl mb-6">✦</div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center tracking-tight">            Imagine it.
            <span className="block text-purple-400 mt-2">
              Create it with AI.
            </span>
          </h2>

          <p className="text-gray-400 text-center mt-5 max-w-lg leading-7">
            Your creative assistant is ready. Describe your
            imagination and turn your ideas into visuals.
          </p>

          {/* Prompt input */}
<div className="w-full mt-8 sm:mt-12 bg-[#15151f] border border-white/10 rounded-2xl p-3 sm:p-4 shadow-2xl">            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to create..."
              className="w-full bg-transparent resize-none outline-none min-h-28 text-white placeholder-gray-500"
            />
<div className="flex items-center justify-between mb-3">
  <span className="text-sm text-gray-400">
    Demo Mode
  </span>

  <button
    type="button"
    onClick={() => {
      setDemoMode((prev) => !prev);
      setError("");
      setImageUrl("");
      setAgentResponse("");
    }}
    className={`rounded-lg px-4 py-2 text-sm border transition ${
      demoMode
        ? "bg-green-500/20 text-green-300 border-green-500/30"
        : "bg-white/5 text-gray-400 border-white/10"
    }`}
  >
    {demoMode ? "ON ✓" : "OFF"}
  </button>
</div>
            
<div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
  <div className="flex gap-2">
    {["Image", "Video"].map((item) => (
      <button
        key={item}
        type="button"
        disabled={item === "Video"}
        onClick={() => {
          if (item === "Image") setMode("Image");
        }}
        className={`rounded-lg px-4 py-2 text-sm transition ${
          item === "Video"
            ? "text-gray-600 cursor-not-allowed"
            : mode === item
            ? "bg-purple-500/20 text-purple-300 border border-purple-400/30"
            : "text-gray-400 hover:bg-white/5"
        }`}
      >
        {item === "Image" ? "▧ " : "▶ "}
        {item === "Video" ? "Video (Coming Soon)" : item}
      </button>
    ))}
  </div>

  <button
    disabled={!prompt.trim() || isGenerating}
    onClick={handleGenerate}
    className="w-full sm:w-auto bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl px-6 py-3 font-semibold text-sm transition"  >
    {isGenerating ? "Generating..." : "Generate ✦"}
  </button>
</div>
</div>

          {isGenerating && (
  <div className="mt-6 flex items-center gap-3 rounded-xl border border-purple-500/20 bg-purple-500/10 p-4">
    <div className="flex gap-1">
      <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400"></span>
      <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400 [animation-delay:150ms]"></span>
      <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400 [animation-delay:300ms]"></span>
    </div>

    <p className="text-sm text-purple-300">
      Canvas AI is thinking and creating...
    </p>
  </div>
)}

        {agentResponse && (
          <div className="mt-6 rounded-xl border border-purple-400/30 p-4">
            <h3 className="font-semibold mb-2">AI Agent Response</h3>
            <p className="text-gray-300">{agentResponse}</p>
          </div>
        )}

        {imageUrl && (
        <div className="mt-6 w-full max-w-2xl">
        <h3 className="font-semibold mb-3">
          {demoMode ? "Demo Image Preview" : "Your Generated Image"}
        </h3>
        {demoMode && (
          <p className="mb-3 text-sm text-gray-400">
            This is a sample image displayed in Demo Mode.
          </p>
)}
          <img
            src={imageUrl}
            alt="AI generated artwork"
            className="w-full rounded-xl border border-white/10"
          />
          <button
  onClick={async () => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const downloadUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "canvas-ai-image.jpg";
      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(downloadUrl);
    } catch {
      setError("Unable to download this image. Please try again.");
    }
  }}
  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-medium text-white hover:bg-purple-700 transition"
>
  ↓ Download Image
</button>
<button
  onClick={() => {
    setImageUrl("");
    handleGenerate();
  }}
  className="mt-3 ml-3 rounded-xl border border-purple-500 px-5 py-3 text-sm font-medium text-purple-300 hover:bg-purple-500/10 transition"
>
  ↻ Regenerate Image
</button>
        </div>
)}

        {error && (
          <p className="mt-4 text-red-400">{error}</p>
        )}

          {/* Example prompts */}
          <div className="mt-8 w-full">
            <p className="text-xs text-gray-500 mb-4 uppercase tracking-widest">
              Need inspiration?
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">              {[
                "A futuristic city at sunset",
                "A cinematic mountain landscape",
                "A cute robot in a garden",
              ].map((example) => (
                <button
                  key={example}
                  onClick={() => setPrompt(example)}
                  className="text-left text-sm text-gray-400 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4 transition"
                >
                  ✧ {example}
                </button>
              ))}
            </div>
          </div>
        </div>

        <footer className="text-xs text-gray-600 text-center mt-8">
          Canvas AI · Your imagination, powered by AI
        </footer>
      </section>
    </main>
  );
}

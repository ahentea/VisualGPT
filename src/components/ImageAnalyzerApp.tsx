"use client";

import { useState, useCallback } from "react";

import ImageAnalyzerHeader from "../components/ImageAnalyzerHeader";
import UploadBox from "../components/UploadBox";
import ImagePreview from "../components/ImagePreview";
import ResultBox from "../components/ResultBox";

export function ImageAnalyzerApp() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Prevent re-creation on each render
  const handleUpload = useCallback((base64: string) => {
    setImage(base64);
    setResult(null);
  }, []);

  const handleAnalyze = async () => {

    if (!image) return;

    try {
      setLoading(true);

      const res = await fetch("/api/analizeimage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image }),
      });

      if (!res.ok) throw new Error();

      const data = await res.json();

      setResult(data.result ?? "No response");

    } catch {
      alert("Failed to analyze image");

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-zinc-100 to-zinc-200
                     dark:from-zinc-900 dark:to-black
                     flex items-center justify-center p-4">

      <div className="w-full max-w-lg bg-white dark:bg-zinc-900
                      rounded-2xl shadow-xl p-6 space-y-6">

        {/* Header */}
        <ImageAnalyzerHeader />

        {/* Preview */}
        <ImagePreview image={image} />

        {/* Upload */}
        <UploadBox onUpload={handleUpload} />

        {/* Button */}
        <button
          onClick={handleAnalyze}
          disabled={!image || loading}
          className="w-full bg-blue-600 hover:bg-blue-700
                     disabled:bg-gray-400
                     text-white font-semibold py-2
                     rounded-lg transition"
        >
          {loading ? "Analyzing..." : "Analyze Image"}
        </button>

        {/* Result */}
        <ResultBox result={result} />

      </div>

    </main>
  );
}



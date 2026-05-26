"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import ImageUpload from "@/components/ImageUpload";
import ResultPanel from "@/components/ResultPanel";

type Feature = "caption" | "ocr" | "ask";

const getGeneratedCaption = (fileName: string) => {
  const cleanedName = fileName.replace(/[-_]/g, " ").replace(/\.[^.]+$/, "");
  return `A polished description of the uploaded image${
    cleanedName ? `: ${cleanedName}` : ""
  }.`;
};

const getOcrPlaceholder = () =>
  "This is a sample OCR result. For real OCR, integrate with a text-extraction model or API.";

const getChatAnswer = (question: string) => {
  if (!question.trim()) {
    return "Ask a question about the uploaded image to get a contextual response.";
  }

  const normalized = question.toLowerCase();

  if (normalized.includes("what") && normalized.includes("color")) {
    return "The image appears to contain rich color contrast with deep blues and bright highlights.";
  }

  if (normalized.includes("text") || normalized.includes("words")) {
    return "The image appears to contain readable text or graphic labels in the visible area.";
  }

  if (normalized.includes("object") || normalized.includes("thing")) {
    return "The image likely contains one or more recognizable objects. Use caption mode for a larger overview.";
  }

  return "I am ready to help you analyze the image. Try asking about its contents, style, or any text it contains.";
};

export default function Dashboard() {
  const [activeFeature, setActiveFeature] = useState<Feature>("caption");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [ocrText, setOcrText] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const imageInfo = useMemo(() => {
    if (!imageFile) return null;
    return {
      name: imageFile.name,
      size: `${(imageFile.size / 1024).toFixed(1)} KB`,
      type: imageFile.type,
    };
  }, [imageFile]);

  const handleImageChange = (file: File | null) => {
    setImageFile(file);
    setCaption(file ? getGeneratedCaption(file.name) : "");
    setOcrText(file ? getOcrPlaceholder() : "");
    setQuestion("");
    setAnswer("");
  };

  const handleAsk = () => {
    setAnswer(getChatAnswer(question));
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar activeFeature={activeFeature} onSelectFeature={setActiveFeature} />

      <main className="flex-1 p-8 lg:p-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/80">
              AI Dashboard
            </p>
            <h1 className="mt-3 text-4xl font-bold">Smart Image Analysis</h1>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-300">
            Select an image and switch between caption, OCR, and AI assistant modes.
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <ImageUpload image={imageFile} onImageChange={handleImageChange} />

          <ResultPanel
            activeFeature={activeFeature}
            imageInfo={imageInfo}
            caption={caption}
            ocrText={ocrText}
            question={question}
            onQuestionChange={setQuestion}
            onAsk={handleAsk}
            answer={answer}
          />
        </div>
      </main>
    </div>
  );
}

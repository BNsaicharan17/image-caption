"use client";

type Feature = "caption" | "ocr" | "ask";

type ResultPanelProps = {
  activeFeature: Feature;
  imageInfo: { name: string; size: string; type: string } | null;
  caption: string;
  ocrText: string;
  question: string;
  onQuestionChange: (value: string) => void;
  onAsk: () => void;
  answer: string;
};

export default function ResultPanel({
  activeFeature,
  imageInfo,
  caption,
  ocrText,
  question,
  onQuestionChange,
  onAsk,
  answer,
}: ResultPanelProps) {
  const featureTitle =
    activeFeature === "caption"
      ? "Image Caption"
      : activeFeature === "ocr"
      ? "OCR Output"
      : "AI Assistant";

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/80">
            Results
          </p>
          <h2 className="text-2xl font-semibold">{featureTitle}</h2>
        </div>
      </div>

      {imageInfo ? (
        <div className="mb-6 grid gap-3 rounded-3xl bg-slate-950/80 p-5 text-sm text-slate-300">
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-400">File name</span>
            <span>{imageInfo.name}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-400">Size</span>
            <span>{imageInfo.size}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-400">Type</span>
            <span>{imageInfo.type}</span>
          </div>
        </div>
      ) : (
        <div className="mb-6 rounded-3xl border border-dashed border-white/10 bg-slate-950/70 p-6 text-center text-slate-400">
          Upload an image to see captions, OCR output, and AI prompts.
        </div>
      )}

      {activeFeature === "caption" && (
        <div className="space-y-4">
          <div className="rounded-3xl bg-slate-950/80 p-6 text-slate-100">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/80">Generated caption</p>
            <p className="mt-4 text-lg leading-8">{caption || "No image selected yet."}</p>
          </div>
        </div>
      )}

      {activeFeature === "ocr" && (
        <div className="space-y-4">
          <div className="rounded-3xl bg-slate-950/80 p-6 text-slate-100">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/80">OCR text</p>
            <p className="mt-4 whitespace-pre-wrap text-slate-200">{ocrText || "No OCR output available yet."}</p>
          </div>
        </div>
      )}

      {activeFeature === "ask" && (
        <div className="space-y-4">
          <textarea
            value={question}
            onChange={(event) => onQuestionChange(event.target.value)}
            rows={5}
            placeholder="Ask about the image, for example: What is in the photo?"
            className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-4 text-slate-100 outline-none transition focus:border-cyan-400"
          />

          <button
            type="button"
            onClick={onAsk}
            className="inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Ask AI
          </button>

          <div className="rounded-3xl bg-slate-950/80 p-6 text-slate-200">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/80">Answer</p>
            <p className="mt-4 leading-7">{answer || "Enter a question and click Ask AI."}</p>
          </div>
        </div>
      )}
    </section>
  );
}

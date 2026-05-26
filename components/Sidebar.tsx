import {
  Image,
  ScanText,
  Bot,
} from "lucide-react";

type Feature = "caption" | "ocr" | "ask";

type SidebarProps = {
  activeFeature: Feature;
  onSelectFeature: (feature: Feature) => void;
};

export default function Sidebar({ activeFeature, onSelectFeature }: SidebarProps) {
  const items: { feature: Feature; label: string; icon: typeof Image }[] = [
    { feature: "caption", label: "Caption", icon: Image },
    { feature: "ocr", label: "OCR", icon: ScanText },
    { feature: "ask", label: "Ask AI", icon: Bot },
  ];

  return (
    <aside className="w-72 bg-white/5 backdrop-blur-xl border-r border-white/10 p-6">
      <div className="mb-10">
        <h2 className="text-2xl font-bold">VisionGPT</h2>
        <p className="mt-2 text-sm text-slate-400">
          Fast image upload, captioning, OCR and AI prompt assistant.
        </p>
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeFeature === item.feature;

          return (
            <button
              key={item.feature}
              type="button"
              onClick={() => onSelectFeature(item.feature)}
              className={`w-full rounded-2xl px-4 py-3 text-left transition ${
                active
                  ? "bg-cyan-500 text-white"
                  : "bg-white/5 text-slate-200 hover:bg-white/10"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5" />
                {item.label}
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

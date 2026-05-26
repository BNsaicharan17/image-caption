import {
  Image,
  ScanText,
  Bot,
  Search,
} from "lucide-react";

const features = [
  {
    title: "Image Captioning",
    icon: Image,
  },
  {
    title: "OCR Extraction",
    icon: ScanText,
  },
  {
    title: "AI Chat",
    icon: Bot,
  },
  {
    title: "Object Detection",
    icon: Search,
  },
];

export default function FeatureCards() {
  return (
    <section className="grid md:grid-cols-4 gap-6 px-10 pb-20">
      {features.map((feature) => {
        const Icon = feature.icon;

        return (
          <div
            key={feature.title}
            className="bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-3xl hover:scale-105 transition"
          >
            <Icon className="mb-4 text-cyan-400" />
            <h3 className="text-lg font-semibold">{feature.title}</h3>
          </div>
        );
      })}
    </section>
  );
}
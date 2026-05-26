"use client";

import { useEffect, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";

type ImageUploadProps = {
  image: File | null;
  onImageChange: (image: File | null) => void;
};

export default function ImageUpload({ image, onImageChange }: ImageUploadProps) {
  const [preview, setPreview] = useState<string>("");

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(image);
    setPreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [image]);

  const handleFile = (files: FileList | null) => {
    const selected = files?.[0] ?? null;

    if (!selected) {
      onImageChange(null);
      return;
    }

    if (!selected.type.startsWith("image/")) {
      onImageChange(null);
      return;
    }

    onImageChange(selected);
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/10">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/80">
            Upload
          </p>
          <h2 className="text-2xl font-semibold">Choose an image</h2>
        </div>
        {image ? (
          <button
            type="button"
            onClick={() => onImageChange(null)}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
          >
            <Trash2 className="h-4 w-4" />
            Remove
          </button>
        ) : null}
      </div>

      <label className="group flex h-[340px] cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-slate-950/60 px-5 text-center transition hover:border-cyan-400">
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(event) => handleFile(event.target.files)}
        />

        {preview ? (
          <img
            src={preview}
            alt="Preview"
            className="h-full w-full rounded-3xl object-contain"
          />
        ) : (
          <div className="space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-300">
              <ImagePlus className="h-8 w-8" />
            </div>
            <div>
              <p className="text-lg font-semibold">Upload your image</p>
              <p className="text-sm text-slate-400">
                Supports PNG, JPEG, and WEBP. Click or drag a file into the box.
              </p>
            </div>
          </div>
        )}
      </label>

      {image ? (
        <div className="mt-6 rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
          <p className="font-medium">Selected file</p>
          <p className="mt-2 text-slate-300">{image.name}</p>
          <p className="text-slate-500">{(image.size / 1024).toFixed(1)} KB</p>
        </div>
      ) : null}
    </section>
  );
}

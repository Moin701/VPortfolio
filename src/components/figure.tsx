"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ImagePlus, RefreshCw, Trash2, CheckCircle2 } from "lucide-react";
import type { ReportFigureMeta } from "@/types/project";
import {
  deleteStoredFigure,
  getStoredFigure,
  readFileAsDataUrl,
  saveStoredFigure,
  type StoredFigureAsset,
} from "@/lib/figure-storage";

interface FigureProps {
  figure: ReportFigureMeta;
  hasStaticFile?: boolean;
  priority?: boolean;
  compact?: boolean;
}

export function Figure({
  figure,
  hasStaticFile = false,
  priority = false,
  compact = false,
}: FigureProps) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [storedAsset, setStoredAsset] = useState<StoredFigureAsset | null>(null);
  const [isCheckingStorage, setIsCheckingStorage] = useState(!hasStaticFile);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (hasStaticFile) {
      return;
    }

    let cancelled = false;
    getStoredFigure(figure.filename)
      .then((asset) => {
        if (!cancelled) {
          setStoredAsset(asset);
        }
      })
      .catch(() => {
        // Ignore IndexedDB unavailability; slot stays ready for upload.
      })
      .finally(() => {
        if (!cancelled) {
          setIsCheckingStorage(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [figure.filename, hasStaticFile]);

  async function handleFileSelection(file: File | undefined) {
    if (!file) return;
    setErrorMessage(null);

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select an image file (PNG, JPG, WebP, or SVG).");
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      setErrorMessage("Image file exceeds 25 MB limit.");
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      const asset: StoredFigureAsset = {
        filename: figure.filename,
        dataUrl,
        fileNameOriginal: file.name,
        mimeType: file.type,
        updatedAt: Date.now(),
      };
      await saveStoredFigure(asset);
      setStoredAsset(asset);
    } catch {
      setErrorMessage("Could not save image in browser storage.");
    }
  }

  async function handleClear() {
    setErrorMessage(null);
    try {
      await deleteStoredFigure(figure.filename);
    } catch {
      // Ignore storage deletion failure.
    }
    setStoredAsset(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <figure className="flex flex-col rounded-[8px] border border-[#3d3a39] bg-[#101010] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full border border-[#3d3a39] bg-[#1a1a1a] px-3 py-0.5 font-mono text-[12px] font-medium text-[#f2f2f2]">
          {figure.figureNumber}
        </span>
        <span className="font-mono text-[12px] text-[#8b949e]">
          PDF p. {figure.pdfPage}
        </span>
      </div>

      {hasStaticFile ? (
        <div className="overflow-hidden rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a]">
          <Image
            src={figure.src}
            alt={figure.alt}
            width={1200}
            height={800}
            priority={priority}
            className="h-auto w-full object-contain"
          />
        </div>
      ) : storedAsset ? (
        <div className="space-y-3">
          <div className="overflow-hidden rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={storedAsset.dataUrl}
              alt={figure.alt}
              className="h-auto w-full object-contain"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a] px-3 py-2 text-[12px]">
            <span className="inline-flex items-center gap-1.5 text-[#bdbdbd]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#00d992]" aria-hidden="true" />
              <span>Saved in browser ({storedAsset.fileNameOriginal})</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-[4px] border border-[#3d3a39] bg-[#101010] px-2.5 py-1 font-medium text-[#f2f2f2] transition-colors hover:border-[#2fd6a1]"
              >
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                Replace
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1 rounded-[4px] border border-[#3d3a39] bg-[#101010] px-2.5 py-1 font-medium text-[#bdbdbd] transition-colors hover:text-[#ffffff]"
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            const droppedFile = event.dataTransfer.files?.[0];
            void handleFileSelection(droppedFile);
          }}
          className={`flex flex-col items-center justify-center rounded-[6px] border border-dashed text-center transition-colors ${
            compact ? "min-h-[210px] p-5" : "min-h-[260px] p-6"
          } ${
            isDragging
              ? "border-[#00d992] bg-[#1a1a1a]"
              : "border-[#3d3a39] bg-[#1a1a1a]"
          }`}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#3d3a39] bg-[#101010] text-[#00d992]">
            <ImagePlus className="h-5 w-5" aria-hidden="true" />
          </div>

          <p className="mt-3 text-[15px] font-semibold leading-[22px] text-[#ffffff]">
            {figure.title}
          </p>
          <p className="mt-1 max-w-md text-[13px] leading-[20px] text-[#bdbdbd]">
            {isCheckingStorage
              ? "Checking saved figure slot..."
              : `Reserved figure slot for ${figure.figureNumber} (PDF page ${figure.pdfPage}). Drop an image here or upload once to save persistently.`}
          </p>

          <code className="mt-3 rounded-[4px] border border-[#3d3a39] bg-[#101010] px-2.5 py-1 font-mono text-[12px] text-[#f5f6f7]">
            public/images/report/{figure.filename}
          </code>

          <div className="mt-4">
            <label
              htmlFor={inputId}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[6px] border border-[#3d3a39] bg-[#101010] px-4 py-2 text-[14px] font-semibold leading-[20px] text-[#f2f2f2] transition-colors hover:border-[#00d992] hover:text-[#ffffff]"
            >
              <ImagePlus className="h-4 w-4 text-[#00d992]" aria-hidden="true" />
              Upload figure image
            </label>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        id={inputId}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(event) => {
          const selected = event.target.files?.[0];
          void handleFileSelection(selected);
        }}
      />

      {errorMessage && (
        <p role="alert" className="mt-2 text-[12px] text-[#f2f2f2]">
          {errorMessage}
        </p>
      )}

      <figcaption className="mt-3 text-[13px] leading-[20px] text-[#bdbdbd]">
        {figure.caption}
      </figcaption>
    </figure>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ImagePlus, RefreshCw, X } from "lucide-react";
import type { ReportFigureMeta } from "@/types/project";
import {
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
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  useEffect(() => {
    if (!isModalOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen]);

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

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  const hasImage = hasStaticFile || Boolean(storedAsset);

  return (
    <>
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
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-label={`Open ${figure.figureNumber} in large view`}
            className="block w-full cursor-zoom-in overflow-hidden rounded-[6px] border border-[#3d3a39] bg-[#ffffff] p-2 text-left transition-colors hover:border-[#2fd6a1]"
          >
            <Image
              src={figure.src}
              alt={figure.alt}
              width={1200}
              height={800}
              priority={priority}
              className="h-auto w-full object-contain"
            />
          </button>
        ) : storedAsset ? (
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-label={`Open ${figure.figureNumber} in large view`}
            className="block w-full cursor-zoom-in overflow-hidden rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a] text-left transition-colors hover:border-[#2fd6a1]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={storedAsset.dataUrl}
              alt={figure.alt}
              className="h-auto w-full object-contain"
            />
          </button>
        ) : (
          <button
            type="button"
            onClick={openFilePicker}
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
            className={`flex w-full cursor-pointer flex-col items-center justify-center rounded-[6px] border border-dashed text-center transition-colors ${
              compact ? "min-h-[210px] p-5" : "min-h-[260px] p-6"
            } ${
              isDragging
                ? "border-[#00d992] bg-[#1a1a1a]"
                : "border-[#3d3a39] bg-[#1a1a1a] hover:border-[#00d992]"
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
                : `Click anywhere in this box or drop an image for ${figure.figureNumber} (PDF page ${figure.pdfPage}).`}
            </p>

            <code className="mt-3 rounded-[4px] border border-[#3d3a39] bg-[#101010] px-2.5 py-1 font-mono text-[12px] text-[#f5f6f7]">
              public/images/report/{figure.filename}
            </code>
          </button>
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
            event.target.value = "";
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

      {isModalOpen && hasImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${figure.figureNumber} enlarged view`}
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[8px] border border-[#3d3a39] bg-[#101010] shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#3d3a39] bg-[#1a1a1a] px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-mono text-[13px] font-semibold text-[#ffffff]">
                  {figure.figureNumber} — {figure.title}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {!hasStaticFile && (
                  <button
                    type="button"
                    onClick={openFilePicker}
                    className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#3d3a39] bg-[#101010] px-2.5 py-1.5 text-[12px] font-semibold text-[#f2f2f2] transition-colors hover:border-[#00d992] hover:text-[#ffffff]"
                  >
                    <RefreshCw className="h-3.5 w-3.5 text-[#00d992]" aria-hidden="true" />
                    Replace
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close enlarged view"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#3d3a39] bg-[#101010] text-[#bdbdbd] transition-colors hover:text-[#ffffff]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#101010] p-4">
              <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[6px] bg-[#ffffff] p-3">
                {hasStaticFile ? (
                  <Image
                    src={figure.src}
                    alt={figure.alt}
                    width={1600}
                    height={1100}
                    className="mx-auto h-auto max-h-[72vh] w-auto max-w-full object-contain"
                  />
                ) : storedAsset ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={storedAsset.dataUrl}
                    alt={figure.alt}
                    className="mx-auto h-auto max-h-[72vh] w-auto max-w-full object-contain"
                  />
                ) : null}
              </div>
            </div>

            <div className="border-t border-[#3d3a39] bg-[#1a1a1a] px-4 py-2.5 text-[12px] leading-[18px] text-[#bdbdbd]">
              {figure.caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

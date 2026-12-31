"use client";

import { useState } from "react";
import type { EditorialMediaAsset } from "@/lib/studio-media";
import { cn } from "@/lib/utils";

type EditorialMediaProps = {
  asset: EditorialMediaAsset;
  className?: string;
  mediaClassName?: string;
  video?: boolean;
  priority?: boolean;
  overlay?: boolean;
  alt?: string;
};

/**
 * Media surface with a local, dependency-free raster fallback. Remote stock
 * media fades in only after it has loaded, so a blocked CDN never creates a
 * broken frame. The fallback remains a deliberate warm-film composition.
 */
export function EditorialMedia({
  asset,
  className,
  mediaClassName,
  video = false,
  priority = false,
  overlay = true,
  alt,
}: EditorialMediaProps) {
  const [imageReady, setImageReady] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  return (
    <div
      className={cn(
        "editorial-media relative isolate overflow-hidden bg-[#D7CFC0]",
        className,
      )}
    >
      {/* Local fallback is always present and has no network dependency. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset.fallback}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover"
      />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset.image}
        alt={alt ?? asset.title}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onLoad={() => setImageReady(true)}
        onError={() => setImageReady(false)}
        className={cn(
          "absolute inset-0 size-full object-cover opacity-0 transition-[opacity,transform] duration-1000 ease-out",
          imageReady && "opacity-100",
          mediaClassName,
        )}
        style={{ objectPosition: asset.position ?? "center" }}
      />

      {video && asset.video ? (
        <video
          aria-hidden="true"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={asset.fallback}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
          className={cn(
            "absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-1000 motion-reduce:hidden",
            videoReady && "opacity-100",
            mediaClassName,
          )}
          style={{ objectPosition: asset.position ?? "center" }}
        >
          <source src={asset.video} type="video/mp4" />
        </video>
      ) : null}

      {overlay ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,17,0.02),rgba(15,16,17,0.24))] mix-blend-multiply"
        />
      ) : null}
    </div>
  );
}

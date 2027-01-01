"use client";

import { useEffect, useRef, useState } from "react";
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
 * Media surface for locally stored editorial photography and looping video.
 * The photograph renders immediately (no load-gated opacity, so a cached
 * image that finishes before hydration is never left invisible). When a
 * video is requested it sits above the photo, which doubles as its first
 * frame, and fades in once it can play.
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const playsVideo = video && Boolean(asset.video);

  useEffect(() => {
    const element = videoRef.current;
    if (!playsVideo || !element) return;
    // `canplay` may fire before React attaches handlers during hydration.
    if (element.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) setVideoReady(true);
    if (element.paused) element.play().catch(() => undefined);
  }, [playsVideo]);

  return (
    <div
      className={cn(
        "editorial-media relative isolate overflow-hidden bg-[#D7CFC0]",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset.image}
        alt={alt ?? asset.title}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={cn(
          "absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out",
          mediaClassName,
        )}
        style={{ objectPosition: asset.position ?? "center" }}
      />

      {playsVideo ? (
        <video
          ref={videoRef}
          aria-hidden="true"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={asset.image}
          onCanPlay={() => setVideoReady(true)}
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

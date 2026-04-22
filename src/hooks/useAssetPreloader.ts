import { useEffect, useRef, useState, useCallback } from "react";

// Frame sequence definitions — same as ImmersionStory
const sequences = [
  { folder: "frame1", count: 40 },
  { folder: "frame2", count: 40 },
  { folder: "frame3", count: 40 },
];

const TOTAL_FRAMES = sequences.reduce((sum, s) => sum + s.count, 0); // 584

// Build flat frame list
const allFrameSrcs: string[] = [];
sequences.forEach((seq) => {
  for (let i = 1; i <= seq.count; i++) {
    const n = String(i).padStart(3, "0");
    allFrameSrcs.push(`/frames/${seq.folder}/ezgif-frame-${n}.jpg`);
  }
});

export interface PreloadResult {
  /** 0–100, combines video + frames progress */
  progress: number;
  /** True once everything is loaded */
  ready: boolean;
  /** The preloaded HTMLImageElement array for frames (pass to ImmersionStory) */
  frameImages: HTMLImageElement[];
  /** Ref to attach to the hero <video> element for preloading */
  videoRef: React.RefObject<HTMLVideoElement>;
}

/**
 * Centralized asset preloader.
 * Loads the hero video and all ImmersionStory frames in parallel
 * and reports a single combined progress percentage.
 */
export function useAssetPreloader(): PreloadResult {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [frameImages, setFrameImages] = useState<HTMLImageElement[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null!);

  // Track sub-progress: video = 10% weight, frames = 90% weight
  const videoReadyRef = useRef(false);
  const framesLoadedRef = useRef(0);
  const framesProgressRef = useRef(0);

  const updateProgress = useCallback(() => {
    const videoPct = videoReadyRef.current ? 100 : 0;
    const framePct = framesProgressRef.current;
    // Video is ~10% of perceived load, frames are ~90%
    const combined = Math.round(videoPct * 0.1 + framePct * 0.9);
    setProgress(combined);

    if (videoReadyRef.current && framesLoadedRef.current === allFrameSrcs.length) {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    // 1) Preload hero video
    const video = videoRef.current;
    if (video) {
      video.preload = "auto";
      // We consider it ready once we have enough data buffered
      const onCanPlay = () => {
        if (!videoReadyRef.current) {
          videoReadyRef.current = true;
          updateProgress();
        }
      };
      video.addEventListener("canplaythrough", onCanPlay);
      // Also handle if video is already loaded
      if (video.readyState >= 4) {
        videoReadyRef.current = true;
        updateProgress();
      }
      // Trigger load
      video.load();
    } else {
      // No video ref yet — mark as ready
      videoReadyRef.current = true;
      updateProgress();
    }

    // 2) Preload all frame images
    const images: HTMLImageElement[] = new Array(allFrameSrcs.length);
    let loaded = 0;

    // Load in batches to avoid hammering the browser
    const BATCH_SIZE = 30;
    let batchStart = 0;

    const loadBatch = () => {
      const end = Math.min(batchStart + BATCH_SIZE, allFrameSrcs.length);
      for (let i = batchStart; i < end; i++) {
        const img = new Image();
        img.src = allFrameSrcs[i];
        img.onload = img.onerror = () => {
          images[i] = img;
          loaded++;
          framesLoadedRef.current = loaded;
          framesProgressRef.current = Math.round((loaded / allFrameSrcs.length) * 100);
          updateProgress();

          // When batch is done, start next batch
          if (loaded === end && end < allFrameSrcs.length) {
            batchStart = end;
            // Use requestAnimationFrame to yield and prevent UI jank
            requestAnimationFrame(loadBatch);
          }

          if (loaded === allFrameSrcs.length) {
            setFrameImages(images);
          }
        };
      }
    };

    loadBatch();

    return () => {
      if (video) {
        video.removeEventListener("canplaythrough", () => {});
      }
    };
  }, [updateProgress]);

  return { progress, ready, frameImages, videoRef };
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Captions, CaptionsOff, Volume2, VolumeX } from "lucide-react";

const controlClass =
  "inline-flex items-center gap-2 rounded-md border border-white/15 bg-navy/80 px-3 py-2 text-xs font-semibold text-white backdrop-blur transition-colors hover:border-white/30";

export default function Video() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLTrackElement>(null);
  const [muted, setMuted] = useState(true);
  const [captions, setCaptions] = useState(false);

  useEffect(() => {
    const ours = trackRef.current?.track;
    // Safari also exposes the subtitle track embedded in the MP4; keep only ours.
    for (const t of Array.from(videoRef.current?.textTracks ?? [])) {
      t.mode = t === ours && captions ? "showing" : "hidden";
    }
  }, [captions]);

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !muted;
    // Unmuting mid-loop would start partway through the narration.
    if (muted) {
      video.currentTime = 0;
      video.play();
    }
    setMuted(!muted);
  }

  return (
    <section id="overview" className="border-t border-white/10 bg-navy text-white">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <div className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-primary-bright">
          <span>▶</span>
          <span className="h-px w-6 bg-primary-bright/40" />
          <span className="text-navy-foreground/60">
            See Armory Intel in under a minute
          </span>
        </div>
        <div className="relative">
          <video
            ref={videoRef}
            src="/armory-intel.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Armory Intel product overview video"
            className="aspect-video w-full rounded-lg border border-white/10 bg-black shadow-2xl"
          >
            <track
              ref={trackRef}
              kind="captions"
              src="/armory-intel.vtt"
              srcLang="en"
              label="English"
            />
          </video>
          <div className="absolute top-3 right-3 flex gap-2 sm:top-4 sm:right-4">
            <button
              type="button"
              onClick={() => setCaptions(!captions)}
              aria-pressed={captions}
              className={controlClass}
            >
              {captions ? (
                <Captions className="h-4 w-4" />
              ) : (
                <CaptionsOff className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">
                {captions ? "Subtitles on" : "Subtitles off"}
              </span>
              <span className="sr-only sm:hidden">Toggle subtitles</span>
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={!muted}
              className={controlClass}
            >
              {muted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">
                {muted ? "Tap for sound" : "Mute"}
              </span>
              <span className="sr-only sm:hidden">Toggle sound</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

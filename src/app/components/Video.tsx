"use client";

import { useEffect, useRef, useState } from "react";
import {
  Captions,
  CaptionsOff,
  Maximize,
  Minimize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";

const HIDE_DELAY_MS = 2500;

const iconButton =
  "inline-flex h-9 w-9 items-center justify-center rounded-md text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-primary-bright";

function formatTime(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function Video() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLTrackElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [captions, setCaptions] = useState(false);
  const [cue, setCue] = useState("");
  const [fullscreen, setFullscreen] = useState(false);
  const [active, setActive] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Cues are rendered by us (not the browser) so they sit above the control
  // bar instead of underneath it. Safari also exposes the subtitle track
  // embedded in the MP4, so every track stays hidden and we read only ours.
  useEffect(() => {
    const video = videoRef.current;
    const ours = trackRef.current?.track;
    if (!video || !ours) return;
    for (const t of Array.from(video.textTracks)) t.mode = "hidden";
    const onCueChange = () => {
      const current = ours.activeCues?.[0] as VTTCue | undefined;
      setCue(current?.text ?? "");
    };
    ours.addEventListener("cuechange", onCueChange);
    return () => ours.removeEventListener("cuechange", onCueChange);
  }, []);

  useEffect(() => {
    const onChange = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  function wake() {
    setActive(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setActive(false), HIDE_DELAY_MS);
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !muted;
    // Unmuting mid-loop would start partway through the narration.
    if (muted) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
    setMuted(!muted);
  }

  function toggleFullscreen() {
    const container = containerRef.current;
    const video = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (!container || !video) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (container.requestFullscreen) {
      container.requestFullscreen().catch(() => {});
    } else {
      // iPhone Safari only supports fullscreen on the video element itself.
      video.webkitEnterFullscreen?.();
    }
  }

  function seek(e: React.ChangeEvent<HTMLInputElement>) {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Number(e.target.value);
    setTime(video.currentTime);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.target instanceof HTMLInputElement) return;
    const actions: Record<string, () => void> = {
      " ": togglePlay,
      k: togglePlay,
      m: toggleMute,
      c: () => setCaptions(!captions),
      f: toggleFullscreen,
    };
    const action = actions[e.key.toLowerCase()];
    if (action) {
      e.preventDefault();
      action();
      wake();
    }
  }

  const showControls = active || !playing;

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

        <div
          ref={containerRef}
          onPointerMove={(e) => e.pointerType === "mouse" && wake()}
          onPointerLeave={() => setActive(false)}
          onKeyDown={onKeyDown}
          onFocus={wake}
          className={`group relative overflow-hidden bg-black ${
            fullscreen
              ? "flex items-center"
              : "rounded-lg border border-white/10 shadow-2xl"
          } ${showControls ? "" : "cursor-none"}`}
        >
          <video
            ref={videoRef}
            src="/armory-intel.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Armory Intel product overview video"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onPointerUp={(e) => {
              // Mouse click toggles playback; a tap only reveals the controls.
              if (e.pointerType === "mouse") togglePlay();
              wake();
            }}
            className={`block w-full ${fullscreen ? "h-full object-contain" : "aspect-video"}`}
          >
            <track
              ref={trackRef}
              kind="captions"
              src="/armory-intel.vtt"
              srcLang="en"
              label="English"
            />
          </video>

          {captions && cue ? (
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-x-0 flex justify-center px-6 transition-[bottom] duration-200 ${
                showControls ? "bottom-16 sm:bottom-20" : "bottom-4 sm:bottom-6"
              }`}
            >
              <span className="rounded bg-black/75 px-3 py-1 text-center text-sm leading-snug text-white sm:text-lg">
                {cue}
              </span>
            </div>
          ) : null}

          <div
            className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 pt-10 pb-2 transition-opacity duration-200 sm:px-4 ${
              showControls
                ? "opacity-100"
                : "pointer-events-none opacity-0 group-has-[:focus-visible]:pointer-events-auto group-has-[:focus-visible]:opacity-100"
            }`}
          >
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={time}
              onChange={seek}
              aria-label="Seek"
              className="block h-1 w-full cursor-pointer accent-primary-bright"
            />
            <div className="mt-1.5 flex items-center gap-1">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause (k)" : "Play (k)"}
                className={iconButton}
              >
                {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute (m)" : "Mute (m)"}
                className={iconButton}
              >
                {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </button>
              <span className="ml-1 font-mono text-xs text-white/80 tabular-nums">
                {formatTime(time)} / {formatTime(duration)}
              </span>
              <div className="ml-auto flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setCaptions(!captions)}
                  aria-label="Subtitles (c)"
                  aria-pressed={captions}
                  className={iconButton}
                >
                  {captions ? (
                    <Captions className="h-5 w-5" />
                  ) : (
                    <CaptionsOff className="h-5 w-5 opacity-70" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={fullscreen ? "Exit full screen (f)" : "Full screen (f)"}
                  className={iconButton}
                >
                  {fullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

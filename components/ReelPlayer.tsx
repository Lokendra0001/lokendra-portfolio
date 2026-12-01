"use client";

import { useEffect, useRef, useState } from "react";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const I = {
  play: "M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z",
  pause: "M6 4h4v16H6zM14 4h4v16h-4z",
  sound: "M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z",
  muted: "M3 9v6h4l5 5V4L7 9H3zm18.3-.3-1.4-1.4L17 10.2l-2.9-2.9-1.4 1.4 2.9 2.9-2.9 2.9 1.4 1.4 2.9-2.9 2.9 2.9 1.4-1.4-2.9-2.9z",
  full: "M4 4h6v2H6v4H4V4zm10 0h6v6h-2V6h-4V4zM4 14h2v4h4v2H4v-6zm14 0h2v6h-6v-2h4v-4z",
  close: "M5.3 3.9 3.9 5.3 10.6 12l-6.7 6.7 1.4 1.4 6.7-6.7 6.7 6.7 1.4-1.4-6.7-6.7 6.7-6.7-1.4-1.4-6.7 6.7z",
  back: "M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z",
};
const Ic = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

/* Full-screen showreel player with its own controls. */
export default function ReelPlayer({ src, poster, onClose }: { src: string; poster: string; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [idle, setIdle] = useState(false);
  const [now, setNow] = useState(0);
  const [total, setTotal] = useState(0);

  const toggle = () => { const v = video.current!; if (v.paused) v.play(); else v.pause(); };
  const seek = (t: number) => { const v = video.current!; v.currentTime = Math.max(0, Math.min(v.duration || 0, t)); };
  const full = () => { if (document.fullscreenElement) document.exitFullscreen(); else box.current!.requestFullscreen?.(); };
  const close = () => { if (document.fullscreenElement) document.exitFullscreen(); onClose(); };

  // progress is written straight to a CSS variable every frame, so the bar moves smoothly
  useEffect(() => {
    let id = 0;
    const tick = () => {
      const v = video.current;
      if (v && v.duration) {
        box.current!.style.setProperty("--p", String(v.currentTime / v.duration));
        if (v.buffered.length) box.current!.style.setProperty("--b", String(v.buffered.end(v.buffered.length - 1) / v.duration));
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  // controls fade away after a moment without input while the video plays
  useEffect(() => {
    let t = 0;
    const wake = () => { setIdle(false); clearTimeout(t); t = window.setTimeout(() => setIdle(true), 2600); };
    const onKey = (e: KeyboardEvent) => {
      wake();
      const v = video.current!;
      if (e.key === "Escape") close();
      else if (e.key === " " || e.key === "k") { e.preventDefault(); toggle(); }
      else if (e.key === "ArrowRight") seek(v.currentTime + 5);
      else if (e.key === "ArrowLeft") seek(v.currentTime - 5);
      else if (e.key === "m") v.muted = !v.muted;
      else if (e.key === "f") full();
    };
    wake();
    addEventListener("pointermove", wake);
    addEventListener("pointerdown", wake);
    addEventListener("keydown", onKey);
    return () => { clearTimeout(t); removeEventListener("pointermove", wake); removeEventListener("pointerdown", wake); removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrub = (e: React.PointerEvent) => {
    const r = bar.current!.getBoundingClientRect();
    seek(((e.clientX - r.left) / r.width) * (video.current!.duration || 0));
  };

  return (
    <div ref={box} className={"cine" + (playing ? " is-playing" : "") + (idle && playing ? " is-idle" : "")} role="dialog" aria-modal="true" aria-label="Showreel" data-lenis-prevent>
      <div className="cine__glow" style={{ backgroundImage: `url(${poster})` }} aria-hidden="true" />
      <video
        ref={video} src={src} poster={poster} autoPlay playsInline onClick={toggle}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setTotal(e.currentTarget.duration)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />

      <button className="cine__big" onClick={toggle} aria-label={playing ? "Pause" : "Play"} tabIndex={-1}><Ic d={I.play} /></button>

      <div className="cine__top">
        <p><b>Lokendra</b><span>Showreel</span></p>
        <button className="cine__close" onClick={close} autoFocus aria-label="Close showreel"><span>Close</span><Ic d={I.close} /></button>
      </div>

      <div className="cine__bottom">
        <div
          ref={bar} className="cine__bar" role="slider" aria-label="Seek" aria-valuemin={0} aria-valuemax={Math.round(total)} aria-valuenow={Math.round(now)}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); scrub(e); }}
          onPointerMove={(e) => e.buttons === 1 && scrub(e)}
        >
          <i className="cine__buf" /><i className="cine__fill" /><i className="cine__knob" />
        </div>
        <div className="cine__row">
          <button className="cine__play" onClick={toggle} aria-label={playing ? "Pause" : "Play"}><Ic d={playing ? I.pause : I.play} /></button>
          <button onClick={() => seek(0)} aria-label="Restart"><Ic d={I.back} /></button>
          <span className="cine__time">{fmt(now)} <i>/ {fmt(total)}</i></span>
          <span className="cine__hint">Space to pause · Esc to close</span>
          <button onClick={() => { video.current!.muted = !video.current!.muted; }} aria-label={muted ? "Unmute" : "Mute"}><Ic d={muted ? I.muted : I.sound} /></button>
          <button onClick={full} aria-label="Toggle fullscreen"><Ic d={I.full} /></button>
        </div>
      </div>
    </div>
  );
}

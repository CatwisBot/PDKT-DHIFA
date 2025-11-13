"use client";
import { useEffect, useRef } from "react";
import { Howl } from "howler";

type BackgroundMusicProps = {
  calmSrc?: string;
  emotionalSrc?: string;
  volume?: number; // 0..1
};

/**
 * BackgroundMusic
 * - Autoplays on first user interaction (scroll/click/touch)
 * - Listens to window events to control mood and fade:
 *   - dispatchEvent(new CustomEvent('music:play')) to ensure playback
 *   - dispatchEvent(new CustomEvent('music:calm')) to switch to calm
 *   - dispatchEvent(new CustomEvent('music:emotional')) to switch to emotional
 *   - dispatchEvent(new CustomEvent('music:fadeout', { detail: { duration: 3000 } })) to fade to silence
 */
export default function BackgroundMusic({
  calmSrc = "/music/lofi.mp3",
  emotionalSrc = "/music/lofi_emotional.mp3",
  volume = 0.3,
}: BackgroundMusicProps) {
  const calmRef = useRef<Howl | null>(null);
  const emoRef = useRef<Howl | null>(null);
  const startedRef = useRef(false);
  const currentRef = useRef<"calm" | "emotional" | null>(null);

  useEffect(() => {
    // Lazy instantiate on first need
    const ensureHowls = () => {
      if (!calmRef.current) {
        calmRef.current = new Howl({
          src: [calmSrc],
          loop: true,
          html5: true,
          volume,
          preload: true,
          format: ["mp3"],
          onloaderror: (id, err) => console.warn("[Music] calm load error", err),
          onplayerror: (id, err) => {
            console.warn("[Music] calm play error", err);
            const h = calmRef.current;
            if (h) h.once("unlock", () => h.play());
          },
        });
      }
      if (!emoRef.current) {
        emoRef.current = new Howl({
          src: [emotionalSrc],
          loop: true,
          html5: true,
          volume: Math.max(volume - 0.05, 0),
          preload: true,
          format: ["mp3"],
          onloaderror: (id, err) => console.warn("[Music] emo load error", err),
          onplayerror: (id, err) => {
            console.warn("[Music] emo play error", err);
            const h = emoRef.current;
            if (h) h.once("unlock", () => h.play());
          },
        });
      }
    };

    const playCalm = () => {
      ensureHowls();
      if (!calmRef.current) return;
      if (currentRef.current === "calm") return;
      const calm = calmRef.current;
      const emo = emoRef.current;
      // Crossfade
      if (emo && emo.playing()) emo.fade(emo.volume(), 0, 1500);
      if (!calm.playing()) calm.play();
      calm.fade(0, volume, 1200);
      currentRef.current = "calm";
      startedRef.current = true;
    };

    const playEmo = () => {
      ensureHowls();
      if (!emoRef.current) return;
      const calm = calmRef.current;
      const emo = emoRef.current;
      if (currentRef.current === "emotional") return;
      if (calm && calm.playing()) calm.fade(calm.volume(), 0, 1500);
      if (!emo.playing()) emo.play();
      emo.fade(0, Math.max(volume, 0.35), 1500);
      currentRef.current = "emotional";
      startedRef.current = true;
    };

    const fadeOut = (duration = 2000) => {
      if (calmRef.current && calmRef.current.playing()) calmRef.current.fade(calmRef.current.volume(), 0, duration);
      if (emoRef.current && emoRef.current.playing()) emoRef.current.fade(emoRef.current.volume(), 0, duration);
      currentRef.current = null;
    };

    const handleFirstInteract = () => {
      if (!startedRef.current) playCalm();
    };

    const onPlay = () => handleFirstInteract();
    const onCalm = () => playCalm();
    const onEmo = () => playEmo();
    const onFade = (e: Event) => {
      const ce = e as CustomEvent<{ duration?: number }>;
      fadeOut(ce.detail?.duration ?? 2000);
    };

  // Try to catch various gestures early
  window.addEventListener("scroll", handleFirstInteract, { once: true, passive: true });
  window.addEventListener("click", handleFirstInteract, { once: true });
  window.addEventListener("touchstart", handleFirstInteract, { once: true });
  document.addEventListener("click", handleFirstInteract, { once: true });
  document.addEventListener("touchstart", handleFirstInteract, { once: true });
    window.addEventListener("music:play", onPlay as EventListener);
    window.addEventListener("music:calm", onCalm as EventListener);
    window.addEventListener("music:emotional", onEmo as EventListener);
    window.addEventListener("music:fadeout", onFade as EventListener);

    return () => {
      window.removeEventListener("music:play", onPlay as EventListener);
      window.removeEventListener("music:calm", onCalm as EventListener);
      window.removeEventListener("music:emotional", onEmo as EventListener);
      window.removeEventListener("music:fadeout", onFade as EventListener);
      document.removeEventListener("click", handleFirstInteract);
      document.removeEventListener("touchstart", handleFirstInteract);
    };
  }, [calmSrc, emotionalSrc, volume]);

  return null;
}

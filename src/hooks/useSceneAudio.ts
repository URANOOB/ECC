"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const preferenceKey = "illui-scene-audio";

export function useSceneAudio() {
  const context = useRef<AudioContext | null>(null);
  const ambience = useRef<OscillatorNode | null>(null);
  const gain = useRef<GainNode | null>(null);
  const mutedRef = useRef(true);
  const [muted, setMuted] = useState(true);

  const ensureContext = useCallback(() => {
    if (!context.current) context.current = new AudioContext();
    return context.current;
  }, []);

  const stopAmbience = useCallback(() => {
    ambience.current?.stop();
    ambience.current = null;
    gain.current = null;
  }, []);

  const startAmbience = useCallback(async () => {
    const audio = ensureContext();
    await audio.resume();
    if (ambience.current) return;
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 174;
    volume.gain.value = 0.012;
    oscillator.connect(volume).connect(audio.destination);
    oscillator.start();
    ambience.current = oscillator;
    gain.current = volume;
  }, [ensureContext]);

  useEffect(() => {
    const stored = window.localStorage.getItem(preferenceKey);
    setMuted(stored !== "on");
    const visibility = () => {
      if (document.hidden) context.current?.suspend();
      else if (!mutedRef.current) void context.current?.resume();
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      stopAmbience();
      void context.current?.close();
    };
  }, [stopAmbience]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    if (muted) stopAmbience();
    else void startAmbience();
  }, [muted, startAmbience, stopAmbience]);

  const toggle = useCallback(() => {
    setMuted((current) => {
      const next = !current;
      window.localStorage.setItem(preferenceKey, next ? "off" : "on");
      return next;
    });
  }, []);

  const playChime = useCallback(
    async (frequency = 440) => {
      if (muted) return;
      const audio = ensureContext();
      await audio.resume();
      const oscillator = audio.createOscillator();
      const volume = audio.createGain();
      oscillator.frequency.setValueAtTime(frequency, audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.78, audio.currentTime + 0.18);
      volume.gain.setValueAtTime(0.035, audio.currentTime);
      volume.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.22);
      oscillator.connect(volume).connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.23);
    },
    [ensureContext, muted]
  );

  return { muted, toggle, playChime };
}

"use client";

import { gsap } from "gsap";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { characters, type Character } from "@/data/characters";
import { sceneLayers } from "@/data/scene-manifest";
import { usePointerPosition, type PointerPosition } from "@/hooks/usePointerPosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSceneAudio } from "@/hooks/useSceneAudio";
import { AmbientLight } from "./AmbientLight";
import { AudioController } from "./AudioController";
import { CharacterCard } from "./CharacterCard";
import { CharacterHotspot } from "./CharacterHotspot";
import { LampHotspot } from "./LampHotspot";
import { LampLight } from "./LampLight";
import { SceneInstructions } from "./SceneInstructions";
import { SceneSvg } from "./SceneSvg";

type SceneCameraApi = {
  focusCharacter: (characterId: string) => void;
  resetCamera: () => void;
};

const cameraParallax = {
  horizontal: 22,
  rotationX: 0.45,
  rotationY: 0.7
} as const;

export function InteractiveScene() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef(new Map<string, SVGGElement>());
  const api = useRef<SceneCameraApi | null>(null);
  const reducedMotion = useReducedMotion();
  const { muted, toggle, playChime } = useSceneAudio();
  const [sceneReady, setSceneReady] = useState(false);
  const [coarsePointer, setCoarsePointer] = useState(false);
  const [activeCharacter, setActiveCharacter] = useState<Character | null>(null);
  const [focusedCharacterId, setFocusedCharacterId] = useState<string | null>(null);
  const [instructionsVisible, setInstructionsVisible] = useState(true);
  const [lampOn, setLampOn] = useState(false);

  const selectedCharacter = useMemo(
    () => characters.find((character) => character.id === focusedCharacterId) ?? null,
    [focusedCharacterId]
  );
  const visibleCard = selectedCharacter ?? activeCharacter;

  const resetCamera = useCallback(() => {
    setFocusedCharacterId(null);
    setActiveCharacter(null);
    if (cameraRef.current)
      gsap.to(cameraRef.current, { x: 0, y: 0, scale: 1, duration: 0.55, ease: "power2.out" });
  }, []);

  const focusCharacter = useCallback((characterId: string) => {
    setFocusedCharacterId(characterId);
  }, []);

  useEffect(() => {
    api.current = { focusCharacter, resetCamera };
  }, [focusCharacter, resetCamera]);

  useEffect(() => {
    const media = window.matchMedia("(pointer: coarse)");
    const update = () => setCoarsePointer(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const onSceneReady = useCallback((layers: Map<string, SVGGElement>) => {
    layerRefs.current = layers;
    setSceneReady(true);
  }, []);

  const handleEnter = useCallback((character: Character) => {
    setInstructionsVisible(false);
    setActiveCharacter(character);
  }, []);

  const handleLeave = useCallback(
    (character: Character) => {
      if (focusedCharacterId !== character.id) setActiveCharacter(null);
    },
    [focusedCharacterId]
  );

  const handleSelect = useCallback(
    (character: Character) => {
      setInstructionsVisible(false);
      focusCharacter(character.id);
      setActiveCharacter(character);
      void playChime(character.layerId.startsWith("cat-") ? 510 : 360);
    },
    [focusCharacter, playChime]
  );

  const toggleLamp = useCallback(() => {
    setInstructionsVisible(false);
    setLampOn((current) => !current);
    void playChime(620);
  }, [playChime]);

  const handlePointerMove = useCallback((pointer: PointerPosition) => {
    setInstructionsVisible(false);
    const amplitude = 22;
    sceneLayers.forEach((layer) => {
      const node = layerRefs.current.get(layer.id);
      if (!node) return;
      gsap.to(node, {
        x: pointer.x * layer.depth * amplitude,
        y: pointer.y * layer.depth * amplitude * 0.58,
        duration: 0.72,
        ease: "power3.out",
        overwrite: "auto"
      });
      if (layer.id === "character-reader") {
        const readerForeground = layerRefs.current.get("character-reader-foreground");
        if (readerForeground)
          gsap.to(readerForeground, {
            x: pointer.x * layer.depth * amplitude,
            y: pointer.y * layer.depth * amplitude * 0.58,
            duration: 0.72,
            ease: "power3.out",
            overwrite: "auto"
          });
      }
    });
    if (cameraRef.current) {
      gsap.to(cameraRef.current, {
        x: pointer.x * cameraParallax.horizontal,
        rotationY: pointer.x * cameraParallax.rotationY,
        rotationX: pointer.y * -cameraParallax.rotationX,
        duration: 0.9,
        ease: "power3.out",
        overwrite: "auto"
      });
    }
    if (lightRef.current) {
      lightRef.current.style.setProperty("--light-x", `${50 + pointer.x * 20}%`);
      lightRef.current.style.setProperty("--light-y", `${48 + pointer.y * 18}%`);
    }
  }, []);

  const handlePointerLeave = useCallback(() => {
    sceneLayers.forEach((layer) => {
      const node = layerRefs.current.get(layer.id);
      if (node)
        gsap.to(node, { x: 0, y: 0, duration: 1.15, ease: "power2.out", overwrite: "auto" });
    });
    const readerForeground = layerRefs.current.get("character-reader-foreground");
    if (readerForeground)
      gsap.to(readerForeground, {
        x: 0,
        y: 0,
        duration: 1.15,
        ease: "power2.out",
        overwrite: "auto"
      });
    if (cameraRef.current)
      gsap.to(cameraRef.current, {
        x: 0,
        rotationX: 0,
        rotationY: 0,
        duration: 1.15,
        ease: "power2.out"
      });
  }, []);

  usePointerPosition(
    viewportRef,
    handlePointerMove,
    handlePointerLeave,
    reducedMotion || coarsePointer || !sceneReady
  );

  useEffect(() => {
    if (!sceneReady) return;
    const context = gsap.context(() => {
      if (!reducedMotion) {
        ["cat-left", "cat-center", "cat-right", "character-reader"].forEach((id, index) => {
          const node = layerRefs.current.get(id);
          if (!node) return;
          gsap.to(node, {
            opacity: 0.985,
            duration: 2.7 + index * 0.48,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.19
          });
        });
        ["sideboard-plant", "cabinet-plant", "fern-left", "right-plant"].forEach((id, index) => {
          const node = layerRefs.current.get(id);
          if (!node) return;
          gsap.to(node, {
            rotation: index % 2 ? -0.35 : 0.35,
            transformOrigin: "50% 100%",
            duration: 4.4 + index * 0.7,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        });
      }
      sceneLayers.forEach((layer) => {
        const node = layerRefs.current.get(layer.id);
        if (node)
          gsap.fromTo(
            node,
            { opacity: 0 },
            { opacity: 1, duration: 0.42 + layer.depth * 0.36, delay: layer.depth * 0.12 }
          );
      });
    }, viewportRef);
    return () => context.revert();
  }, [reducedMotion, sceneReady]);

  useEffect(() => {
    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") resetCamera();
    };
    window.addEventListener("keydown", closeWithEscape);
    return () => window.removeEventListener("keydown", closeWithEscape);
  }, [resetCamera]);

  return (
    <main className="sceneViewport" ref={viewportRef}>
      <div className="sceneCamera" ref={cameraRef}>
        <div className="hotspotLayer">
          {characters.map((character) => (
            <CharacterHotspot
              character={character}
              key={character.id}
              onEnter={handleEnter}
              onLeave={handleLeave}
              onSelect={handleSelect}
              selected={focusedCharacterId === character.id}
            />
          ))}
          <LampHotspot on={lampOn} onToggle={toggleLamp} />
        </div>
        <SceneSvg onReady={onSceneReady} />
        <LampLight on={lampOn} />
        <AmbientLight lightRef={lightRef} />
        {visibleCard ? (
          <CharacterCard
            character={visibleCard}
            onClose={resetCamera}
            pinned={Boolean(selectedCharacter)}
          />
        ) : null}
      </div>
      <AudioController muted={muted} onToggle={toggle} />
      <SceneInstructions touch={coarsePointer} visible={instructionsVisible} />
    </main>
  );
}

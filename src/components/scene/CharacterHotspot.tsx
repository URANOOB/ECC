"use client";

import type { Character } from "@/data/characters";
import { sceneRectToPercent } from "@/lib/sceneCoordinates";

type CharacterHotspotProps = {
  character: Character;
  selected: boolean;
  onEnter: (character: Character) => void;
  onLeave: (character: Character) => void;
  onSelect: (character: Character) => void;
};

export function CharacterHotspot({
  character,
  selected,
  onEnter,
  onLeave,
  onSelect
}: CharacterHotspotProps) {
  return (
    <button
      aria-pressed={selected}
      aria-label={`Explorar: ${character.name}`}
      className="characterHotspot"
      data-layer-id={character.layerId}
      onBlur={() => onLeave(character)}
      onClick={() => onSelect(character)}
      onFocus={() => onEnter(character)}
      onMouseEnter={() => onEnter(character)}
      onMouseLeave={() => onLeave(character)}
      style={sceneRectToPercent(character.bounds)}
      type="button"
    >
      <span className="srOnly">{character.name}</span>
    </button>
  );
}

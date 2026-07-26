"use client";

import type { Character } from "@/data/characters";
import { scenePointToPercent } from "@/lib/sceneCoordinates";

type CharacterCardProps = {
  character: Character;
  pinned: boolean;
  onClose: () => void;
};

export function CharacterCard({ character, pinned, onClose }: CharacterCardProps) {
  const point = scenePointToPercent(
    character.bounds.x + character.bounds.width / 2,
    character.bounds.y + character.bounds.height / 2
  );
  return (
    <aside
      aria-label={`Información: ${character.name}`}
      className={`characterCard placement-${character.cardPlacement}`}
      role={pinned ? "dialog" : "status"}
      style={
        {
          "--anchor-x": `${point.x}%`,
          "--anchor-y": `${point.y}%`,
          "--accent": character.accent
        } as React.CSSProperties
      }
    >
      <p className="cardRole">{character.role}</p>
      <h2>{character.name}</h2>
      <p>{character.fullDescription ?? character.shortDescription}</p>
      {pinned ? (
        <button
          aria-label={`Cerrar ficha de ${character.name}`}
          className="cardClose"
          onClick={onClose}
          type="button"
        >
          Cerrar <span aria-hidden="true">×</span>
        </button>
      ) : null}
    </aside>
  );
}

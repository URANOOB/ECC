"use client";

export function AudioController({ muted, onToggle }: { muted: boolean; onToggle: () => void }) {
  return (
    <button aria-pressed={!muted} className="audioControl" onClick={onToggle} type="button">
      <span aria-hidden="true">{muted ? "◌" : "◉"}</span>
      {muted ? "Activar ambiente" : "Silenciar ambiente"}
    </button>
  );
}

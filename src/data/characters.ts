export type Character = {
  id: string;
  name: string;
  years?: string;
  role: string;
  shortDescription: string;
  fullDescription?: string;
  layerId: string;
  cardPlacement: "left" | "right" | "top" | "bottom";
  audioSrc?: string;
  accent?: string;
  bounds: { x: number; y: number; width: number; height: number };
};

export const characters: readonly Character[] = [
  {
    id: "reader",
    name: "La lectora",
    role: "Guardiana de la tarde",
    shortDescription: "Lee en silencio mientras la habitación mira por la ventana.",
    fullDescription:
      "Su rincón es el pulso tranquilo de la escena: lámpara, manta, libro y un gato atento.",
    layerId: "character-reader",
    cardPlacement: "left",
    accent: "#d58a47",
    bounds: { x: 2947, y: 561, width: 803, height: 803 }
  },
  {
    id: "table-cat",
    name: "Gato de la mesa",
    role: "Vigía del libro rojo",
    shortDescription: "No parece moverse, pero siempre sabe quién ha entrado.",
    layerId: "cat-center",
    cardPlacement: "top",
    accent: "#d8b66d",
    bounds: { x: 1549, y: 852, width: 231, height: 543 }
  },
  {
    id: "left-cat",
    name: "Gato de sombra",
    role: "Dueño del rincón bajo",
    shortDescription: "Descansa junto al tapete y escucha los pasos de la casa.",
    layerId: "cat-left",
    cardPlacement: "right",
    accent: "#ba5e49",
    bounds: { x: 360, y: 1178, width: 500, height: 375 }
  },
  {
    id: "chair-cat",
    name: "Gato de ventana",
    role: "Centinela alto",
    shortDescription: "Desde el respaldo, vigila la luz que entra y se va.",
    layerId: "cat-right",
    cardPlacement: "left",
    accent: "#8fae83",
    bounds: { x: 3397, y: 317, width: 247, height: 530 }
  }
] as const;

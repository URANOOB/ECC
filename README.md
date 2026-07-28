# La habitación de los gatos

Experiencia editorial interactiva construida con Next.js, TypeScript, GSAP y un SVG optimizado por capas. La escena combina parallax con puntero, hotspots de personajes, luz ambiental y audio opcional.

![Vista de escritorio de La habitación de los gatos](visual-tests/desktop.png)

**Referencia responsive:** [vista móvil](visual-tests/mobile.png)

## Experiencia

- Parallax de capas que responde al puntero y respeta la preferencia de movimiento reducido.
- Hotspots accesibles para explorar personajes, con tarjetas informativas y enfoque de escena.
- Lámpara interactiva, luz ambiental y ambiente sonoro opcional, inicialmente silenciado.
- Composición responsive para escritorio y dispositivos táctiles.
- Pipeline para transformar una ilustración SVG en capas, máscaras, assets WebP y un manifest de escena.

## Requisitos

- Node.js 20 o posterior
- pnpm
- Un SVG fuente de la escena

## Inicio rápido

```bash
pnpm install
pnpm scene:prepare
pnpm dev
```

Abre `http://localhost:3000`. Por defecto, `scene:prepare` busca `../Diseño sin título.svg`. Para indicar otro archivo:

```powershell
$env:SCENE_SOURCE = "C:\ruta\escena.svg"; pnpm scene:prepare
```

> La escena incluida es una demostración. Para crear tu propia experiencia, reemplaza el SVG fuente, ejecuta `pnpm scene:prepare` y actualiza personajes, hotspots y textos según tu ilustración.

## Comandos

| Comando              | Uso                                                                    |
| -------------------- | ---------------------------------------------------------------------- |
| `pnpm dev`           | Inicia desarrollo local.                                               |
| `pnpm build`         | Genera producción.                                                     |
| `pnpm lint`          | Ejecuta ESLint.                                                        |
| `pnpm typecheck`     | Ejecuta TypeScript estricto.                                           |
| `pnpm format:check`  | Comprueba formato con Prettier.                                        |
| `pnpm scene:prepare` | Extrae capas, genera recursos WebP y actualiza SVG externo y manifest. |
| `pnpm scene:report`  | Escribe `SCENE-REPORT.json` con pesos y decisiones.                    |
| `pnpm cat:process`   | Genera secuencia transparente del gato desde frames fuente.            |
| `pnpm cat:blink`     | Genera capas de parpadeo del gato.                                     |

## Arquitectura

```text
src/app/                 página y estilos globales
src/components/scene/    escena, hotspots, tarjetas, luz y audio
src/components/animated-cat/  componente reutilizable del gato
src/data/                personajes y scene-manifest generado
src/hooks/               puntero, movimiento reducido y audio
src/lib/                 conversión de coordenadas SVG a porcentajes
public/scene/            SVG optimizado y recursos de escena
public/assets/cat/       frames y animación del gato
scripts/                 preparación y optimización de recursos
```

`InteractiveScene` compone los elementos visibles. `scene-manifest.ts` conserva las capas, máscaras, `clipPath`, caja SVG y profundidad generadas desde la fuente. `sceneCoordinates.ts` convierte coordenadas SVG a porcentajes para mantener hotspots y tarjetas alineados al redimensionar.

## Capas y parallax

Para renombrar capas nuevas, edita `layerNames` en `scripts/extract-svg-assets.mjs` y ejecuta `pnpm scene:prepare`. La amplitud de parallax está en `InteractiveScene.tsx`; profundidad `0` queda inmóvil y `1` representa primer plano.

## Gato de ventana

Coloca frames PNG en `public/assets/cat/source/` o indica una carpeta alternativa. Para una secuencia, usa `1.png` a `8.png` en orden:

```powershell
$env:CAT_SOURCE_DIR = "C:\ruta\frames"; pnpm cat:process
```

El proceso normaliza lienzos, elimina chroma verde con despill y escribe frames WebP transparentes más `animation.webp`. `9.png` se ignora. El componente también puede usarse fuera de la escena:

```tsx
import { AnimatedCat } from "@/components/animated-cat";

<AnimatedCat width={320} animationSpeed={1.15} enableBlink />;
```

`paused` muestra primer frame fijo. Conserva orden numérico y vuelve a ejecutar procesador para reemplazar secuencia.

## Personajes y audio

Añade personajes en `src/data/characters.ts`: enlaza cada `layerId` con capa del manifest y define caja en coordenadas SVG. Las tarjetas usan `sceneRectToPercent` para ubicarse.

Audio empieza silenciado y guarda preferencia en `localStorage`. `useSceneAudio.ts` usa ambientación sintética; puede sustituirse por archivos en `public/scene/audio/`.

## Verificación

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
```

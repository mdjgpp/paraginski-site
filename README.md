# paraginski-videos

Reels e vídeos da marca **José Paraginski — Médico**, feitos em código com [Remotion](https://www.remotion.dev).

- `src/brand.ts`: cores e fontes da marca (as mesmas do site).
- `src/reels/`: um arquivo por vídeo.
- `src/Root.tsx`: lista dos vídeos.
- `reels.txt`: quais vídeos o GitHub renderiza (um ID por linha).

## Como os vídeos saem

A cada mudança enviada para o `main`, o GitHub Actions renderiza todos os vídeos e guarda os MP4 em **Actions → Renderizar vídeos → Artifacts → videos** por 30 dias.

Para rodar no computador: `npm install` e depois `npm run studio` (pré-visualização) ou `npm run render:farmacia`.

Remotion é gratuito para uso individual.

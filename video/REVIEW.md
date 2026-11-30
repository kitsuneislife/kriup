# Kriup demo video

> **Summary.** A 56 s, 1920×1080 HyperFrames film that shows Kriup working on real screens.
> It complements Camilo's slides (`Taxa por venda`) and uses their look: black, Impact caps
> and #FF8A1F orange. It leaves out problem, market, business model and tests, which the
> slides already cover.

## Story

| Time (s) | Chapter | Screens |
|---|---|---|
| 0 to 3 | Hook | "Isso aqui não é protótipo." |
| 3 to 16 | 01 Guided creation | Assistant, six questions, then the sales page, checkout and members area |
| 16 to 24 | 02 His way | Page editor, offers (one-time or monthly), co-production |
| 24 to 27 | 03 Publishing | Click on Publicar, published state |
| 27 to 35 | 04 The sale | Mobile page, Pix, payment confirmed, first lesson |
| 35 to 42 | 05 Refund | Request and approval within the guarantee |
| 42 to 49 | 06 The money | Held R$ 90,51, upcoming releases |
| 49 to 56 | End card | "Do zero à venda, sem precisar de técnico." |

Every cut and highlight is placed on the word the narration says. The timings come from
whisper (`assets/transcript.json`).

## Build

```bash
npm run fonts && npm run check && npm run render
```

The render comes out at about −21 LUFS. The delivered file was normalized to −14 LUFS
integrated and −1.3 dBTP peak with a two-pass ffmpeg `loudnorm` (I=-14, TP=-1.5).

## Assets and licences

| Asset | Source | Licence status |
|---|---|---|
| `shots/` | Screenshots of the local dev server (Playwright, fake data) | Ours |
| `narration.mp3` | ElevenLabs, voice "Carla – Children's Story Narrator", Eleven v4, free plan | [unverified] The free plan requires attribution and allows no commercial use; this is fine for a class presentation |
| `music.mp3` | Gemini music generation, "Glass Wall Morning" | [unverified] Check Google's terms before any public or commercial use |
| `sfx/` | Claudecut gallery | Commercial licence according to the gallery |
| `fonts/Impact.ttf` | macOS system font (Microsoft), not committed | Licensed with the OS, so it is not redistributed |
| `fonts/inter-*.woff2` | Inter | SIL OFL 1.1 |
| `brand/kriup-logo-branco.png` | Kriup brand | Ours |

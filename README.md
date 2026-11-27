# Birthday Surprise Studio

A responsive birthday-gift creator with a guided editor, live theme preview, two selectable memory templates (Photo Memories or Cinematic Video), photo/audio or video upload, five themes, standalone HTML export, and Netlify Functions + Netlify Blobs publishing.

## Requirements
- Node.js 20+
- A Netlify account and GitHub repository
- Netlify CLI for local development

## Run locally
```bash
npm install
npx netlify dev
```
Open the local URL printed by Netlify CLI. Netlify Blobs is available in deployed Netlify Functions; for local publishing, link the project to a Netlify site (`npx netlify link`) so local Blobs access can be configured.

## Deploy
1. Push this folder to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project** and connect the repository.
3. Build command: `npm run build`; publish directory: `.`; functions directory: `netlify/functions`.
4. Deploy. Netlify Functions and Blobs are used by the publish/get endpoints; no external media-storage service is required.
5. To enable the protected delete endpoint, add `BSS_DELETE_TOKEN` as a Netlify environment variable. Keep it private. The current UI does not expose deletion; deletion is an owner/admin operation using the protected endpoint.

## Features
- Eight-step guided customization and local draft autosave.
- Creator and recipient details, pronouns, Burmese sentence-ending preference.
- User-supplied audio preview and background music option.
- Template 1 — Photo Memories: multi-photo upload with captions, built-in/custom music, and slideshow transitions.
- Template 2 — Cinematic Video: upload one MP4/WebM/OGG video (up to 50 MB embedded directly into the downloaded standalone HTML file); the video plays in the memory scene with its original audio, optional mute/volume control, and the same frame decorations/background effects.
- Up to five messages.
- Five themes: Rose Romance, Lavender Dream, Midnight Elegance, Ocean Breeze, Golden Celebration.
- Desktop/tablet/mobile preview sizing.
- Self-contained HTML export embeds uploaded media; downloaded birthday page is named `foryou.html`.
- Netlify Blobs publish endpoint returns a unique public URL; QR image is generated from that published URL. Published birthday routes load their module from an absolute site-root path so `/birthday/:id` rewrites work correctly. Photo/background images are resized and compressed before publishing to stay within Netlify Function request limits.

## Important limitations / production hardening
- Browser storage is used for draft settings only. Uploaded media is held in memory until publish/export; the video file is not retained in the local draft after refreshing the browser; very large collections can exceed browser memory and Netlify request limits. Template 1 publishing compresses images in the browser and limits the serialized publish request to 4.8 MB; if a custom audio file makes the request too large, select one of the built-in tracks or reduce the media. Template 2 is intended for standalone HTML download: the selected video is embedded in the generated `foryou.html`, so no external storage account or upload service is required. A 50 MB source video creates a larger HTML file because it is embedded as Base64. Video-template publishing is not offered; download the HTML instead.
- The QR image uses a third-party QR rendering service. The published destination itself is your Netlify URL.
- The initial version does not include accounts, ownership recovery, automatic expiry, upload-progress streaming, drag-and-drop reordering, or a built-in licensed music catalog. Add these deliberately before offering the service at scale.
- Publishing makes the experience public to anyone with its link. Do not add private personal data.
- For a real production launch, add rate limiting at the edge, stronger per-user quotas, malware/content moderation for uploads, and a secure owner-specific deletion workflow. Do not expose `BSS_DELETE_TOKEN` in browser code.

## Project structure
- `index.html`: landing page and studio shell
- `src/css/`: visual system, themes, animation and responsive styles
- `src/js/`: wizard, state, theme, validation, experience renderer and export
- `netlify/functions/`: publishing, retrieval and protected deletion
- `birthday.html`: published-experience route shell

## License
Use only photos, audio and other content you own or have permission to use.

# Deployment notes

Use Netlify's GitHub import flow. The project is static and the functions are under `netlify/functions`. Netlify Blobs is accessed with `@netlify/blobs` from Functions and requires no client-side credentials. Never put management tokens in frontend files.

For production, configure rate limits and quotas, review Netlify Blobs retention/usage, and test large photo/audio uploads on mobile and desktop. The current first version caps publish request size to protect the function.


Template 1 publish requests are kept below 4.8 MB in the browser (with photos/background resized and JPEG-compressed) to leave headroom under Netlify's synchronous Function request limit. Large custom audio files may not fit; use a built-in track or reduce media size. Published routes use an absolute `/src/js/published.js` module URL because the visible route is `/birthday/:id`. Template 2 is download-only and embeds its 50 MB-or-smaller video in `foryou.html`.

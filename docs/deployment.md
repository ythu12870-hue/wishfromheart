# Deployment notes

Use Netlify's GitHub import flow. The project is static and the functions are under `netlify/functions`. Netlify Blobs is accessed with `@netlify/blobs` from Functions and requires no client-side credentials. Never put management tokens in frontend files.

For production, configure rate limits and quotas, review Netlify Blobs retention/usage, and test large photo/audio uploads on mobile and desktop. The current first version caps publish request size to protect the function.

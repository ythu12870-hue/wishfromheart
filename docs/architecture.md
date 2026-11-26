# Architecture

The browser runs a static HTML/CSS/ES-module application. Draft configuration is saved in localStorage; uploaded photo/audio data remains in the in-memory editor state until export or publishing. HTML export serializes the experience into a standalone document with embedded assets.

Netlify Functions are the only publishing interface. `publish-experience` validates the request, creates a cryptographically random ID, and writes a JSON record to the `birthday-experiences` Blobs store. `get-experience` validates the public ID and reads that record. `delete-experience` is disabled unless an owner-only server token is configured.

No external media-storage service is required for standalone video HTML downloads.

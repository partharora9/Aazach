# ANTRIKSH — 3D Room & XP Desktop Portfolio (`Antriksh XP`)

Interactive 3D room & desktop portfolio for **ANTRIKSH** (Motion Graphics Designer | Video Editor | Graphic Designer), built with Three.js (`r187`) and plain ES modules.

## Profile & Content Source
- Content, CV PDF, portrait, and metadata migrated from `Aazach`.
- UI architecture and 3D XP desktop shell adapted from `kayzee-xp` (designed and directed by Kshitiz Mittal).
- License: [LICENSE.md](LICENSE.md) (MIT — Antriksh) plus credit notice to Kshitiz Mittal for the original `kayzee-xp` architecture.

## Run Locally
```bash
cd site
node dev/server.mjs
```
Then open:
- Desktop: `http://127.0.0.1:7500/` (or `http://127.0.0.1:7500/?desktop`)
- 3D Room: `http://127.0.0.1:7500/room`
- Direct CV: `http://127.0.0.1:7500/?open=resume`

## Deploy (Vercel)
1. Set the Vercel project **Root Directory** to `site`.
2. Deploy with `vercel` (or connect the GitHub repository).
3. Optional environment variables (for Contact email via Resend or Admin Control Panel): `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `BLOB_READ_WRITE_TOKEN`.

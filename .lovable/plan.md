# Vidoora AI first release

Build a polished, responsive Vidoora AI product experience from the supplied brief, beginning with the public home page and a navigable creator workspace.

## Scope
- Replace the blank home page with a branded landing page and a clear path into the workspace.
- Add distinct routes for the dashboard, video creation, templates, projects/media, and pricing, with shared navigation and useful interactive controls.
- Deliver the core text-to-video and image-to-video setup flow, plus integrated voiceover/subtitle/editor entry points, without claiming video generation, AI assistance, storage, or payments work until their services are connected.
- Use labeled sample content where the brief calls for examples; make uploads, filters, controls, and navigation respond meaningfully.
- Make the interface adapt cleanly to mobile and desktop, and provide route-specific metadata.

## Visual direction
Use the supplied Vidoora AI brand: premium charcoal interface, electric violet accents, restrained blue highlights, crisp typography, and cinematic creator imagery. Define colors and type in the shared design system rather than styling one-off colors in components.

## Technical details
Use the existing TanStack Start routes and shared UI components. Keep this first release frontend-only while the requested profile-data decision is pending; do not add sign-in or imply that demo data persists. Keep provider-dependent actions honest and ready for later secure integrations. Record the chosen shared route/layout structure in `AGENTS.md`, maintain `roadmap.md` for this multi-part request, and run the existing routing test plus preview checks.

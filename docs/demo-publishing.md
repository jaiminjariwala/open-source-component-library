# Demo recording and publishing workflow

Use this workflow when Jaimin asks to record or publish Component Library videos.

1. Record only when requested. Use the full web view in the Codex browser with the component and its code visible and loaded. Keep cursor movements brisk and natural. In file pickers, select visible folders and files; do not search or type paths. Keep each component in a separate recording and stop when the demonstration finishes.
2. Use the exact approved take and trim. Keep the lossless capture outside Git. Export a sharp, full-resolution H.264 MP4 with fast-start metadata, correct color metadata, and no idle tail.
3. Upload the approved MP4 to Cloudinary (`deodbdaxc`). Deliver the original MP4 without resizing or quality transformations. Verify resolution, duration, byte count, and SHA-256 against the local approved file.
4. Create a looping animated WebP for the README, using `w_720,fps_10,fl_awebp,fl_animated,e_loop` on the video resource. Verify it animates, loops indefinitely, and preserves the full approved duration. Do not use a fixed frame delay that accelerates recordings when duplicate frames are merged.
5. Place the animated previews near the beginning of the README, with descriptive captions and links to the original MP4s. Keep recordings outside the repository; track public delivery URLs and checksums in `docs/demo-videos.json`.
6. Update the personal website project gallery in `jaiminjariwala/next/src/components/portfolioProjects.ts`. Replace outdated stills with Cloudinary MP4s, supply poster images, and use the existing HomeView playback behavior: muted looping autoplay, no control bar, click/tap to pause or resume, and mobile playback only once 75% of the frame is visible.
7. Verify the README image URLs and website desktop/mobile playback, run the relevant checks, then commit and push when authorized. Confirm production deployment.

Never commit Cloudinary credentials or browser session data. Do not overwrite approved originals when making smaller previews.

# Asset inventory: eighteen looped films, each used once, no pictures

Raw drops and masters are in `assets-original/videos/` (latest drop: `2026-11-29-drop/`). Served copies (1920x1080, 30fps, short GOP, ~6-14 MB) live in `public/media/<group>/`.

| Where | Film (file) | Caption | Cursor |
|---|---|---|---|
| Home hero: `KLN/` the figure in the hood = KLN | `kln-veil-front` | Nº 03 / Veil | **disc**: white/red/black disc that turns with the film |
| Home, before the CTA: `KLN/` | `kln-veil-profile` | Nº 03 / Veil, in profile | **reticle**: focus ring, ticks, red dashed ring that turns |
| Series 01 **Monolith** (jacket): `Woman Jacket/`. Home: composure. `/work/monolith`: the rest | `portrait-composure` | 01 / Composure | **keyline** |
| | `portrait-standing` | 02 / Presence | **ruler** (red marker climbs with the film) |
| | `portrait-seated` | 03 / Poise | **plumb** (swings as you move) |
| Series 02 **Unseen** (hat): `Woman hat/`. Home: identity. `/work/unseen`: the rest | `hat-identity` (Subject_01) | Identity withheld | **glitch** (red + ivory ghosts) |
| | `hat-contact-sheet` (Subject_02) | Contact sheet | **viewfinder** (crop corners, frame number) |
| | `hat-table` (Subject_03) | Table study | **tag** (red "HUSH" block) |
| Series 03 **Rare** (glasses): `Woman Glasses/`. Home: not for everyone. `/work/rare`: the rest | `glasses-not-for-everyone` (Subject_06) | Not for everyone | **no** (pulsing prohibition ring) |
| | `glasses-black-label` (Subject_04) | Black label | **blade** (slash across travel) |
| | `glasses-no-equal` (Subject_05) | No equal | **mirror** (brackets spread with speed) |

The home page also includes seven newly uploaded films in `public/media/Process/`: `gallery`, `portrait-study`, `brand-direction`, `material-study`, `architecture`, `architectural-study`, and `light-and-stone`. They are the original uploaded files, shown together under “Ideas in motion”.

Everywhere else: the common KLN globe cursor (`Common Cursor/`). Removed by the owner from public/media (masters kept): kln-origin/throne/standout/halo, ridge/terrace/project reels, signal, icon, film_A/B/C. `Projects/` is an empty folder.

Encode (scrub-friendly: keyframe every 6 frames, no B-frames, so seeking either way is instant; never below the source quality):
`ffmpeg -i IN -an -vf scale=1920:-2,fps=30 -c:v libx264 -crf C -preset slow -g 6 -keyint_min 6 -sc_threshold 0 -bf 0 -profile:v high -pix_fmt yuv420p -movflags +faststart OUT.mp4`
CRF 17 for the clean KLN files, 20-21 for the hat, glasses and jacket (grainy masters: CRF 19 and below balloons to 30 MB with no visible gain; checked against the master at CRF 22).
Baked-in on-screen text (not ours to edit): the portraits show "Poise / Composure / Presence"; the hat and glasses films carry their own HUD and words (HUSH, TERMS, UNSEEN, LABEL, ABOVE, NO., RARE).

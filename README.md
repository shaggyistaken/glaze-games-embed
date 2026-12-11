# Glaze Games Embed Widget (`<glaze-game>`)

Lightweight, zero-dependency HTML5 & WebGL game embed component and snippet kit for blogs, Google Sites, Notion wikis, documentation portals, and school pages — powered by **[Glaze Games](https://glazegames.com/)**.

- **Zero downloads or installs** — runs directly inside any modern desktop, Chromebook, iOS, or Android browser.
- **No account or API key required** — free for personal, educational, and editorial websites.
- **Responsive 16:9** — works cleanly inside Markdown, WordPress, Webflow, Next.js, and React.

---

## Quick Start (Plain HTML)

Paste a single iframe anywhere HTML embeds are supported (or customize sizes live at **[glazegames.com/widget](https://glazegames.com/widget)**):

```html
<iframe
  src="https://glazegames.com/embed/eggy-car?w=1"
  title="Eggy Car — Glaze Games"
  loading="lazy"
  allow="autoplay; fullscreen; gamepad"
  allowfullscreen
  style="width:100%;aspect-ratio:16/9;height:auto;border:0;border-radius:12px;"
></iframe>
<p><a href="https://glazegames.com/game/eggy-car">Play Eggy Car free on Glaze Games</a></p>
```

## Web Component Usage (`<glaze-game>`)

```html
<script type="module" src="./glaze-game.js"></script>

<!-- Embed any supported game by slug -->
<glaze-game slug="eggy-car"></glaze-game>
<glaze-game slug="smash-karts"></glaze-game>
<glaze-game slug="level-devil"></glaze-game>
<glaze-game slug="drive-mad"></glaze-game>

<!-- Or embed the rotating Game of the Day -->
<glaze-game slug="daily"></glaze-game>
```

## Popular Instant-Play Browser Games

| Game | Genre | Play Free |
| :--- | :--- | :--- |
| **Eggy Car** | Physics Driving | [Play Eggy Car](https://glazegames.com/game/eggy-car) |
| **Smash Karts** | 3D Multiplayer Arena | [Play Smash Karts](https://glazegames.com/game/smash-karts) |
| **Level Devil** | Rage Platformer | [Play Level Devil](https://glazegames.com/game/level-devil) |
| **Drive Mad** | Stunt Driving | [Play Drive Mad](https://glazegames.com/game/drive-mad) |
| **Shell Shockers** | 3D Browser FPS | [Play Shell Shockers](https://glazegames.com/game/shell-shockers) |
| **Bloxd.io** | Voxel Parkour & BedWars | [Play Bloxd.io](https://glazegames.com/game/bloxd-io) |
| **Glaze Stack** | Daily One-Tap Challenge | [Play Glaze Stack](https://glazegames.com/stack) |

## Ecosystem Links

- **Play 50,000+ Free Browser Games:** [glazegames.com](https://glazegames.com/)
- **School & Chromebook Friendly Picks:** [glazegames.com/unblocked](https://glazegames.com/unblocked) · [glazegames.com/chromebook](https://glazegames.com/chromebook)
- **Interactive Widget Builder:** [glazegames.com/widget](https://glazegames.com/widget)
- **HTML5 Indie Game Developers (Free Credited Publishing):** [glazegames.com/developers](https://glazegames.com/developers)
- **Creators & Clippers Program:** [glazegames.com/creators](https://glazegames.com/creators)

## License

MIT © [Glaze Games](https://glazegames.com/)

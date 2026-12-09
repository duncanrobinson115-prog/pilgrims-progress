# The Pilgrim's Progress: a Sierra-style adventure

John Bunyan's *The Pilgrim's Progress* (1678) as an old-school graphic adventure in the manner of King's Quest and Space Quest: 16-colour EGA graphics painted from vector commands and dither patterns, walk with the arrow keys or the mouse, and type commands into a text parser.

Play: https://pilgrims-progress.duncan-582.workers.dev

## Episodes

The game is released in four episodes of two chapters each.

| Episode | Chapters | Status |
|---|---|---|
| 1. The Flight | 1 City of Destruction to the Wicket Gate · 2 The Interpreter's House | Done |
| 2. The Burden Falls | 3 The Cross · 4 Hill Difficulty and House Beautiful | Next |
| 3. The Valleys and the Fair | 5 Apollyon and the Shadow of Death · 6 Vanity Fair | Planned |
| 4. To the City | 7 Doubting Castle · 8 The River and the Celestial City | Planned |

## Files

- `public/index.html`: the page, the monitor frame and the screen overlays
- `public/engine.js`: shared engine (EGA painter, procedural sprites, parser, message boxes, sound, game loop)
- `public/episode1.js`: Episode 1's characters, rooms and scenes
- `wrangler.jsonc`: Cloudflare Workers config; `public/` is served as a static site

No build step: open `public/index.html` in a browser to play locally.

Characters' words follow Bunyan's 1678 text, which is in the public domain.

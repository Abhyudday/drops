---
name: abhyuday-3d
description: Makes finished animated videos and single shots in 15 code-built styles from one sentence, using the shipped style engines, plain three.js pages rendered headless, or Blender through a Blender MCP connection. Styles - pixel art explainer, newspaper collage, flat explainer, MS Paint stick figures, 3D reconstruction (bright clay or dark investigation), low poly shorts, 3D cartoon shorts (three.js or Blender), stick-figure "what if" stories, editorial paper collage, PS1-style low-poly film, PS1-style shorts, hand-drawn ink and watercolour, monochrome kinetic type reel, Roblox-style block character story shorts; plus two editing kits (talking-head recut, intro edit). Use when the user types /abhyuday-3d or asks for an animated short, explainer, story short, 3D shot, cartoon, low poly, pixel art, collage, stick figure, block character or kinetic type video made with code, three.js or Blender, with voiceover, word-timed captions and sound. Not for editing photos, writing scripts alone, or live-action video generation.
---

# Abhyuday x Claude: 3D Animation Skill (All-in-One)

Single-file edition: everything in one document. Save it as `SKILL.md` in a folder named `abhyuday-3d` inside your skills folder, or attach it to a session, then type `/abhyuday-3d` and one sentence.

How to read this file. Where the text names a file, the same content is a part of this document:

| The text says | It is here |
|---|---|
| `guides/production-line.md` | Part 1 |
| `guides/toolkit.md` | Part 2 |
| `guides/engines.md` | Part 3 |
| `styles/<name>.md` | Part 4, one chapter per style (S01 to S15) |
| `styles/bonus-editing-kits.md` | Part 5 |
| `guides/ground-rules.md` | Part 6 |
| `prompts/INDEX.md`, `prompts/library.md` | Part 7 (the prompts themselves sit in each chapter under "Shot cards") |
| `TOOLS/<name>.mjs` | Appendix T: the tool scripts. Save each one under the file name given, in a folder named `tools` next to this file, before the first run |

The shipped style engines are not inside this single file (they are code and assets). They come with the plugin zip. Without them every style is built from its chapter with plain three.js or Blender (Route A and Route B).

---

# Part 0. Start here

One command, every style. The user writes one or two sentences; you pick the style and the engine, build the film in
code, prove it with a test frame, render it and hand over an mp4 with voice, captions and sound.

```
/abhyuday-3d make a 45 s low poly short about why casinos have no clocks
/abhyuday-3d a 6 s newspaper collage shot: the headline "HARBOUR LAMP BURNS AGAIN" gets circled in red
/abhyuday-3d 60 s flat explainer, 16:9, how a lighthouse lens works, use my voice file narration.wav
```

Request: $ARGUMENTS

`TOOLS` in every guide means the folder `${CLAUDE_SKILL_DIR}/tools` (if that shows as literal text, it is the `tools`
folder next to this file). All tools are small Node scripts that need Node 18 or newer and ffmpeg.

### 1. What the user gives, what you decide

The user gives a topic or a shot idea, and sometimes a length, a format, a voice file, pictures, or a style name.
Everything else is yours to decide from the style file's defaults. Ask nothing you can infer. Ask one short question
only when the answer cannot be guessed and a wrong guess wastes the whole build: no topic at all, a real person or
brand to be shown, a missing file they mentioned. Otherwise state your choices in one line and start.

Defaults: 9:16 at 1080x1920 for shorts and stories, 16:9 at 1920x1080 for explainers and films, 30 fps, a local
text-to-speech voice when no recording is given, burned captions on 9:16, no music unless asked.

### 2. Setup check (silent, once per session)

1. Shell available? Run `node --version` and `ffmpeg -version`. No shell at all (chat on the web or a phone): write
   the brief, script, shot list and scene code as files and say that rendering needs Claude Code or the desktop
   app's Code tab. No Node or ffmpeg: give the two install lines for the user's system and continue with what can be
   done.
2. Engines: `node TOOLS/engine.mjs where`. It prints the engines folder when the shipped engines are present (they
   come inside this plugin, or in a separately unzipped engines pack registered with `node TOOLS/engine.mjs setup
   <folder>`).
3. Blender MCP: look at the session's tools for one that runs Python inside Blender (usually `execute_blender_code`).
   Connected or not decides whether the Blender route is open. Never nag about it; say once which route you use.

### 3. Pick the style

Use the user's words. If they name a style, use it. If not, match the request:

| The request sounds like | Style | Style file |
|---|---|---|
| retro game look, pixels, tech or history explainer in 16:9 | Pixel art explainer | `styles/pixel-art-explainer.md` |
| front page, headlines, cut-out engravings, ransom letters, scandal, history | Newspaper collage | `styles/newspaper-collage.md` |
| bright science short, flat vector shapes, a friendly mascot, "how X works" | Flat explainer | `styles/flat-explainer.md` |
| scribbly paint-program drawings, big-head stick people, deadpan history | MS Paint stick figures | `styles/ms-paint-stick-figures.md` |
| true event re-staged, crime or disaster timeline, maps, mannequins, evidence | 3D reconstruction | `styles/3d-reconstruction.md` |
| game-capture people, weird facts, money and casino stories, one shot per clause | Low poly shorts | `styles/low-poly-shorts.md` |
| big-headed cartoon characters acting out a story, fast and funny | 3D cartoon shorts (three.js) | `styles/3d-cartoon-shorts-threejs.md` |
| the same cartoon with soft film light, depth of field, "make it cinematic" | 3D cartoon shorts (Blender) | `styles/3d-cartoon-shorts-blender.md` |
| "what if you...", second-person survival or thought experiment, silhouettes | Stick stories | `styles/stick-stories.md` |
| paper boards, halftone photos, pins and tape, documentary essay | Editorial paper collage | `styles/editorial-paper-collage.md` |
| first-generation console film, wobbly polygons, 16:9, eerie or nostalgic | PS1-style low-poly film | `styles/ps1-lowpoly-film.md` |
| the same console look as a vertical hard-cut short | PS1-style shorts | `styles/ps1-shorts.md` |
| ink lines and watercolour washes drawing themselves, calm essay | Hand-drawn ink and watercolour | `styles/hand-drawn-ink-watercolour.md` |
| big moving type, black and white print, quotes, mindset, 9:16 reel | Editorial mind reel | `styles/editorial-mind-reel.md` |
| block characters with face decals, "in this town..." rule stories, kid drama | Roblox-style story shorts | `styles/roblox-style-story-shorts.md` |
| the user's own talking-head footage, tighten it and add overlays | Talking-head recut | `styles/bonus-editing-kits.md` (B1) |
| the first 10 to 30 s of the user's video, polished with motion graphics | Intro edit | `styles/bonus-editing-kits.md` (B2) |

Nothing matches: choose the nearest look and say so in one line. A plain "3D animation of X" with no style words:
low poly shorts for stories about people, flat explainer for "how it works", 3D reconstruction for real events.

### 4. Pick the route

Three ways to build each style. Choose in this order:

1. **Shipped engine** (when `engine.mjs where` finds the engines): the style's own engine with its characters, sets,
   faces, fonts and finishing passes already built. Fastest, and closest to the look. Read `guides/engines.md`, then
   the engine's own skill folder. This is the default for whole videos.
2. **three.js page from scratch** (always available): the style file's "Route A". Use it when the engines are not
   there, for a custom single shot the engine has no parts for, or when the user wants plain, editable code.
3. **Blender MCP** (when connected): the style file's "Route B". Use it when the style file's "Which route when"
   says Blender wins (film light, depth of field, soft shadows, rigged hands), or when the user asks for Blender.

| Style | Shipped engine | Engine's own skill folder | Blender route worth it? |
|---|---|---|---|
| Pixel art explainer | `pixel` | `engine-skills/pixel-explainer-video` | rarely |
| Newspaper collage | `newspaper-collage` | `engine-skills/newspaper-collage-video` | no |
| Flat explainer | `flat` | `engine-skills/flat-explainer-video` | no |
| MS Paint stick figures | `stickman` | `engine-skills/stickman-explainer` | no |
| 3D reconstruction | `recon` | `engine-skills/recon-reconstruction` | yes, for mannequin scenes and clay light |
| Low poly shorts | `lowpoly` | `engine-skills/lowpoly-shorts` | sometimes |
| 3D cartoon shorts (three.js) | `toon` | `engine-skills/toon-shorts` | see the Blender style |
| 3D cartoon shorts (Blender) | `toon-blender` (optional Blender pack) | `engine-skills/blender-toon-shorts` | it is the Blender route |
| Stick stories | `stickstory` | `engine-skills/stickstory-videos` | no |
| Editorial paper collage | `paper-editorial` | `engine-skills/paper-editorial-video` | for slow 16:9 pieces |
| PS1-style low-poly film | standalone pack `packs/ps1-lowpoly-video` | inside the pack | no |
| PS1-style shorts | standalone pack `packs/ps1-shorts` | inside the pack | no |
| Hand-drawn ink and watercolour | standalone pack `packs/handdrawn-animator` | inside the pack | no |
| Editorial mind reel | standalone pack `packs/editorial-mind-reel` | inside the pack | no |
| Roblox-style story shorts | `roblox` | `engine-skills/roblox-story-shorts` | sometimes |
| Talking-head recut | scripts in `engine-skills/talking-head-edit`, pack `packs/smooth-recut` | same | no |
| Intro edit | `engine-skills/intro-edit` | same | no |

Paths in the last two columns are relative to the engines folder that `engine.mjs where` prints.

### 5. Read, in this order

1. The one style file from section 3 (the look in numbers, cast, sets, motion, captions, sound, both from-scratch
   routes, shot cards, known traps, ship check). Read it fully; do not read the other style files.
2. `guides/production-line.md` (the nine steps L1 to L9 and their gates).
3. `guides/toolkit.md`, the parts you need: K1 page harness, K2 Blender rules, K3 voice and timing, K4 captions,
   K5 sound, K6 mix, K7 encode, K8 self-review.
4. `guides/engines.md` when you use a shipped engine.
5. `guides/ground-rules.md` before the first build of a session.

The prompt library is in `prompts/` (`prompts/INDEX.md` lists every numbered prompt; `prompts/library.md` has the
full text). When the user says "use P23" or names a prompt, load that prompt and treat it as the request.

### 6. The production line in short

Details and gates are in `guides/production-line.md`. Never skip a step; steps are small.

| Step | What happens | Output |
|---|---|---|
| L1 Brief | fill the brief from the request and the style defaults | brief, stated in a few lines |
| L2 Reference stills | study the user's pictures or the style's Fingerprint; describe the hero frame | hero frame description |
| L3 Script, voice, words | script, voiceover, local word timing | `script.txt`, `audio/voice.wav`, `words.json`, `captions.json` |
| L4 Shot list | one row per shot, timed to the words | `shots.md` |
| L5 Build | engine, three.js page or Blender; hero shot first | scene code |
| L6 One test frame | render the hero frame, compare, fix, then show | `out/preview_*.png` |
| L7 Fix loop | sheet of the whole film, fix in order, re-check | `out/sheet.png` |
| L8 Render | cues, mix, full render, verify the file | `out/final.mp4` |
| L9 Report | what was made, what was checked, what fell short | the report |

### 7. Tools at a glance

```
node TOOLS/new.mjs <folder> --size 1080x1920 --fps 30 --dur 40     new three.js page project (installs three + puppeteer once)
node TOOLS/preview.mjs <folder> --t 2.0 | --times 1,2,3 | --sheet 12    frames before any full render
node TOOLS/captions.mjs <folder> --audio audio/voice.wav --script script.txt --max-words 3
node TOOLS/mix.mjs <folder> --voice audio/voice.wav [--music file] [--cues cues.json] [--dur s] [--mux video.mp4]
node TOOLS/render.mjs <folder> [--audio out/mix.m4a] [--from s --to s] [--scale 0.5] [--fps 30|60] [--size WxH]

node TOOLS/engine.mjs where | list | setup <engines folder>
node TOOLS/engine.mjs new <engine> <folder>            project for a shipped engine, from its sample
node TOOLS/engine.mjs timeline <folder>                words.json -> audio/timeline.json for the engine's word cues
node TOOLS/engine.mjs frame <folder> --t 1.5 | sheet <folder> --n 12 | check <folder>
node TOOLS/engine.mjs render <folder> [--from s --to s] [--audio out/mix.m4a]
node TOOLS/blender-engine.mjs frame <folder> --t 1.0 | render <folder>     the Blender cartoon engine, headless
```

Every tool prints its options with `--help`. The first run of `new.mjs` downloads a small test browser through
puppeteer; nothing is ever opened in a visible window and the browser is always muted.

### 8. Non-negotiables

- One test frame before any full render. Look at your own pictures before the user does.
- Deterministic: everything is a function of time; seeded random numbers; no clocks.
- Original content: invented names, logos, mastheads and characters. No real brands, no likeness of real private
  people. "PS1-style" and "Roblox-style" describe a look; every asset is original geometry and drawings.
- Free path first: no paid service is ever required. Image generators and online voices are optional extras, used
  only when the user has them connected and asks.
- Third-party pictures, sounds and models: public domain, CC0 or permissive licences only, with author, licence and
  source recorded in `assets/credits.csv` and listed in the report.
- Honest report: say what was checked, what was estimated and what fell short.

---

# Part 1. The production line

Every job runs these nine steps in order, whatever the style and whichever route. Steps are short on purpose: the
style file holds the look, the toolkit (K1 to K8) holds the mechanics, this file holds the order and the gates.

The method in one sentence: lock the words, agree on one picture, build to that picture, prove it with one frame,
then render.

### L1. Brief

Read the request and fill this in without asking, from the request and the style file's defaults:

```
Style:      <style name>            Route: <shipped engine | three.js page | Blender MCP>
Format:     <1080x1920 | 1920x1080>, <30> fps, <seconds> s
Topic:      <one line>              Angle: <the one idea the viewer leaves with>
Voice:      <user recording | local TTS | none>, <words per minute>
Captions:   <burned | srt only | none>      Music: <none | bed>
Delivery:   <folder>/out/final.mp4
```

Ask the user only for what cannot be inferred and would waste the whole build if guessed wrong: the topic when there
is none, a real person or brand they want shown, their own footage or voice file. Ask once, in one message, together
with the brief. Everything else: choose, state the choice in one line, move on.

Length defaults: shorts 30 to 45 s, explainers 60 to 120 s, single shots 4 to 8 s. If the user gave a length, obey it
within 5 %.

### L2. Reference stills

A still is the contract. Fixing a still costs seconds, fixing a finished render costs the evening.

- The user attached pictures: study layout, palette, type, light, how much is in focus. Take the style, never the
  specifics (no real logos, faces or names from a reference).
- No pictures: the style file's Fingerprint table is the reference. Describe the hero frame in four lines (what is
  in frame and where, palette, light, text on screen) before building.
- An image generator is connected and the user wants it: one generated frame of the hero moment is allowed as a
  target. It is optional and never required by any style here.
- For anything real (a place, a machine, a historical object) look at real photos first and note three facts that
  make it recognisable. Public-domain pictures may be used in the film with the credit recorded.

### L3. Script, voice, word timing

Follow K3. Output of this step: `script.txt`, `audio/voice.wav`, `words.json`, `captions.json`.

- Hook in the first 2 seconds: the strongest claim or picture first, no greeting, no "in this video".
- One idea per sentence, one picture per clause. Cut every sentence that has no picture.
- End on the payoff or on a line that loops back to the first frame. Nothing after the last word.
- Show the script to the user only if they asked to approve it; otherwise continue.
- The voice is final before any picture is built. Re-recording later moves every cut.

### L4. Shot list timed to the words

A table, one row per shot, built from `words.json`:

```
#  start  end    words spoken              picture (literal)                 camera            text / callout     sfx
1  0.00   1.62   "Casinos have no clocks"  wide of the floor, no clock wall  push in 5 %/s     -                  whoosh@0.0
2  1.62   3.10   "and that is on purpose"  dealer taps bare wrist            close, static     ON PURPOSE @2.4    pop@2.4
```

- Start and end come from word times: a shot starts 0.08 s before its first word and ends on its last word.
- Shot length follows the style file (its Fingerprint table gives the range). No shot shorter than it can be read.
- Vary shot size: never three shots in a row at the same size and angle.
- Mark the hero shot (the one the test frame will show).
- Write the list to `shots.md` in the project. It is the plan the build and the sound cues both follow.

### L5. Build

- Shipped engine route: read `guides/engines.md`, then the engine's own skill folder; write scene files against the
  engine and drive it with `TOOLS/engine.mjs`.
- three.js page route: K1 plus the style file's "Route A".
- Blender MCP route: K2 plus the style file's "Route B".

Order inside the build, on every route: sets and layout, then characters and props, then light, then camera moves,
then acting and element animation, then text, then the finishing passes. Build the hero shot first, completely,
before any other shot: it proves the look, and every other shot reuses its parts.

### L6. One test frame

Render one frame of the hero shot at the final size (K8 step 1). Look at it yourself and compare with the Fingerprint
table and the L2 reference, point by point. Fix what is off. Only then show it to the user, with one line: what it is
and what comes next. If the user said "do not ask, just make it", skip the showing, not the frame.

A shot with two states (before and after a reveal, wide and pushed in) gets one frame of each.

### L7. Fix loop

Run the K8 review on a sheet of the whole film, then fix in this order: wrong content, framing, timing, look, polish.

- Re-render only what changed: single frames with `--t`, parts with `--from --to --scale 0.5`.
- Every fix is checked with a new frame. Never report a fix that was not looked at.
- Check the style file's "Known traps" table before inventing a fix: most problems are already listed there with the
  cure.
- After two rounds that do not converge on a shot, simplify it (fewer objects, a static camera, a closer framing) and
  say so in the report.

### L8. Render, captions, sound, encode

1. Sound cues from the shot list (K5), mix (K6).
2. Full render with the mix (K7). On a slow machine render in parts with `--from --to` and join with ffmpeg concat.
3. Verify the file: duration, size, frame rate, audio stream present, first frame not black, last frame not empty.
4. Run the style file's "Ship check" on the real file. Extract three frames from the mp4 itself
   (`ffmpeg -ss 2 -i out/final.mp4 -frames:v 1 out/check_2s.png`) and look at them: the encode can differ from previews.

### L9. Report

Short and true. Template:

```
Done: <path>/out/final.mp4 (<W>x<H>, <fps> fps, <seconds> s, <MB> MB)
Style and route: <style>, <route>
What is in it: <3 to 6 lines: shots, voice, captions, sound>
Checked: <frames looked at, ship check result, loudness numbers>
Not perfect: <anything that fell short, estimated timing, simplified shots, missing assets>
Credits: <third-party pictures, sounds, models with licence>, or "none, everything was made here"
Change it: <the one command to re-render after an edit>
```

Never write "tested" for something that was not looked at, and never hide a failed step: say what failed and what
was done instead.

---

# Part 2. Shared toolkit

What every style uses. Style files point here ("see K4") instead of repeating it. `TOOLS` means the `tools` folder
of this skill; every tool prints its usage with `--help`.

### K1. The three.js page harness

One folder per video. A page draws the picture for any time `t`; the tools step through time, capture frames with a
headless browser and hand them to ffmpeg. No screen recording, no real-time playback, so a slow machine only renders
slower, never worse.

```
my-video/
  index.html      import map for three + two stacked canvases (#film and #overlay)
  shots.js        your scene: sets window.FILM and window.renderAt(t)
  script.txt      the narration, exactly as spoken
  audio/          voice.wav, music, your own sound files
  assets/         textures, models, fonts, pictures (plus credits.csv for anything not made here)
  words.json      word timings          (made by the captions tool)
  captions.json   grouped captions      (made by the captions tool)
  cues.json       sound effect cues     (you write it)
  out/            previews, sheets, mix, final.mp4
```

Commands:

```
node TOOLS/new.mjs my-video --size 1080x1920 --fps 30 --dur 40   # project + starter scene (first run: one shared install)
node TOOLS/preview.mjs my-video --t 2.0                         # one frame  -> out/preview_2.00.png
node TOOLS/preview.mjs my-video --times 0.5,3,7.2               # several single frames
node TOOLS/preview.mjs my-video --sheet 12                      # 12 time stamped frames in one picture -> out/sheet.png
node TOOLS/captions.mjs my-video --audio audio/voice.wav --script script.txt --max-words 3
node TOOLS/mix.mjs my-video --voice audio/voice.wav --music audio/music.mp3 --cues cues.json --dur 40
node TOOLS/render.mjs my-video --audio out/mix.m4a              # every frame -> out/final.mp4 (H.264, yuv420p, AAC)
node TOOLS/render.mjs my-video --from 3 --to 6 --scale 0.5      # a half-size draft of one part -> out/draft.mp4
```

The first run installs the npm packages three and puppeteer once into a shared folder (`~/.abhyuday-3d`, or the folder
named by `ABHYUDAY_HOME`) and fetches a small headless test browser (about 200 MB). Later projects start at once and hold
only your own files. Any tool repairs a missing install by itself.

Options that exist: `--size WxH`, `--fps 30|60` (24, 25 and 50 also work), `--from s --to s`, `--scale 0.5`,
`--crf 16`, `--out file.mp4`, `--keep-frames`. Sizes people use: 1080x1920 (9:16), 1920x1080 (16:9), 1080x1080.

The contract (the tools check it and say what is missing):

- `shots.js` sets `window.FILM = { width, height, fps, duration }` and defines `window.renderAt = (t) => { ... }`
  (it may be `async`). Optional `window.FILM.ready` is a Promise the tools await before the first frame: load fonts,
  textures, models and JSON files inside it.
- Everything on screen is a pure function of `t` in seconds. No `requestAnimationFrame` loop, no `Date.now()`, no
  `performance.now()`, no `Math.random()` (use the `seeded()` helper in the starter). The same `t` must give the same
  pixels every time, because previews, drafts and the final render all call the same function at different moments.
- The page shows exactly `FILM.width` x `FILM.height` CSS pixels. Draw the picture into the canvas `#film`; text, captions
  and UI go on the 2D canvas `#overlay` on top, or in DOM elements. All of it is captured.
- The starter honours `?w=&h=&fps=` in the address, which is how `--size` and `--fps` override the project.
- three.js loads through the import map as `three` and `three/addons/...`. Local files load by relative path
  (`./assets/x.glb`). Nothing loads from the internet at render time.

Recipes that repeat across styles:

- Low-resolution looks: render the scene into a small `WebGLRenderTarget` (say 320x568), then draw that texture on a
  full-screen quad. `NearestFilter` gives hard pixels, `LinearFilter` gives the soft game-capture look. Keep
  `depthBuffer: true` on the target.
- 2D looks (paint, ink, print): skip WebGL. Get a 2D context on `#film` and draw. For layered paper, draw each layer
  to its own offscreen canvas once and composite per frame.
- Skeletal animation: load a GLB with `GLTFLoader`, clone with `SkeletonUtils.clone`, create one `AnimationMixer` per
  character and call `mixer.setTime(localT)` inside `renderAt`. Never `mixer.update(delta)` from a clock.
- Camera: one camera whose position, target, field of view and roll are functions of `(shot, t)`.
- Shot table: keep an array `[{ id, start, end, build, update }]`; `renderAt` finds the shot for `t`, calls its
  `update(t - start)` and hides the others. Build each set once inside `FILM.ready`.
- Fonts: put open-licence font files in `assets/fonts/`, declare them with `@font-face` in `index.html` and
  `await document.fonts.load('800 64px "Name"')` in `FILM.ready`. Unloaded fonts fall back silently and ruin a render.
- Video or GIF textures are not deterministic. Convert them to a numbered image sequence with ffmpeg and pick the
  frame from `t`.

When a frame comes out wrong:

| Symptom | Cause and fix |
|---|---|
| Black or empty frame | `renderAt` did not draw (exception: read the "page errors" lines), or the WebGL canvas was created without `preserveDrawingBuffer: true` |
| First frames differ from later runs | Something loads late. Put every load in `FILM.ready` |
| Flicker between identical frames | Unseeded random numbers or a time-based value outside `t` |
| Text in a fallback font | The font was not awaited in `FILM.ready` |
| "three is not installed" | Run `node TOOLS/new.mjs <folder>` again (it repairs the shared install), or `npm install three puppeteer` in the project |
| Browser did not start | `npx puppeteer browsers install chrome-headless-shell` inside `~/.abhyuday-3d`, or set `ABHYUDAY_CHROME` to a Chrome for Testing or headless shell binary |
| Render is slow | Heavy post passes at full size. Draft with `--scale 0.5 --from --to`; render the final once |

The tools never open a visible window and always mute the browser. On a busy machine set
`ABHYUDAY_RENDER_LOCK=/tmp/abhyuday-render.lock` so only one preview or render runs at a time.

### K2. Blender MCP working rules

"Blender MCP connected" means the session has a tool that runs Python inside the user's open Blender (commonly named
`execute_blender_code`) and usually a viewport screenshot tool and a scene info tool. Check the tool list silently.
If Blender is installed but not connected, the same Python can run headless: write it to `build.py` and run
`blender -b --python build.py` from the shell.

Conduct:

1. Ask the scene first: version (`bpy.app.version_string`), current file, objects. Never assume an empty scene; ask
   before clearing a file that has user work in it.
2. Small blocks, one job each (scene setup, one set, one character, lights, camera, animation). After each block
   read the result and look at a screenshot. A 300-line script that fails at line 280 wastes the whole call.
3. Name every object, material, light and collection. Put each shot in its own collection so it can be hidden.
4. Save early: `bpy.ops.wm.save_as_mainfile(filepath=...)` into the project folder, then save after each good block.
5. Put every move on the timeline (keyframes or drivers), so the user can scrub it.
6. A long render must not run inside one MCP call: the call times out and Blender freezes for the user. Render one
   test frame through MCP; for the full range save the file and start `blender -b file.blend -a` from the shell in
   the background (K7), or render in chunks of 20 to 40 frames per call.

Baseline setup that has been stable across Blender 4.x and 5.x (property names move between versions: when a line
raises `AttributeError`, print `dir()` of that object and use the name your version has):

```python
import bpy
s = bpy.context.scene
s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = 1080, 1920, 100
s.render.fps = 30
s.frame_start, s.frame_end = 1, 30 * 6                      # 6 seconds
try: s.render.engine = 'BLENDER_EEVEE_NEXT'                 # the name in Blender 4.2 to 4.x
except TypeError: s.render.engine = 'BLENDER_EEVEE'         # the name in 5.x and before 4.2 (or 'CYCLES' when the style says so)
s.view_settings.view_transform = 'Standard'                 # flat, graphic styles; 'AgX' or 'Filmic' for lit, filmic ones
s.render.image_settings.file_format = 'PNG'
s.render.filepath = '//out/frames/f_'                       # relative to the saved .blend
cam = bpy.data.objects.new('Cam', bpy.data.cameras.new('Cam'))
s.collection.objects.link(cam); s.camera = cam
cam.data.lens, cam.data.sensor_width = 50, 36
```

- Seconds to frames: `frame = 1 + round(t * fps)`. Keep one helper and use it everywhere.
- Colour: 'Standard' keeps hex colours exact (flat, toon, pixel, paper looks). 'AgX' or 'Filmic' compress highlights
  for lit, cinematic looks and will shift flat colours: decide per style and never mix inside one video.
- Test frame: set `s.frame_current`, `bpy.ops.render.render(write_still=True)` with `s.render.filepath` pointing at
  a PNG, then open that PNG and look at it. A viewport screenshot shows layout, not the final look.
- Budget: time one frame at final settings, multiply by the frame count, and tell the user before starting. Lower
  samples before lowering resolution. EEVEE for speed, Cycles only where the style needs real light transport.
- After Blender: encode the PNG sequence (K7), then captions (K4) and sound (K5, K6) exactly as for the page route.

### K3. Voice and word timing

The voice comes first, because every cut and every caption is timed to spoken words.

1. Script: write `script.txt` exactly as it will be spoken. Numbers the way they are said ("nineteen sixty one",
   "five point five"), no stage directions, one sentence per line if a TTS will read it. Pace: shorts 180 to 210
   words a minute, explainers 150 to 170, essays 140 to 160 (the style file gives its own figure).
2. Voice, in this order of preference: the user's own recording; a local text-to-speech the machine already has (a
   local neural TTS, or the system voice: macOS `say -o voice.aiff "..."`, Windows SAPI); an online voice only if the
   user has one and asks for it. Speak one sentence per call and join the pieces with 0.2 to 0.3 s of silence, an
   8 ms fade on every piece, longer gaps (0.4 to 0.6 s) at paragraph breaks. Save `audio/voice.wav` (mono, 48 kHz).
3. Tighten only if it drags: a pause is audio under about -50 dB for 0.12 s or more; shorten each pause to 0.11 to
   0.20 s, never cut inside a word (find word tails at -60 dB, not at the speech threshold), 20 ms crossfade at every
   join. Skip this when the pacing is deliberate.
4. Word timing: `node TOOLS/captions.mjs my-video --audio audio/voice.wav --script script.txt`. It runs a local
   Whisper-style transcriber (whisper.cpp, whisper-ctranslate2, mlx_whisper or openai-whisper, whichever is
   installed), then lays the script's own spelling over the recognised times, so captions never show a mis-heard
   word. It prints the share of script words it matched: under 80 % means the wrong script or the wrong audio.
   (Proven before release with whisper-ctranslate2; the other three are wired the same way but were not run. If one
   fails on your machine, `--engine <name>` picks another, and `--words file.json` accepts timings made any other way.)
5. No transcriber installed: add `--estimate`. Timing is then spread over the spoken stretches of the audio by word
   length. Fine for a draft; say in the report that timing is estimated and re-time before publishing.
6. Open `words.json` and sanity check three places (start, middle, end) against the audio length. A word needs about
   0.12 s per syllable; a word of 0.02 s is a timing error.

Timing rules for the picture:

- A picture change lands on the stressed word it illustrates, entering 0.08 s (2 to 3 frames) before the word starts.
- One clause, one picture. Cut on the last word of the clause.
- Lists reveal item by item on their own words. Counters run for the length of their phrase.
- Never time from sentence blocks alone: always from word starts.

### K4. Captions

`captions.json` holds groups of words with times. Drawing them is the style's job (font, colour, position are in the
style file); the rules below are shared.

- Shorts (9:16) burn captions in. Long 16:9 explainers usually ship without burned captions plus the `captions.srt`
  file; burn only when asked.
- 1 to 3 words per caption for fast shorts, 2 to 5 for calmer ones (`--max-words`, `--max-chars`). One line. Shrink to
  fit 90 % of the width instead of wrapping.
- A caption appears with (or 2 to 3 frames before) its first word and holds until the next caption; it clears after a
  pause longer than about 0.7 s. No fades between captions; hard swaps read best.
- Highlight the word being spoken (colour or scale) only if the style does it; never animate every word differently.
- Safe band: captions sit between 62 % and 78 % of the height in 9:16 (platform buttons cover the bottom 18 %), and
  around 82 % to 88 % in 16:9. Nothing important is drawn under the caption band; reframe the shot, never move the
  captions.
- Minimum text height 26 px on a 1080-wide frame. Outline or plate behind the text on busy pictures.
- Punctuation alone is never a caption. Numbers are shown as digits ("11:58 PM") even though the voice file spells
  them out.
- Captions for a Blender render: either text objects keyed per caption, or simpler: render the film without captions,
  then make a caption-only page with the K1 harness on a pure green background and key it over the video with ffmpeg
  (`colorkey=0x00FF00:0.3:0.1` then `overlay`). Use solid shapes only on a keyed overlay.

### K5. Sound design

Sound is planned from the shot list, not sprinkled afterwards. Write `cues.json`:

```json
[ { "t": 1.20, "sfx": "whoosh", "gain": -12 },
  { "t": 1.20, "sfx": "pop",    "gain": -9 },
  { "t": 4.85, "sfx": "assets/sfx/door.wav", "gain": -8 } ]
```

Built-in sounds (synthesized by the mix tool, nothing to download): `pop`, `click`, `tick`, `blip`, `ding`, `thud`,
`whoosh`, `riser`. `t` is the moment of the picture event: a whoosh peaks at `t`, a riser ends at `t`, every other
sound starts at `t`. Any other name is a path to an audio file inside the project (CC0 packs are the best source;
record author, licence and source of every file in `assets/credits.csv`).

Rules:

- Every effect belongs to something visible on that frame: an object lands (thud, click), text pops (pop), a wipe or
  whip pan (whoosh), a number counts (ticks), a reveal (riser into ding). Never an effect on a plain cut or on a caption.
- Density: 3 to 5 effects in the first 5 to 8 seconds, then about one every 3 to 5 seconds (12 to 20 a minute). Busy is
  more than 8 in 5 seconds. Never the same sound twice within 1.5 s (tick series excepted).
- Levels relative to the voice: impacts about 10 dB under, pops and whooshes about 15 under, soft ticks about 20
  under. If an effect is noticed more than the picture event, it is too loud.
- Music: none unless the user asks or the style file says so. One bed per video or per act, no vocals, low and
  steady; it must never fight the voice. Silence at the darkest or most important moment is a tool.
- You cannot hear the mix. Check it by numbers (K6) and by a spectrum picture when in doubt:
  `ffmpeg -i out/mix.m4a -lavfi showspectrumpic=s=1600x600 out/spectrum.png` (thin horizontal lines above 1 kHz are a
  whine; repeating bright columns that are not on cuts are hissy swells).

### K6. Mix

```
node TOOLS/mix.mjs my-video --voice audio/voice.wav --music audio/music.mp3 --cues cues.json --dur 40
node TOOLS/mix.mjs my-video --voice audio/voice.wav --cues cues.json --mux out/video.mp4     # also writes out/final.mp4
```

What it does: the voice is left untouched; the music is levelled, lowered (`--music-gain`, default -14 dB), ducked
under the voice (`--duck`, default ratio 4, 80 ms attack, 900 ms release) and faded in and out; effects are placed on
their cues; the sum is measured and brought to the target loudness in two passes with a true-peak limit.

| Target | `--lufs` | `--tp` | Use for |
|---|---|---|---|
| Shorts | -14 (default) | -1.5 | 9:16 shorts and anything for phones |
| Long-form | -16 | -1.5 | 16:9 explainers and films |

Checks: the tool prints integrated loudness and true peak; both must be within 0.5 of the target. Voice over bed by
at least 12 dB while speaking (16 dB for calm explainers): if the bed is too present lower `--music-gain` by 2 to
4 dB, never touch the voice. `--dur` should equal the film length so sound and picture end together.

### K7. Encode and deliver

- Page route: `node TOOLS/render.mjs my-video --audio out/mix.m4a` writes `out/final.mp4` (H.264 High, yuv420p,
  CRF 16, AAC 192 kb/s 48 kHz, fast start). That file plays everywhere and uploads to every platform.
- Blender route: render PNG frames, then

```
ffmpeg -framerate 30 -i out/frames/f_%04d.png -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p -movflags +faststart out/video.mp4
node TOOLS/mix.mjs my-video --voice audio/voice.wav --cues cues.json --dur 40 --mux out/video.mp4
```

- Background Blender render that survives a closed session (macOS and Linux; on Windows use `start /b`):
  `nohup blender -b scene.blend -a > out/render.log 2>&1 &` . On macOS prefix with `caffeinate -i` so the computer
  stays awake. Check the first three frames before leaving it alone.
- Odd sizes break H.264: keep width and height even. 60 fps doubles render time and file size; use it only for fast
  camera moves or when asked.
- Verify the file, do not assume: `ffmpeg -i out/final.mp4` must show the expected duration, resolution, frame rate,
  one video and one audio stream.
- Deliver: `out/final.mp4`, `captions.srt`, `assets/credits.csv` if anything third-party was used, and the project
  folder path so the user can re-render.

### K8. Self-review

Claude checks its own pictures before the user sees anything.

1. One frame first (`preview.mjs --t`, or one Blender still) at the hero moment. Open the PNG and compare it against
   the style file's Fingerprint table, point by point: palette, line weight, framing, text size, caption band.
2. A sheet (`preview.mjs --sheet 12` or 24) for the whole film: every shot visible, nothing repeated by accident, no
   blank or half-built frame, captions inside the band on every tile.
3. The first frame and the last frame on their own: frame 0 must already be a finished picture (it is the thumbnail
   and the hook), and the last frame must not be a black or empty tail.
4. Motion: three consecutive frames around each fast move (`--times 2.00,2.03,2.07`). Look for popping, sliding feet,
   objects passing through each other.
5. Read every word on screen in the frames. Spelling mistakes hide in pictures.
6. Fix in this order: wrong content, layout and framing, timing to the words, look, polish. Two rounds of fixes that
   do not converge mean the shot is too complex: simplify it.
7. After the render, run the style's Ship check on the real file, not on previews.

---

# Part 3. The shipped engines

The engines folder holds the real style engines: for each style its runtime (engine code, characters, sets, props,
faces, fonts, sounds, vendored three.js), the engine's own skill folder (how to write scenes for it), a small sample
project, and shared asset libraries. They run in a headless browser page driven by `TOOLS/engine.mjs`. No app, no
account, no server besides a local page server that the tool starts and stops by itself.

### Find the engines

```
node TOOLS/engine.mjs where      # prints the engines folder, or says it is not found
node TOOLS/engine.mjs list       # the engines inside it
```

The tool looks in this order: the environment variable `ABHYUDAY_ENGINES`, the folder remembered by `setup`, the `pack`
folder inside this plugin, then a separately unzipped `abhyuday-3d-engines` folder in the home, Downloads, Documents or
Desktop folder. If the user unzipped the engines somewhere else, ask once where, then run
`node TOOLS/engine.mjs setup <that folder>`; it is remembered for every later session.

Not found and the user does not want to install them: build the style from its style file with Route A (three.js
page) or Route B (Blender). Say once that the shipped engine would be faster and closer to the look.

```
<engines folder>/
  host/               the page that loads an engine, a project's scenes and its word timeline
  engines/<id>/       engine.js, models.js, lib/, fonts/, vendor/ ... one folder per engine
  engine-skills/<name>/   SKILL.md + references (scene API, catalogue of cast and props, pitfalls) + scripts
  samples/<id>/       a 4 to 6 second project that renders as it is: the pattern to copy
  library/            reusable modules, recipes and recorded pitfalls
  packs/<name>/       standalone style packs with their own renderers
  voice-tools/        local voice and word-timing scripts (Python), optional
```

### The loop for a page engine

```
node TOOLS/engine.mjs new <engine> my-video --format vertical     # or landscape; copies the sample
#   write script.txt, make audio/voice.wav (K3)
node TOOLS/captions.mjs my-video --audio audio/voice.wav --script script.txt
node TOOLS/engine.mjs timeline my-video        # words.json -> audio/timeline.json, the engine's word cues
#   write scenes/*.js against the engine (read its skill folder first), list them in project.json "scenes", set "end"
node TOOLS/engine.mjs frame my-video --t 2.0 --scale 0.5          # one still -> out/frame_2.00.png
node TOOLS/engine.mjs sheet my-video --n 12                       # the whole film on one sheet
node TOOLS/engine.mjs check my-video --layout                     # every frame drawn once + the engine's layout pass
node TOOLS/engine.mjs events my-video                             # the scenes' sound events -> draft cues.engine.json
node TOOLS/mix.mjs my-video --voice audio/voice.wav --cues cues.json --dur <end>
node TOOLS/engine.mjs render my-video --audio out/mix.m4a         # -> out/final.mp4
```

A project is small because the engine files are served from the engines folder, never copied:

```
my-video/
  project.json          { "engine": "<id>", "title": "...", "scenes": ["s01_open", "s02_..."], "end": 42.5,
                          "settings": { "format": "vertical" | "landscape", "look": "...", ... } }
  scenes/s01_open.js    imports from '../engine.js' and '../models.js', declares shots
  audio/timeline.json   phrases with word times (made by `engine.mjs timeline`)
  audio/voice.wav       the narration
  assets/               pictures and other files the scenes load ("images" in project.json maps names to files)
  out/                  stills, sheets, the mix, final.mp4
```

Rules that hold for every page engine:

- Read the engine's own skill folder before writing a scene: `engine-skills/<name>/SKILL.md`, then
  `references/engine_api.md`, the catalogue file (cast, poses, props, places) and the pitfalls file. The style file in
  this skill gives the look and the prompts; the engine skill folder gives the exact scene API.
- Start from the sample: `samples/<id>/scenes/*.js` shows a correct, small scene for that engine.
- Times come from spoken words: scenes ask the timeline for the moment a word is said (each engine has a `cue` or
  `at` function). So `audio/timeline.json` must exist and contain the words the scenes ask for, in order.
- `"end"` in `project.json` is the film length in seconds: the last word's end plus a short tail (0.3 to 0.6 s).
- The 9:16 format is spelled `vertical` for most engines and `portrait` for the flat engine; `engine.mjs new --format`
  writes the right word. `landscape` is 16:9 everywhere.
- The engine draws its own captions from the timeline when its settings turn them on. Do not add a second caption
  layer on top.
- `engine.mjs render` uses the engine's own encoder inside the page (fast, hardware where available) and ffmpeg only
  joins picture and sound. If an export stops, run `check` first: a shot that throws stops the encoder.

### What the engine skill folders mention that you do not have

The engine skill folders were written for a desktop app that wrapped these engines. They name app tools and app
steps. Nothing is missing; use these instead:

| The engine docs say | Use |
|---|---|
| "render frames", "check the preview", stills, motion strips | `engine.mjs frame --t` (several times 1/30 s apart for motion), `engine.mjs sheet` |
| "list shots", project info | `engine.mjs info` |
| "check layout" | `engine.mjs check --layout` |
| the export, the render queue | `engine.mjs render` |
| voiceover step, "clean audio", "time words", the timeline being "ready" | K3: your voice file, `captions.mjs`, then `engine.mjs timeline` |
| the sound design step, `scripts/sound_design.py`, beds, the event pass | `engine.mjs events` for the draft cues, then `mix.mjs` (K5, K6). The Python sound scripts in the skill folders also work if Python with numpy and scipy is installed; they are optional |
| image generation or sprite generation tools | Optional, and never required. Free path: public-domain pictures with credits, pictures drawn in code, and the seed sprites that ship with the engine. The style file says exactly how |
| web image tools, model and terrain fetch scripts | The scripts in the engine skill folder run on their own (Python); they use free public sources and record credits |
| library tools (modules, recipes, pitfalls) | Read the files in `library/` directly |
| project settings panels, looks, sliders | The `"settings"` object in `project.json`; the engine card in the style file lists the keys |
| character maker, asset uploads | Write the character or asset entries by hand as the engine card describes |
| editor steps ("click", "open the panel"), accounts, plans | Ignore: there is no app |

The same list by the tool names that appear in the engine documents:

| Name in the engine docs | Here |
|---|---|
| `render_frames`, `check_preview` | `engine.mjs frame`, `engine.mjs sheet` |
| `check_layout` | `engine.mjs check --layout` |
| `list_shots` | `engine.mjs info` |
| `narration` | read `script.txt` and `audio/script_timed.txt` (written by `engine.mjs timeline`) |
| `get_selection` | does not apply (it read the app editor's selection) |
| `web_image` | find a public-domain or openly licensed picture yourself, save it under `assets/`, record the credit |
| `make_image`, `make_sprites` | optional: an image generator if the user has one connected; otherwise the free path in the style file |
| `remember_rule` | write the rule into a `NOTES.md` in the project so the next session reads it |

Any other tool name in an engine document (prop viewers, target painters, texture makers and the like) was an app
convenience. Build the thing in a scene and look at it with `engine.mjs frame`; skip steps that need a paid service.

### The engines

| Engine id | Style file | Engine skill folder | Notes |
|---|---|---|---|
| `pixel` | pixel-art-explainer | `pixel-explainer-video` | 16:9 |
| `newspaper-collage` | newspaper-collage | `newspaper-collage-video` | pictures come from you (public-domain cut-outs or code-drawn art) |
| `flat` | flat-explainer | `flat-explainer-video` | its 9:16 word is `portrait` |
| `stickman` | ms-paint-stick-figures | `stickman-explainer` | ships seed sprites; more people need drawing in code or your own sprites |
| `recon` | 3d-reconstruction | `recon-reconstruction` | two looks; map, terrain and model fetch scripts are optional |
| `lowpoly` | low-poly-shorts | `lowpoly-shorts` | large asset library (characters, animation clips, sets, props, sounds) |
| `toon` | 3d-cartoon-shorts-threejs | `toon-shorts` | cartoon cast, painted faces, dressed sets |
| `stickstory` | stick-stories | `stickstory-videos` | silhouette cast, layered sets |
| `paper-editorial` | editorial-paper-collage | `paper-editorial-video` | boards, halftone pictures, text animators |
| `roblox` | roblox-style-story-shorts | `roblox-story-shorts` | brings its own page: the same commands work, `check` does not apply |
| `starter` | (none) | `starter-style` | a plain base engine for building a new look of your own |
| `toon-blender` | 3d-cartoon-shorts-blender | `blender-toon-shorts` | optional Blender pack, runs in Blender: see below |

Each style file has a section "Route 0: the shipped engine" with that engine's settings, reading order and limits.

### The Blender cartoon engine

It is a separate, optional download (large) and runs in Blender, not in the page host.

```
node TOOLS/blender-engine.mjs setup <the unzipped abhyuday-3d-blender-pack folder>    # once
node TOOLS/blender-engine.mjs where          # shows the engine, the Blender and the Python it found
node TOOLS/engine.mjs new toon-blender my-video
node TOOLS/blender-engine.mjs frame my-video --t 1.5 --scale 0.5 --samples 16
node TOOLS/blender-engine.mjs check my-video
node TOOLS/blender-engine.mjs render my-video --audio out/mix.m4a
```

It needs Blender 5.x (the engine sets options that 4.x does not have) and a Python 3 with Pillow for the face
drawings. Pass `--blender <path>` or set `ABHYUDAY_BLENDER` when Blender is not in the usual place. With a Blender MCP
connection the same engine scripts can be executed inside the open Blender in small blocks; the engine card in the
Blender cartoon style file gives the order. Renders are slow compared with the page engines: do the test frame at
half scale and low samples, time it, and say how long the full film will take before starting.

### The standalone packs

Four styles and one editing kit come as complete packs with their own template project and render scripts:
`packs/ps1-lowpoly-video`, `packs/ps1-shorts`, `packs/handdrawn-animator`, `packs/editorial-mind-reel`,
`packs/smooth-recut` (plus `packs/pixel-explainer-video`, a self-contained edition of the pixel engine). Read the
pack's own SKILL.md and follow its setup section: most need `npm install` inside their template folder (puppeteer or a
canvas library) and ffmpeg. Their documents may name the same app steps as above; the same replacements apply. The
voice, caption and mix tools of this skill work with every pack.

### Honesty about what was run

Before release, each page engine (`flat`, `toon`, `lowpoly`, `pixel`, `roblox`, `stickstory`, `starter`,
`paper-editorial`, `stickman`, `newspaper-collage`, `recon`) rendered its sample through `engine.mjs` on a Mac with
no app present. The Blender cartoon runner and the standalone packs were packaged from working sources but were not
run again through these tools: expect one extra round of fixes on the first run, and tell the user so if they ask
how sure the result is.

---

# Part 4. Style chapters

## S01. Pixel art explainer

Real 3D dioramas rendered tiny (640x360, 480x270 or 320x180), snapped to a fixed palette, outlined and dithered, then upscaled with hard pixels to 1920x1080. A smooth retro-font HUD (headings, stats, labels, photo cards) sits on top at full resolution. Every animation lands on a spoken word. Good for history-of-tech, "how it works" and science explainers from 40 s to 15 min, 16:9. Real things named in the voiceover (a person, a machine, a place) appear as real public-domain or CC photos; concepts are built as 3D dioramas.

**Best route:** three.js (palette snapping, dithered fog, outline and HUD all live in one deterministic page, and renders run 5 to 15x faster than realtime on a GPU).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 16:9 only |
| Master resolution | 1920x1080, 30 fps |
| Internal art resolution | Hi-Bit look: 640x360 (upscale x3). Default: 480x270 (x4). Legacy 16-colour look: 320x180 (x6). 1920 must divide by the art width |
| HUD space | Laid out in 320x180 "art units", drawn at x6 on the 1080p layer (1 unit = 6 px) so text stays smooth |
| Palette, 16-colour look | bg/ink #1a1c2c, plum #5d275d, red #b13e53, orange #ef7d57, yellow #ffcd75, lime #a7f070, green #38b764, teal #257179, navy #29366f, blue #3b5dc9, sky #41a6f6, cyan #73eff7, white #f4f4f4, silver #94b0c2, slate #566c86, dark #333c57 |
| Palette, Hi-Bit look | about 100 colours (99) built as 5-step ramps [deep, shadow, mid, lit, top]. Examples: blue #141d4a #29366f #3b5dc9 #5b8ff0 #8ec5ff; red #2a1028 #5d275d #b13e53 #e05a5a #ff8a7a; orange #5d275d #b13e53 #ef7d57 #ff9e6b #ffcd75; yellow #8a4a22 #d9822b #ffcd75 #ffe7a8 #fff6dc; green #12303a #1d5e44 #38b764 #6fd36a #a7f070; teal #12303a #1e4f63 #257179 #2e9a7f #4fc78d; cyan #1e4f63 #257179 #2fa3b0 #73eff7 #c8fbff; grey #1a1c2c #333c57 #566c86 #94b0c2 #c3d2dd; white #566c86 #94b0c2 #c3d2dd #e6edf2 #ffffff; skin #4a2c1e #8a5235 #c47f5a #e8a87c #f8d0ac; wood #2a1a14 #4a2c1e #6e4128 #9a5f38 #c4864f; sand #6e4128 #b0703c #d9a066 #eec691 #fff0c8; concrete #3a3d47 #5b5f6b #80848f #a9adb5 #d0d3d8; asphalt #0d0f1a #14161f #22252f #30343f #454a57; purple #1f1a3f #3d2a6f #6447a8 #8f6fd8 #c2a8ff; neonPink #5d275d #b02a8a #ff3ea5 #ff8fd0 #ffe0f2; neonCyan #0e3a4a #0f7a8c #19d3e8 #8ff6ff #e6ffff; gold #5a3a12 #9a6a1c #d9a62a #f5d25a #fff2b0; metal #262b40 #454a57 #80848f #c3d2dd #e6edf2. Deepest ink #0d0f1a |
| Colour roles | Fix per video in the storyboard, e.g. blue = data/positive, red/orange = limits/errors, yellow = active signal, lime = success, cyan = machine work |
| Shading | No smooth lighting. Each surface picks a ramp step by its angle to the key light: 3 steps (16-colour) or 5 steps (Hi-Bit). Step edges dithered over a narrow band (about 8% of the light range) |
| Key light | Directional from upper-left-front, direction (-0.5, 1, 0.7) normalised. One per shot, changeable per shot |
| Shadows | Cast, from a 4096 px shadow map, 4-tap PCF, penumbra dithered. A shadowed pixel drops 2 ramp steps (Hi-Bit) or 1 step (16-colour) |
| Outline | 1 art pixel (3 px at 1080p for 640 art), colour #1a1c2c, from depth edges plus object-ID edges. Outlines dissolve with fog so distance reads |
| Rim light | Edge pixels facing the light get the next-lighter palette entry (1 px) |
| Sky | Dithered gradient. 16-colour: 2 colours, band near the horizon (from 42% to 64% of frame height). Hi-Bit: up to 4 stops top to horizon. Day navy to sky, sunset plum to orange, night bg to navy |
| Fog | Linear to the horizon colour, default near 30, far 80 units; ordered-dithered (pure palette, never blended). Raise far beyond the farthest important object (115 fixed a flat mountain range) |
| Dither | 4x4 Bayer everywhere a gradient would be: shading steps, shadow edge, fog, transparency (dithered discard), sky |
| Post | Vignette 0.35, dither noise 0.05 limited to gradients and edges, palette snap last. No bloom, no chroma, no grain, no shake |
| Camera | FOV 40 deg vertical (about 33 mm on full frame). Automatic slow push: FOV shrinks 4% across each shot. Max turn speed 24 deg/s, any move at least 0.8 s, a push at least 2.5 s |
| Scale | 1 unit = 1 m; a person about 1.7 (legacy scenes used 0.5); a building 3 to 30; a giant 8 |
| Shot length | 3 to 8 s in long videos, 4 to 15 s for a mechanism; about 4 to 6 shots per minute |
| Transitions | 0.42 s dithered (dither dissolve, diagonal dithered wipe, iris, pixelate up to 12x, glitch for chapter openings); chapter transitions 0.5 s |
| Fonts | Headings Orbitron 700 to 900; body Share Tech Mono 400 (both open licence; any similar geometric display + monospace pair). No pixel fonts |

### Cast

- This style is diorama-first: the "characters" are machines, buildings, vehicles and objects. People appear as small articulated figures doing one clear action (walk in, hold a phone, point at a diagram, celebrate).
- Person, Hi-Bit scale: 1.7 units tall. Head box 0.22, torso 0.45x0.55x0.25, upper arm and forearm 0.28 each, thigh and shin 0.42 each, hands 0.08 cubes. Ramps: skin, hair, denim or one clothing ramp, rubber shoes. 4 to 8 parts min, pivots at shoulder, elbow, hip, knee.
- Faces at this resolution are 2 dark pixels for eyes; no mouths unless the shot is a close-up. Expression comes from pose (shrug, point, arms up).
- Machines and creatures: silhouette first (antenna, horns, cape, tail), then 2 to 3 material zones (stone vs metal vs glow), then glowing eyes or LEDs in cyan or yellow (unlit, full bright) as the focal point.
- Hardware: chips with pins and a die, boards with traces and moving data pulses, labels as HUD tags anchored to the 3D point.
- Real people: never modelled as a likeness. Use a real photo (Wikimedia Commons, credited) or a plain name card (name + role) when no free photo exists.
- Never: smooth-shaded Lambert or Standard materials (they dither into grey mush after palette snap), hex colours outside the palette, characters standing in for a real person's face, a hand that floats away from what it holds.

### Stages

- Every shot is a small set: a ground plane with detail, the subject in the middle 60% of the frame, a dithered sky or a dark backdrop, and fog to separate foreground from distance.
- Ground planes: use a dark ramp for large areas (grass navy/teal/green, not lime tops; asphalt; concrete). Bright tops over large faces glare.
- Scatter detail: 30 to 120 rocks, tufts, trees (3 seeded variants) per outdoor set; buildings get a shopfront band, awning, mixed lit windows (warm plus a few cyan, unlit material), cornice and rooftop clutter (AC box, water tank, antenna).
- Kit sets worth building once and reusing: city block, highway, beach, hills, room, office, lab, chip macro, server aisle, phone macro, stage, grid floor (for "hero object on a plinth" shots). Each returns named stand spots and 2 to 3 camera spots.
- Light per chapter: day, sunset, night (unlit windows and neon), interior, dramatic. Change light between chapters so a long video never feels samey.
- Screens are never black unless the narration says "off": put a picture, code text or a boot screen on them.
- Flat diagram shots (a graph, a timeline) may switch shadows and outline off.

### Motion law

- Key visual lands ON the spoken word (the word's start time), supporting text 0.2 to 0.5 s later, and leaves when the narration moves on.
- Fades 0.3 s in, 0.25 s out. Pops: scale 0.9 to 1.0 with ease-out over 0.35 s.
- Inside a long shot, something changes every 2 to 4 s (an element lands, a label appears, the camera moves) while the set stays the same.
- Easing: smoothstep for moves, cubic ease-out for counters and pops. Counters count up to the spoken number and land on it.
- Camera: slow orbit of a few degrees, dolly in when the narration focuses, crane up to reveal scale, drop to "player view". All moves start and end at rest, max 24 deg/s, pushes at least 2.5 s, plus the automatic 4% FOV push per shot.
- Things build (pop in staggered 0.08 to 0.15 s apart, draw on, fill up), flow (pulses along paths), transform (random to sorted, ghost to solid).
- Cut on sentence starts. Every shot has something to look at from frame 1 (the transition shows the first frames).
- Banned: camera shake, zoom punches, white flashes, chromatic aberration, red stamp or verdict overlays ("DENIED", "CASE CLOSED"), any on-screen notice that the voice is synthetic, cutting faster than a shot can be read.

### Words on screen

- No burned-in subtitles in this style by default: deliver `captions.json` converted to an .srt beside the mp4. Burned captions fought the HUD and were judged disruptive. If the user insists, use K4 with Share Tech Mono 44 px, white #f4f4f4 with a 6 px #1a1c2c outline, at 86% of height, max 4 words.
- Headline: Orbitron 700, 8 to 16 units (48 to 96 px), white, outline stroke width 0.3x font size in #1a1c2c. Headlines "decode in": 0.4 s of scrambled glyphs resolving left to right while rising 3 units. Dimmed or static headlines skip the scramble.
- Body and labels: Share Tech Mono 6 to 7 units (36 to 42 px), white or silver #94b0c2. Never below 4.4 units (26 px).
- Big numbers: Orbitron 900, 16 to 24 units, unit text at 0.45x size in Share Tech Mono, coloured by role.
- 3D-anchored tags: a thin silver line (0.5 unit) from the object to a label 14 units above.
- Safe margins: 18 units (108 px) left and right, 26 units (156 px) top, keep text above y = 165 units (990 px). Keep x < 110, y < 24 units free for the chapter tag.
- One headline plus at most 2 to 3 supporting lines. Text never overlaps text, a card or the 3D focal point; text holds at least 1.5 s after it settles.
- Chapter opening: letterbox bars slam in to 22 units (132 px) over 0.3 s, a full-width band sweeps in, chapter number plus title (Orbitron 900, 9 units) and subtitle (6 units, silver); everything leaves at 1.6 to 2.1 s; a small corner tag stays for the rest of the chapter. Under 45 s: no chapters. Under 2 min: 0 to 2.
- Photo cards: box art 44 units wide, screenshots 90 to 120, portraits 60 to 85, logos 24 to 40 (on white for dark marks). Frame: 1.2 unit #1a1c2c outer stroke plus 0.4 unit silver inner stroke. Label 5.5 units white, credit line 4.6 units silver ("photo: Author, CC BY-SA 4.0"). Cards are true colour, not palette-snapped.
- Full-screen b-roll for anything real the voice names: the photo fills the frame with a slow Ken Burns move (zoom 1.0 to 1.15), fine scanlines, lower-third label at the bottom (title 7 units Orbitron, credit 4.8 units). A source image under about 900 px wide is redrawn in the palette at art resolution (never a blurry upscale); a portrait image stands as a poster over a dark pixelated copy of itself, offset left or right so a stat fits beside it. At least one b-roll every 30 to 45 s when the script names real things.

### Sound

- Voice: one calm explainer narrator, 150 to 170 wpm. Long uniform pauses in synthetic voiceovers get tightened to 110 to 200 ms (cut only silence, 20 ms equal-power crossfades, never inside a word); keep pauses if the pacing is deliberate.
- Bed per section, crossfaded over 2.5 s, covering 0 to the end with no gap: soft pad (root 49 to 82 Hz, a different root per section) for intro and diagrams; hum for hardware; city traffic; wind for open land; ocean; room tone plus soft typing for offices; crackle for fire; space drone for vastness. Bed level -29 to -32 dBFS RMS before mixing.
- SFX map: every cut = whoosh at -29 dB peaking at the cut; chapter opening = riser plus thud at -24 dB; photo card = tick at -30 dB; accent on a key number = ding (soft chime) at -30 dB, at most one per 1.5 s; elements popping in = blip at about -32 dB.
- Music: optional, under the bed, never melodic over speech. Voice must sit at least 16 dB above the bed while speaking (duck 4 to 5 dB). Loudness about -16 to -14 LUFS, true peak at most -1 dB.
- You cannot listen: make a spectrogram of a busy 40 s (ffmpeg `showspectrumpic`) and look for thin lines above 1 kHz (whine) or repeated broadband columns that are not cuts (hiss pulses). Tell the user which timestamps to check by ear.

### Route 0: the shipped engine

This style ships with its own engine: `pixel` (runtime in `engines/pixel/` of the engines folder, its own skill folder in `engine-skills/pixel-explainer-video/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in this file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new pixel my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `pixel` (3D pixel art with a retro HUD, 16:9 only; runs on the host page: `engine.mjs frame / sheet /
check / render` all work). Sample: `samples/pixel`. Long reference project: `engine-skills/pixel-explainer-video/examples/ps2`.

**project.json settings that matter**
- `format`: `landscape` (the output is always 1920 x 1080; the HUD is drawn in 320 x 180 units).
- The Hi-Bit look (use it for new videos): `"art": { "width": 640, "height": 360 }, "color": { "palette": "hibit" }`
  (about 100 colours, five shading steps, four-stop skies). Without these you get the legacy 480 x 270, 16-colour look.
- Optional: `outline` (depth, rim, objectId, color), `shadows` (enabled, mapSize), `post` (dither, vignette),
  `transitions` (duration, chapterDuration, pixelateMax), `camera` (fov, push), `brand.color`, `palette` overrides.
- `timeline`: `"audio/timeline.json"`. `images`: `{ key: file }` under `assets/` for `card()` and `brollShot()`.

**Read first (paths in the pack)**
1. `engine-skills/pixel-explainer-video/references/hibit.md` (the v10 look, lib/ kits, b-roll, the layout rules: wins over older advice)
2. `engine-skills/pixel-explainer-video/references/engine_api.md` (shot, cue, S, HUD drawing, cards)
3. The headers of `engines/pixel/lib/sets.js`, `camera.js`, `anim.js`, `props.js` (import them as `'../lib/<file>.js'`)
4. `engine-skills/pixel-explainer-video/references/style_guide.md`, `scene_design.md`, `qa_checklist.md`

**Scene shape:** `shot({ t0, chapter, build(S), update(st, t, S), draw(st, t, S) })`. Times come from
`cue('words', near)`. Set and light from a kit (`citySet(S, { time: 'sunset' })`), people from `person2()` with
`walkTo()` / `pose()`, the camera from `camera(S).move('follow', {...})` with `cam.update(t)` LAST in update.

**App-only steps in the skill docs, and what to use instead**
- `scripts/setup.py`, `init_project.py`, `audio_prep.py`, `transcribe.py`, `align.py`: use `captions.mjs` on the voice,
  then `engine.mjs timeline <dir>` for `audio/timeline.json`.
- `render.mjs <project> stills` + `scripts/sheet.py`: `engine.mjs frame --times a,b,c --scale 0.5` and `engine.mjs sheet`.
- `render.mjs <project> video` / `serve`: `engine.mjs render <dir>` (add `--audio out/mix.m4a`). No live preview server.
- `check_layout`: `node TOOLS/engine.mjs check <dir> --layout` runs the engine's own layout pass and prints its findings
  (cut-off text, overlaps, hidden faces and so on). Still look at a still of every shot.
- Sound events: `node TOOLS/engine.mjs events <dir>` writes what the scenes scheduled to `out/events.json` and a draft
  `cues.engine.json` already mapped to the built-in sounds of `mix.mjs`; review it, then use it as `cues.json`.
- `fetch_images.py` (Wikipedia / Commons): fetch images yourself, check the licence, put them in `assets/`, list them
  in `project.json` `images`. Thumbnails (a paid connector): skip.
- Sound design (`render.mjs events`, `beds.json`, `sound_design.py`, `mix.py`): the shot starts and `st.hits` are the
  accent times; write `cues.json` from them and run `mix.mjs` (`--lufs -16` for 16:9 films). No burned-in captions:
  this style never draws them (`captions.srt` from `captions.mjs` is for the upload).

**Limits hit**
- `camera.follow` at size `FS` with the default side looked down at the pavement; `size: 'WS', side: -60, pitch: 3`
  shows the walker against the street.
- None of the engine's files were missing (its own Orbitron and Share Tech Mono fonts load).

### Route A: three.js

1. Make the project: `node TOOLS/new.mjs my-video --size 1920x1080 --fps 30 --dur 60`. Put the voice at `my-video/audio/voice.wav`, fonts (Orbitron, Share Tech Mono .woff2) and credited photos in `my-video/assets/`.
2. Words: `node TOOLS/captions.mjs my-video --audio audio/voice.wav --script script.txt --max-words 3`. Proofread the script first and write numbers and units as spoken ("four megahertz") so alignment matches. In `shots.js`, `fetch('words.json')` inside `FILM.ready` and write a `cue(word, near)` helper that returns the start time of the occurrence of `word` nearest to `near` seconds; log a warning on a miss and fall back to `near`.
3. Renderer: `new THREE.WebGLRenderer({ canvas: filmCanvas, antialias: false, preserveDrawingBuffer: true })`, `THREE.ColorManagement.enabled = false`, `renderer.outputColorSpace = THREE.LinearSRGBColorSpace` so every hex is a literal sRGB value. Art target: `new THREE.WebGLRenderTarget(640, 360, { minFilter: NearestFilter, magFilter: NearestFilter, depthTexture })`. Second small target for object IDs (render the scene again with a flat ID colour per mesh) for clean outlines between touching objects.
4. Materials: one ShaderMaterial for all 3D ("ramp material") with uniforms ramp colours c0..c4, light direction, fog near/far/colour, shadow map, opacity. Shading picks a ramp step from N.L; dither between steps; fog and opacity use Bayer thresholds, never blending. Emissive things (screens, LEDs, lit windows) use a flag that returns the top colour unlit. Pictures on 3D screens may use MeshBasicMaterial; the final palette snap pulls them into the look.
5. Geometry: boxes and low-segment cylinders, flat normals. `BoxGeometry` with `toNonIndexed()` and `computeVertexNormals()` gives the faceted read. Name every object, tag animatable parts.
6. Shadows: own depth pass from an orthographic light camera 120 units back along the light direction, near 1, far 260, map 4096. Shadow test with a 0.0015 bias and 4 taps 1/2048 apart; if more than (Bayer x 0.98) of taps are shadowed, drop 2 ramp steps.
7. Post pass (full-screen quad, art resolution), in this order: sky fill where depth = far (dithered stops); outline where a neighbour pixel is nearer by a depth threshold or has another object ID, colour #1a1c2c, faded by fog distance; rim (edge pixels facing the light get the next-lighter palette entry); vignette 0.35 with dither 0.05; palette snap (nearest palette entry in RGB). Then the shot transition (dither dissolve at 0.42 s).
8. Upscale: draw the art target onto the 1920x1080 `film` canvas with a full-screen quad sampling with NearestFilter, or `ctx.imageSmoothingEnabled = false` on a 2D copy. Integer scale only (x3 for 640).
9. HUD: a 1920x1080 2D canvas stacked over `film`, cleared each frame, `ctx.scale(6, 6)` so you lay out in 320x180 units. Load fonts with `document.fonts.load('700 48px Orbitron')` in `FILM.ready`. Photo cards and b-roll draw here in true colour.
10. Shots: an array of `{ t0, build(), update(st, t), draw(st, t) }`. `renderAt(t)` finds the shot, builds it once (dispose the previous), runs update and draw with local time, applies FOV push `fov = 40 * (1 - 0.04 * smoothstep(progress))`. Seeded PRNG only. Preview with `node TOOLS/preview.mjs my-video --t 2.0` and `--sheet 12`.
11. Mix and render: write `cues.json` from your shot list (whoosh at every t0, tick at every card, ding on accents, thud plus riser at chapter openings), `node TOOLS/mix.mjs my-video --voice audio/voice.wav --music audio/bed.mp3 --cues cues.json`, then `node TOOLS/render.mjs my-video --audio out/mix.m4a` (draft with `--scale 0.5`, parts with `--from/--to`).

Ramp shading fragment (illustrative, write your own variant):

```js
const rampFrag = /* glsl */`
uniform vec3 c0, c1, c2, c3, c4, fogColor; uniform vec3 lightDir;
uniform float fogNear, fogFar, unlit;
varying vec3 vN; varying float vDepth;
float bayer2(vec2 p){ p = mod(floor(p), 2.0); return p.x * 2.0 + p.y * 3.0 - 4.0 * p.x * p.y; }
float bayer4(vec2 p){ return (4.0 * bayer2(p) + bayer2(floor(p * 0.5))) / 16.0 + 1.0 / 32.0; }
void main(){
  float d = max(dot(normalize(vN), normalize(lightDir)), 0.0);
  float e = d + (bayer4(gl_FragCoord.xy) - 0.5) * 0.08;   // dithered step edges
  vec3 c = e < 0.12 ? c0 : e < 0.35 ? c1 : e < 0.6 ? c2 : e < 0.85 ? c3 : c4;
  if (unlit > 0.5) c = c4;
  float f = smoothstep(fogNear, fogFar, vDepth);
  if (f > bayer4(gl_FragCoord.xy + 1.0)) c = fogColor;     // dithered fog, pure palette
  gl_FragColor = vec4(c, 1.0);
}`;
```

Palette snap at the end of the post pass (illustrative):

```js
const snapGLSL = (n) => /* glsl */`
uniform vec3 pal[${n}];
vec3 snapToPalette(vec3 c){
  vec3 best = pal[0]; float bd = 1e9;
  for (int i = 0; i < ${n}; i++){ vec3 d = c - pal[i]; float k = dot(d, d);
    if (k < bd){ bd = k; best = pal[i]; } }
  return best; }`;
// pal = the 16 hex values (or all Hi-Bit ramp entries, about 99) as THREE.Vector3 in 0..1
```

HUD headline with decode-in (illustrative):

```js
function headline(ctx, str, x, y, t, t0, size = 12) {
  const k = Math.min(Math.max((t - t0) / 0.4, 0), 1), n = Math.floor(k * str.length);
  const G = 'ABCDEFGHKMNPRSTUVXZ0123456789#%';
  let s = ''; for (let i = 0; i < str.length; i++)
    s += i < n || str[i] === ' ' ? str[i] : G[Math.floor(hash01(i * 13 + Math.floor(t * 30)) * G.length)];
  ctx.globalAlpha = k; ctx.font = `700 ${size}px Orbitron`; ctx.textAlign = 'center';
  ctx.lineWidth = size * 0.3; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1a1c2c';
  const yy = y + 3 * (1 - k);
  ctx.strokeText(s, x, yy); ctx.fillStyle = '#f4f4f4'; ctx.fillText(s, x, yy); ctx.globalAlpha = 1;
}
// hash01(n) = a seeded hash in 0..1 (pure function, no Math.random)
```

### Route B: Blender MCP

Blender is a fair fit for the 3D layer (sets, shadows, outlines, toon steps) and a poor fit for the HUD, decode-in headlines, photo cards and word-synced keys. Use it when the user wants to hand-edit the dioramas afterwards; do the palette snap and HUD after the Blender render.

1. Scene: `scene.render.engine = 'BLENDER_EEVEE_NEXT'` (named 'BLENDER_EEVEE' in 4.1 and earlier and again in 5.x; check the name in your version). EEVEE because toon steps and Freestyle are fast there and Cycles noise ruins flat ramps.
2. Resolution 640x360, `resolution_percentage = 100`, fps 30. `scene.render.filter_size = 0.0` (no anti-alias blur; edges stay hard). Disable bloom/ambient occlusion/motion blur.
3. Colour management: view transform "Standard", look None, exposure 0, gamma 1. AgX or Filmic shift every palette hex; Standard keeps them literal.
4. Camera: `sensor_fit = 'VERTICAL'`, `sensor_height = 24`, lens 33 mm (2 x atan(12/33) = 40 deg vertical). Animate a 4% lens increase (33 to 34.4 mm, Bezier ease in and out) across each shot for the push.
5. Key light: Sun, strength 3.0, colour #ffffff, rotation pointing along (0.5, -1, -0.7), angle 0.5 deg (hard shadow). World colour = the horizon colour of the sky, strength 0.3.
6. Materials: Principled is wrong here. Use Diffuse BSDF > Shader to RGB > Color Ramp with interpolation Constant and 5 stops at 0.0, 0.12, 0.35, 0.6, 0.85 filled with the ramp hexes (deep to top) > Material Output. Emissive parts: Emission strength 1.0 with the top colour.
7. Outline: Freestyle on, line thickness 1.0 px (at 640 wide = 3 px at 1080p), colour #1a1c2c, edge types Silhouette, Border, Crease (crease angle 134 deg), Material boundary.
8. Sky: a large inverted sphere with an Emission material driven by a Gradient Texture (Z) through a Constant Color Ramp (2 to 4 stops), plus the post palette snap to dither it.
9. Fog: Mist pass (start 30, depth 50) mixed toward the horizon colour in the compositor, then palette snap dithers it.
10. Render to PNG sequence (RGB, 8 bit, compression 15). Palette and upscale with ffmpeg: build `palette.png` (one pixel per palette colour), then `ffmpeg -framerate 30 -i f%04d.png -i palette.png -lavfi "paletteuse=dither=bayer:bayer_scale=2,scale=1920:1080:flags=neighbor" -c:v libx264 -crf 14 -pix_fmt yuv420p body.mp4`.
11. HUD and words: burn headlines, stats and photo cards with the overlay page from K4 over `body.mp4` (or Blender text objects with Orbitron, only for a few static titles). Then `node TOOLS/mix.mjs my-video --voice audio/voice.wav --cues cues.json --mux body.mp4`.

Toon ramp material (illustrative):

```python
import bpy
def ramp_mat(name, hexes):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    d = nt.nodes.new('ShaderNodeBsdfDiffuse')
    s2r = nt.nodes.new('ShaderNodeShaderToRGB')
    cr = nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.interpolation = 'CONSTANT'
    stops = [0.0, 0.12, 0.35, 0.6, 0.85]
    while len(cr.color_ramp.elements) < len(stops): cr.color_ramp.elements.new(0.5)
    lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    for el, p, h in zip(cr.color_ramp.elements, stops, hexes):
        el.position = p
        el.color = [lin(int(h[i:i+2], 16) / 255) for i in (1, 3, 5)] + [1]
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(d.outputs[0], s2r.inputs[0]); nt.links.new(s2r.outputs[0], cr.inputs[0])
    nt.links.new(cr.outputs[0], out.inputs[0]); return m
ramp_mat('blue5', ['#141d4a', '#29366f', '#3b5dc9', '#5b8ff0', '#8ec5ff'])
```

Ramp colours set from Python are linear values, hence the sRGB-to-linear conversion above (hex typed into the UI picker is converted for you). With view transform Standard the render then shows the exact hex: verify one rendered pixel per ramp.

### Which route when

three.js is better for this style: palette snap, dithered fog/shadows, outlines, HUD decode-ins, photo cards and word cues are all one deterministic page, and renders are faster than realtime. Pick Blender only when the user wants editable .blend dioramas or is reusing an existing Blender model; budget extra time for the ffmpeg palette pass and the separate HUD overlay, and expect less exact dithering.

### Shot cards

#### P01 Lighthouse lens explainer
- Makes: a complete 60 s pixel art explainer video with voiceover, HUD and sound
- Route: three.js
- Settings: 1920x1080, 30 fps, 60 s, art 640x360 upscaled x3, about 100-colour 5-step palette, outline + rim + dithered fog, no burned captions

~~~text
Make a 60 second pixel art explainer video about [TOPIC: how a lighthouse lens throws a beam 40 km out to sea].

Look: real 3D dioramas rendered at 640x360 and upscaled x3 with hard nearest-neighbour pixels to 1920x1080, 30 fps. Every surface shaded in 5 flat steps from fixed ramps (for example blue #141d4a #29366f #3b5dc9 #5b8ff0 #8ec5ff, orange #5d275d #b13e53 #ef7d57 #ff9e6b #ffcd75, stone #262b40 #3a3d47 #5b5f6b #80848f #a9adb5). Final frame snapped to that palette with 4x4 Bayer dither. 1-pixel outline #1a1c2c on every silhouette, a 1-pixel lighter rim on edges facing the key light from upper-left-front. Cast shadows, dithered fog (near 30 m, far 110 m), dithered sky gradient, vignette 0.35. Camera FOV 40 degrees.

Scene / Shots: write the script first (about 150 words, calm narrator), then 9 to 12 shots of 3 to 8 s: a rocky headland at sunset (sky plum to orange) with the tower; a cutaway of the lamp room; the lens as glass rings bending rays drawn as yellow pixel lines; a ship 40 km away as a tiny light on the horizon; a diagram comparing a bare bulb vs a focused beam; a full-screen photo of a real historic lens from Wikimedia Commons with its credit; an ending wide at night (bg #1a1c2c to navy) with the beam sweeping.

Motion: each key visual lands on its spoken word, labels 0.3 s later. Slow orbits, dolly-ins of at least 2.5 s, crane up for scale. No shake, no flashes, no zoom punches.

Words on screen: headlines in Orbitron 700 at 60 to 90 px, white #f4f4f4 with a dark outline, decoding in over 0.4 s; labels in Share Tech Mono 40 px; one big stat counting up to "40 km". Margins 108 px sides, 156 px top. No subtitles burned in: deliver an .srt.

Sound: soft pad bed, then ocean bed from the headland shot, whoosh on cuts, tick on the photo, one chime on the stat. Voice 16 dB above the bed.

Checks: show me one test frame at 2.0 s and a 12-frame contact sheet before the full render; list photo credits.
~~~

#### P02 Data pulses on a board
- Makes: a 10 s hardware close-up where a circuit board explains one data path
- Route: three.js
- Settings: 1920x1080, 30 fps, 10 s, art 480x270 upscaled x4, 16-colour palette, outline on, interior light

~~~text
Make a 10 second pixel art shot that explains [IDEA: why a phone's memory sits right next to its processor] using an invented circuit board.

Look: 3D rendered at 480x270, upscaled x4 with hard pixels to 1920x1080, 30 fps. Use only these 16 colours: #1a1c2c #5d275d #b13e53 #ef7d57 #ffcd75 #a7f070 #38b764 #257179 #29366f #3b5dc9 #41a6f6 #73eff7 #f4f4f4 #94b0c2 #566c86 #333c57. Shading in 3 flat steps per surface (shadow side, lit side, top), key light from upper-left-front. 1-pixel outline #1a1c2c, cast shadows dithered at the edges, background dark #1a1c2c fading to navy #29366f near the horizon.

Scene: a green board (teal #257179 / green #38b764 / lime top only on thin traces) with a square processor chip (silver pins, dark die with a cyan #73eff7 glowing core), a memory chip 3 cm away, and a second memory chip far off at the board edge. Gold-yellow traces connect them.

Shots: one continuous shot. 0 to 3 s: camera high and wide, slow orbit of 8 degrees. 3 to 6 s: dolly in 2.5 s toward the processor while cyan data pulses (2x1 pixel blocks) run along the short trace, 6 per second. 6 to 10 s: pulses to the far chip move 4 times slower and a counter shows the delay.

Words on screen: headline "SHORT WIRES, FAST ANSWERS" in Orbitron 700, 72 px, white with a dark outline, decoding in on the word "next". Tag lines in Share Tech Mono 38 px anchored to each chip ("PROCESSOR", "MEMORY"). A stat "0.4 ns" vs "1.6 ns" in orange #ef7d57. Nothing inside 108 px of the sides.

Sound: low hum bed at -31 dBFS, a soft blip each time a pulse arrives, one chime when the stat lands.

Checks: show me one test frame at 2.0 s and one at 7.0 s before rendering; confirm every pixel is from the 16 colours.
~~~

#### P03 Night city streaming reveal
- Makes: an 8 s establishing shot that rises from street level to reveal a whole night city
- Route: either (better: three.js)
- Settings: 1920x1080, 30 fps, 8 s, art 640x360 upscaled x3, Hi-Bit palette, night light, dithered fog 20 to 90 m

~~~text
Make an 8 second pixel art establishing shot that explains [IDEA: why a big city never runs out of tap water at night] by revealing an invented city called Varrow Bay.

Look: 3D at 640x360, upscaled x3 to 1920x1080 with hard pixels, 30 fps, palette of about 100 colours in 5-step ramps. Night light: sky dithered from #0d0f1a at the top to #29366f at the horizon. Buildings in concrete (#3a3d47 #5b5f6b #80848f #a9adb5 #d0d3d8) and asphalt streets (#14161f to #454a57). Windows unlit-emissive: most warm #ffcd75, 1 in 6 cyan #73eff7, 30% dark. A water tower on every third roof. Neon sign in #ff3ea5 with an invented name ("KELLO NOODLES"). 1-pixel outline #1a1c2c, rim light one step lighter, dithered fog to the horizon colour from 20 m to 90 m. FOV 40 degrees.

Shot: 0 to 2 s: street level, camera 1.6 m high, a small figure walks past a fire hydrant. 2 to 7 s: smooth crane up to 60 m (smoothstep, no shake), slight 10 degree orbit, revealing 9x7 blocks with blue #3b5dc9 pipes glowing faintly under the streets toward a reservoir on a hill. 7 to 8 s: hold.

Motion: water pulses (lighter blue #8ec5ff pixels) start flowing along the pipes on the word "pressure". Cars as 3-box shapes with yellow headlights move on two avenues.

Words on screen: on the hold, headline "VARROW BAY, 2 A.M." in Orbitron 700, 66 px, top right, 108 px from the edge; nothing else.

Sound: city bed (distant traffic) at -30 dBFS, rising soft pad under the crane, whoosh into the next shot.

Checks: show me a test frame at 2.0 s and at 7.5 s; the camera must never pass through a building and the far edge must fade into fog, not end in a hard border.
~~~

#### P04 Real photo poster beat
- Makes: a 6 s b-roll beat that shows a real historic object as a pixel poster beside a counting stat
- Route: three.js
- Settings: 1920x1080, 30 fps, 6 s, photo redrawn at 640x360 in palette, true-colour frame, Ken Burns zoom 1.0 to 1.12

~~~text
Make a 6 second pixel art b-roll beat for the line [LINE: "The first public telephone exchange had just 21 subscribers."].

Look: 1920x1080, 30 fps. Find one real, freely licensed photo that matches the line on Wikimedia Commons (public domain or CC BY / CC BY-SA), record author, licence and source URL. If the photo is under 900 px wide, redraw it at 640x360 in a fixed palette (navy #29366f, blue #3b5dc9, sky #41a6f6, cream #fff6dc, sand #d9a066, brown #6e4128, ink #0d0f1a, slate #566c86) with 4x4 Bayer dither and upscale x3 with hard pixels; never a blurry upscale. If it is portrait shaped, stand it as a poster on the left third over a darker, pixelated, full-frame copy of itself.

Shot: 0 to 6 s: slow Ken Burns zoom from 1.00 to 1.12 toward the switchboard, smoothstep, no shake. Fine scanlines on the background copy only.

Words on screen: on the right half, a stat "21" in Orbitron 900 at 140 px, orange #ef7d57, counting up from 0 with a cubic ease-out and landing exactly on the spoken word "21"; under it "SUBSCRIBERS" in Share Tech Mono 40 px silver #94b0c2. Lower third at the bottom: a dark #1a1c2c bar with the label in Orbitron 42 px white and the credit line "photo: [AUTHOR], [LICENCE]" in Share Tech Mono 29 px silver. Keep text 108 px from the sides; text never covers the poster.

Sound: a tick when the photo appears, a soft chime when the stat lands, otherwise only the bed under the voice.

Checks: show me a test frame at 2.0 s and at 5.5 s, and print the credit you recorded before rendering. If no free photo exists, show a plain name card instead of guessing.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| Lit Lambert or Standard materials plus palette snap turned surfaces into grey checkerboard mush | Shade by ramp steps chosen from N.L; snap only colours that are already on the palette |
| Yellow came out orange, colours slightly off everywhere | Colours compared in linear space while pixels were sRGB: turn colour management off and keep every colour as a palette hex |
| Big fields of lime or yellow tops glared across the frame | Use a darker ramp for large ground planes (navy/teal/green for grass, asphalt, concrete) |
| Distant mountains became flat pale cut-outs | Fog far was 75: raise fog far beyond the farthest important object (115 fixed it) |
| Checkerboard noise on flat colours | Vignette and dither pushed colours between palette entries: limit dither to edges and gradients, add no gradients inside 3D surfaces |
| Labels stayed scrambled forever | The decode-in effect triggered on intentionally dimmed text: give dimmed or static labels a no-decode switch |
| Text overlapped text or a photo card | Move it to another corner, shrink it, or fade one out before the other arrives; one headline + 2 to 3 lines max |
| The thing being talked about was hidden | Camera sat inside or behind a building row: raise or offset the camera, re-check a frame |
| Viewers said scenes were hard to understand | Abstract cubes on a grid stood in for a concept: rebuild as a concrete diorama (a screen drawing a frame, a map, a machine) |
| First frames of a shot were blank, the transition showed nothing | Content only appeared on a later word: give every shot something from frame 1 |
| A spinning disc showed its blank back | Spin was on the wrong axis after a tilt: spin around the object's own symmetry axis |
| One missing ramp name blacked out the whole section | Validate ramp names at build time and log the shot that failed |
| Animations were 0.1 to 0.3 s off or never fired | A word was not found: proofread the transcript, write units as spoken, log every cue miss and fix it |
| Sync looked late on review frames | Elements fade in over 0.3 s, so check frames 0.35 s after the word start, not 0.08 s |
| Burned subtitles, shake, zoom punches, flashes, chroma fringe | Viewers found them disruptive: no burned captions (ship .srt), calm camera, dithered transitions only |
| Pixel fonts were hard to read at video size | Use smooth retro fonts (Orbitron headings, Share Tech Mono body) on the 1080p HUD |
| Small Wikipedia images looked blurry full screen | Images around 250 to 400 px: use them as cards 44 to 120 units wide, or redraw them in the palette; full screen only for large photos |
| Render was slower than realtime | Software WebGL was used: check the GPU string is not SwiftShader or llvmpipe before a long render |

### Ship check

- [ ] Test frame at 2.0 s: every 3D pixel is a palette entry (sample 20 pixels away from HUD and cards).
- [ ] Hard pixels: one art pixel = exactly 3 (640), 4 (480) or 6 (320) screen pixels, no blur at edges.
- [ ] Outline present on every silhouette, 1 art pixel, colour #1a1c2c; outlines fade into fog.
- [ ] Shadows visible under every standing object; no flat empty ground plane.
- [ ] No large glaring flat area of a bright top colour (more than about 15% of the frame).
- [ ] The subject sits in the middle 60%, is visible and not cut; the camera is never inside geometry.
- [ ] Headline + at most 3 lines on screen; no text overlaps; all text inside 108 px sides, 156 px top, above 990 px.
- [ ] No text smaller than 26 px; no label stuck scrambled.
- [ ] Spot-check 6 words: the frame 0.35 s after each word start shows its visual beat.
- [ ] Counters land exactly on the spoken number.
- [ ] Every real thing named has a photo or name card; every photo has a credit recorded and shown.
- [ ] No camera shake, flash, zoom punch, chroma fringe, red stamp or "synthetic voice" text anywhere.
- [ ] Shots 3 to 8 s (mechanisms up to 15 s); no two consecutive shots with the same set + angle + size.
- [ ] Voice at least 16 dB over the bed; mix about -16 to -14 LUFS, true peak at most -1 dB.
- [ ] Final file: 24 evenly spaced frames extracted from the mp4 on a contact sheet, inspected, nothing regressed.
- [ ] Delivered: mp4, .srt, mix, credits list, one line per section describing what is shown.

---

## S02. Newspaper collage

One broadsheet front page built from paper panels, one panel per chapter of the story. Each panel holds cut-out engraving pictures with real transparency, torn paper, ransom-note letters, handwriting that writes itself, typed labels, inked dates and marker circles. The camera whip-pans across the page between chapters with motion blur, and at the end it pulls back to the whole front page and pushes back into panel 1 so the video loops. Good for history, origin stories and "how X spread" explainers. Typical length 45 to 90 s, 16:9 (vertical 9:16 works with 9 x 16 panels).
**Best route:** three.js (everything is flat paper on a plane; a 2D-in-3D page with one post shader is faster to build, check and fix than a Blender scene).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 16:9 master 1920x1080 (vertical 1080x1920 allowed) |
| Frame rate | 30 fps, full motion (no animating on twos) |
| World units | one panel = 16 x 9 units (vertical 9 x 16), origin at its centre, y up. Text/texture density 150 px per unit (crisp at 1.3x zoom) |
| Front page layout | 4 panels per row, 1.1 units gap; slot 0 top-left, left to right; second row may run right to left so neighbours stay neighbours |
| Theme "press" | paper #ede5d2, paper2 #e3d6bb, kraft #c49a68, parchment #e3cfa3, page sheet #e7e2d6, ink #1b1815, red (the one loud colour) #ad2118, blue (rare) #1f55a3, muted captions #6c6456, sticker white #fbf9f2, tape #e8dcbc, outside the page #d9d3c5 |
| Theme "sepia" | paper #e0cca2, paper2 #d3bb8a, kraft #b08350, parchment #d6b983, sheet #d9c69f, ink #3b2614, red #8c2815, blue #2d4f7a, muted #7d6a4f, light #f1e4c4, tape #dcc89a, bg #c2ae88 |
| Theme "broadsheet" | paper #fbfaf7, paper2 #f3f2ee, kraft #cfae82, parchment #efe3c6, sheet #f5f4f0, ink #0d0d0d, red #d11f17, blue #1b4fb0, muted #77736b, light #ffffff, tape #efe8d2, bg #e6e4de |
| Fonts (all SIL OFL, any similar open-licence font) | UnifrakturMaguntia (masthead, place-and-date headlines), Special Elite (typed labels), Pinyon Script (handwriting), Courier Prime 700 (bold typewriter), Anton (big numbers, dates), Abril Fatface (fat display), Playfair Display 900 (headlines), Oswald 700, Archivo Black (poster word), League Gothic, Space Mono, Inter 600 (small print) |
| Camera | perspective, vertical FOV 16 deg (about 85 mm on full frame), looking straight down -Z at the page. Base distance D0 = 4.5 / tan(8 deg) = 32.0 units; zoom z means distance D0 / z. Close framings zoom 1.1 to 1.45 |
| Drift | every shot creeps in 3.5% zoom over its length (finale 2%) |
| Light | none needed: unlit textures; depth comes from drop shadows |
| Shadows | baked soft shadow per piece: black silhouette blurred 10 to 14 px (at 150 px/unit), opacity 0.32, offset (+0.07, -0.10) units; while lifted the offset grows by (1 + 2.2 x lift) and opacity drops 45% |
| Sticker border | 10 px white (#fbf9f2) hand-cut border around every cut-out, grown unevenly (80 to 125% of 10 px around the silhouette) |
| Torn edges | panels and paper pieces 9 px ragged amount, letters 4 px, newspaper pages 6 px |
| Post, in order | motion blur along camera travel (24 samples) > warmth 0.15 (R x1.0075, B x0.9895) > optional sepia tone 0 to 1 > paper texture overlay 0.4 (luminance-adjusted) > halftone screen 0.07 (dot cell 4.6 px, 45 deg) > grain 0.035 (new each frame) > vignette 0.16 (from 40% to 100% of the half-diagonal) |
| Shot length | chapter 5 to 9 s at 1 min; 1 to 3 framings per chapter |
| Transitions | between panels: whip 0.85 s (erf ramp, motion blur, slight pull-out on long pans up to 16%); inside a panel: move 1.6 s; slide 1.3 s; finale pull-back 2.6 s; loop push 1.6 s, landing 0.12 s before the end |
| Pace of pictures | about 12 cut-outs per minute (a new picture every 5 s) |

### Cast

No animated characters. People are cut-out engravings: a monk at a desk, a printer at a press, a newsboy, a sailor, each one isolated figure.
- Hero cut-out per panel: height 5 to 6 units (of 9), on the left or right third, already on the paper when the camera arrives.
- Supporting cut-outs: height 2 to 4 units, in a row or as an "equation" (object + object + object with drawn red plus signs).
- Everything is engraving / etching style, black ink cross-hatching, one subject per image, no text inside the image, no frame. A few coloured subjects are fine when the subject is coloured (an illuminated page).
- Never stand in a drawn shape, emoji, coloured box or big word for a missing picture. No picture, no panel.
- Real named historic people: use a public-domain portrait of that person from Wikimedia Commons, or an anonymous engraving with a typed name label. Never an invented likeness of a real person.

Free picture path (complete, no paid service):
1. Search Wikimedia Commons for public-domain engravings, woodcuts and old photos (search words like "engraving", "woodcut", "lithograph", "19th century illustration" plus the subject). Keep only files whose licence field reads Public domain or CC0. Download the original file into `assets/raw/`.
2. Write one row per file into `assets/credits.csv`: file name, Commons title, author, licence, source URL. Show the credits in the video description.
3. Cut out: for engravings on white or cream paper use a luminance key (pixels lighter than 0.88 luminance become transparent, then grow alpha 1 px and feather 1 px); flood-fill from the image edges so white inside the subject (a gear hole, a shirt) stays when you want it to. For photos or busy backgrounds use a local background-removal tool (for example the open-source `rembg`) on your own machine.
4. Treat in code so every picture shares one look: desaturate, levels (black point 0.12, white point 0.90), then either a hard threshold at 0.55 for line engravings or a 45 deg halftone (cell 6 px) for photos, then ink the darks with the theme ink and leave lights transparent or paper-coloured.
5. If the session has an image generator connected, you may use it for missing subjects (prompt: one isolated subject, vintage engraving, black ink cross-hatching, on pure white, no text, no frame); otherwise stay with step 1, which is always enough.

### Stages

- The front page: all panels sit on one sheet (#e7e2d6 in press), each panel tilted by a random 0 to 0.34 deg, with a sheet shadow.
- Panel papers vary inside one family: paper, paper2, kraft, parchment, newsprint (light grey-cream with faint 5-column text bars), white, or a full-panel public-domain map (kind "background": no labels, no names).
- Layers, bottom to top: panel paper and newspaper pages < cut-outs (0) < type (1) < labels and counters (2) < dates and marker marks (3) < tape (4) < the pen (6, only while it writes).
- Composition per panel: hero on one third, headline or hook on the opposite top, supporting cut-outs smaller, dates next to (never on) what they date, labels directly under what they name, 0.4 units of air at every panel edge and between elements.
- Density: 1 hero + 2 to 4 supporting pieces + 1 to 3 type elements per panel. Nothing half in a framing: each element is fully inside with 0.3 air or fully outside.
- Finale: blackletter masthead across the top of the whole page, two thin rules (thick 18% and thin 8% of a 0.25-unit band), a small-caps kicker, every panel in its finished state. No "THE END".

### Motion law

- Cut-outs are "placed": a short lift with a bigger shadow that settles onto the paper in about 0.4 s, or slide in from outside the panel.
- Every element lands on its spoken word, 0 to 0.15 s before the word starts. One new thing at a time.
- Ransom letters drop one by one, 0.07 s apart, 0.28 s each. Headlines print in left to right with a slight rise or type in. Tape labels are laid down left to right. Dates ink in: they soak into the paper level (rotation within +-2 deg).
- Handwriting writes left to right with a quill cut-out whose nib rides the ink; the quill lifts away 0.08 s after the last letter. A marker circle may start only 0.5 s after the quill has left.
- Exit (rare): lift = rises 1.2 units, scales up 15%, fades, over 0.4 to 0.5 s.
- Camera inside a chapter: open close on the hero (zoom 1.1 to 1.45, still inside the panel), open up to zoom 1 as the supporting pieces land. Moves 1.6 s minimum; whips 0.85 s; never below 0.7 s for a whip or 1.2 s for a move.
- A zoomed shot must stay inside its panel: x within +-(8 - 8/zoom), y within +-(4.5 - 4.5/zoom), and drift makes the frame 3.5% tighter by the end of the shot.
- Banned: shake, snap zooms, anything that "slams", tilted red stamps popping in big, chapter title cards on panels, idle wobble (a gear may spin slowly), a hard cut at the end.

### Words on screen

All type is drawn in code, never inside a picture.
- Opening hook: ransom letters, size 1.1 units (about 165 px at zoom 1 on 1080p), each letter 82 to 118% of that size, cut from 10 chip styles (Abril ink on white, Anton white on ink, Playfair on paper2, blackletter on white, Archivo red on white, Courier on tape, Anton on kraft, Abril white on red, and so on), each rotated up to +-6 deg.
- Place-and-date headline: blackletter or Playfair 900, 1.0 unit (150 px).
- Labels: 0.30 to 0.32 units (45 to 48 px): typed strip (Special Elite on #fbf9f2), black tape (white Oswald caps on ink) or plain muted text. Minimum readable size 18 px on screen at the framing where it is seen.
- Dates and numbers: Anton in the theme red, unboxed and level; on a map or kraft give them a paper chip behind.
- Counters: big condensed numbers on a white torn card counting up over 1.6 s.
- One poster word per chapter at most (Archivo Black, with a red misregistered copy 0.05 units behind).
- Marker: red circle, underline or arrow drawn on over 0.4 to 0.6 s, exactly around its word, crossing nothing else.
- Running captions are not part of this look (the paper type carries the words). If the platform needs captions, use K4 with typed strips: Special Elite 44 px ink on #fbf9f2, bottom at 8% of height, 3 words, and keep panel content above 20% of height (own choice, not from the source).
- Every fact, date and name on screen matches the narration exactly.

### Sound

- Voice: calm documentary narrator, about 150 to 165 words per minute (own choice). See K3.
- Every paper event makes a small physical sound: placed cut-out = paper rustle, slide = paper slide, ransom letter = paper on every other letter, typed label = typewriter clacks, counter = odometer ticks, handwriting and marker = marker scratch for its duration, tape = tape pull, whip = whoosh, finale pull and loop push = soft swish.
- With the shipped mixer use built-ins where they fit (`whoosh` for whips, `tick` for counters and typing, `thud` for a heavy cut-out, `click` for pins, `pop` for letter chips) and put CC0 paper, tape and marker recordings into `assets/sfx/` for the rest.
- Music: for history use a music-box-like minor bed around 92 bpm in D, plus vinyl crackle about 11 dB under the music and room tone about 16 dB under it. Keep the voice at least 16 dB above the bed after ducking. See K5.

### Route 0: the shipped engine

This style ships with its own engine: `newspaper-collage` (runtime in `engines/newspaper-collage/` of the engines folder, its own skill folder in `engine-skills/newspaper-collage-video/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in this file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new newspaper-collage my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `newspaper-collage` (cut-out paper collage on one broadsheet front page: one torn paper panel per
chapter, whip-pans between panels, a front-page finale). Sample: `samples/newspaper-collage`. Runs on the host page:
`engine.mjs frame / sheet / check / render`.

**project.json settings that matter**
- `format`: `landscape` (1920 x 1080, panel 16 x 9 units) or `vertical` (1080 x 1920, panel 9 x 16).
- `theme`: `press` (default, warm newsprint) | `sepia` | `broadsheet` (clean white). `brand.color` replaces the red.
- `post` (grain, paper, halftone, vignette, warmth, tone), `look` (`torn`, `texture`, `masthead`, `titleFont`),
  `sheet` (`cols`, panels per row), `border` (0 = cut-outs without the white sticker edge), `mode` (`front-page`).
- `images`: `{ key: "img/file.png" }`, files under `assets/` (the `assets/` prefix is added). Every cut-out and photo
  is an IMG key; ransom letters, headlines, handwriting, labels, stamps, counters, marks and newspapers are drawn by
  the engine and need no picture.

**Read first (paths in the pack)**
1. `engine-skills/newspaper-collage-video/references/engine_api.md` (panel, shot, finale, every element and its options)
2. `engine-skills/newspaper-collage-video/references/pitfalls.md` and `style_guide.md` (the look and what is banned)
3. Worked projects: `engines/newspaper-collage/scenes-lab` (5 panels, small PNGs) and `engines/newspaper-collage/lab`

**Scene shape:** `const P = panel(slot, { bg })`, then `shot({ at, panel: P, x, y, zoom })` per framing and
`P.cutout('key', { x, y, h, at: cue('word', near) })`, `P.ransom()`, `P.script()`, `P.label()`, `P.mark()`. The last
file calls `finale({ at, title })`. Plan each framing: a shot shows x within `x +- 8/zoom`, y within `y +- 4.5/zoom`.

**App-only steps in the skill docs, and what to use instead**
- `make_image` (engraving cut-outs from an image service, `imageStyle`): not available. Use transparent PNGs you
  have the rights to: public-domain engravings (old book scans, museum open-access collections) with the background
  removed, credited in the description; or pictures drawn in code (the sample's pocket watch is a 30-line Python
  drawing). Any PNG with transparency becomes a sticker with a hand-cut border and a shadow.
- `check_layout`: `node TOOLS/engine.mjs check <dir> --layout` runs the engine's own layout pass and prints its findings
  (cut-off text, overlaps, hidden faces and so on). Still look at a still of every shot.
- Sound events: `node TOOLS/engine.mjs events <dir>` writes what the scenes scheduled to `out/events.json` and a draft
  `cues.engine.json` already mapped to the built-in sounds of `mix.mjs`; review it, then use it as `cues.json`.
- `check_preview` / `render_frames`: `engine.mjs check`, `engine.mjs frame --times a,b,c --scale 0.5`, `sheet`.
- Sound (`beds.json`, `scripts/sound_design.py`): the script needs the app's event pass (`audio/events.json`) and
  `sfxlib.py`, which this skill folder does not ship. Instead write `cues.json` by hand (paper or pop at cut-out
  times, tick at counters, whoosh at whip-pans) and run `mix.mjs` with a music bed you own.

**What a user without any image service can and cannot do**
- Can: everything the engine draws (type, letters, tape, stamps for numbers, counters, marker circles, newspapers,
  paper pieces, the finale), with their own or public-domain cut-outs, or code-drawn ones.
- Cannot: generate the matching engraving cut-outs on demand; without pictures a panel is type only.

**Limits hit**
- Ransom letters mix fonts per letter: a blackletter V read as B in "ELEVEN". Check short ransom words in a still.
- A first framing wider than the panel shows the sheet edge (keep `|x| + 8/zoom <= 8`).

### Route A: three.js

1. Make the project: `node TOOLS/new.mjs press-page --size 1920x1080 --fps 30 --dur 62`. Voice in `audio/voice.wav`, script in `script.txt`, then `node TOOLS/captions.mjs press-page --audio audio/voice.wav --script script.txt --max-words 3` to get `words.json` (you need it for cues even without captions).
2. Write `storyboard.md`: chapters (one idea or era each, 5 to 9 for a minute), per chapter the panel slot and paper, 1 to 3 framings with a frame comment (`// frame: x -0.9 +- 7.1, y 0.1 +- 4.0`), and which element lands on which word. Then the picture list (`name | what it shows | Commons file`), about 12 per minute, reuse pictures across panels.
3. Fetch and cut the pictures (free path in Cast), save PNGs with alpha into `assets/cut/`, fill `assets/credits.csv`.
4. `shots.js`: `WebGLRenderer({ canvas: film, antialias: false, preserveDrawingBuffer: true })`, `outputColorSpace = SRGBColorSpace`, no tone mapping. Render the scene into a `WebGLRenderTarget(1920, 1080, { samples: 4, type: HalfFloatType })`, then one full-screen post pass into the canvas.
5. Every piece is a `PlaneGeometry` with `MeshBasicMaterial({ map: CanvasTexture, transparent: true, depthWrite: false })`, sorted by `renderOrder` per layer (0 cut-outs, 1 type, 2 labels, 3 marks, 4 tape, 6 pen). Its shadow is a second plane behind it (blurred silhouette canvas, opacity 0.32). Panels are groups placed by slot: `x = (col - 1.5) * 17.1`, `y = -row * 10.1`.
6. Paper canvases: base colour + seeded value noise (fine grain +-8, blotches +-11 in 0 to 255) + 260 dark specks; torn outline by a jittered path along each edge, clipped.
7. Text canvases at 150 px per unit with `document.fonts.load()` awaited in `FILM.ready`. Reveal effects (print, type, handwriting) are a uniform `reveal` 0..1 that clips the texture left to right; the quill position is read from the reveal x and the measured ink centre of that column.
8. Each element: `at`, `in`, `dur`; `renderAt(t)` computes its pose from `t` alone (placed: z lift and shadow offset easing out over 0.42 s).
9. Camera: list of shots `{ at, panel, x, y, zoom }`; blend them with erf ramps (snippet 1), then pass the camera velocity in uv per frame to the post shader for motion blur.
10. Post (snippet 3): motion blur, warmth, optional sepia, paper overlay, halftone, grain seeded by frame number, vignette.
11. Finale: the camera pose is the whole-page fit; masthead and rules print in; in the last 1.6 s blend back to the first shot with a smootherstep, landing 0.12 s early; panel 1 elements that arrived after frame 0 lift off during the push so the last frame equals the first.
12. Check: `node TOOLS/preview.mjs press-page --t 2.0`, then `--sheet 12`, fix, then the mix (`cues.json` from your element list) and `node TOOLS/render.mjs press-page --audio out/mix.m4a`.

Snippet 1, the whip camera (erf ramp, each transition centred on the shot's `at`):
```js
const erf = x => { const s = Math.sign(x); x = Math.abs(x); const q = 1 / (1 + 0.3275911 * x);
  return s * (1 - ((((1.061405429 * q - 1.453152027) * q + 1.421413741) * q - 0.284496736) * q + 0.254829592) * q * Math.exp(-x * x)); };
const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
const DUR = { whip: 0.85, move: 1.6, slide: 1.3, cut: 0 };
function camAt(t, shots) {   // shots sorted by at; px/py = panel centre + shot x/y; drift ~3.5% over a 6 s shot
  let x = 0, y = 0, lz = 0;
  const w = shots.map((s, i) => {
    const on = i === 0 ? 1 : (DUR[s.trans] ? Phi((t - s.at) / (DUR[s.trans] / 5)) : +(t >= s.at));
    const nx = shots[i + 1], off = !nx ? 0 : (DUR[nx.trans] ? Phi((t - nx.at) / (DUR[nx.trans] / 5)) : +(t >= nx.at));
    return Math.max(0, on - off); });
  const sum = w.reduce((a, b) => a + b, 0) || 1;
  shots.forEach((s, i) => { const k = w[i] / sum, d = 1 + 0.035 * Math.min(1.4, Math.max(-0.4, (t - s.at) / 6));
    x += s.px * k; y += s.py * k; lz += Math.log(s.zoom * d) * k; });
  return { x, y, zoom: Math.exp(lz) };   // distance = 32.0 / zoom; velocity = camAt(t) - camAt(t - 1/30)
}
```

Snippet 2, the luminance key for an engraving on white (run once in `FILM.ready`):
```js
function keyWhite(img, cut = 0.88, soft = 0.06) {
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
  for (let i = 0; i < p.length; i += 4) {
    const l = (0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]) / 255;
    const a = Math.min(1, Math.max(0, (cut + soft - l) / soft));     // white -> 0, ink -> 1
    p[i] = p[i + 1] = p[i + 2] = l < 0.55 ? 27 : 255 * l;            // ink the darks #1b1815-ish
    p[i + 3] = 255 * a;
  }
  x.putImageData(d, 0, 0); return c;     // then add the 10 px sticker border and the shadow canvas
}
```

Snippet 3, the core of the post pass (fragment shader, `vel` = camera travel in uv per frame):
```glsl
vec3 c = vec3(0.);
for (int i = 0; i < 24; i++) c += texture2D(tScene, vUv + vel * (float(i) / 23. - .5)).rgb;
c /= 24.;
c *= vec3(1. + warmth * .05, 1., 1. - warmth * .07);
float pv = texture2D(tPaper, vUv * res / 1024. * .8 + camOff).r - .5;
c += pv * paper * .2 * (1. - abs(c - .5) * 1.1);
vec2 g = mat2(.7071, -.7071, .7071, .7071) * (gl_FragCoord.xy / 4.6);
float lum = dot(c, vec3(.299, .587, .114));
float ht = smoothstep(0., .06, sqrt(1. - lum) * .6 - length(fract(g) - .5));
c = mix(c, c * (1. - ht * .5), halftone);
c += (hash(gl_FragCoord.xy + frameSeed) - .5) * grain;
float v = smoothstep(.4, 1., length((vUv - .5) * vec2(res.x / res.y, 1.) * .82));
gl_FragColor = vec4(c * (1. - v * vignette), 1.);
```
(Render the scene in linear and convert to sRGB before the paper/halftone steps if you use a float target; `frameSeed` = frame index, never a clock.)

### Route B: Blender MCP

Blender can do this, but it is the slower route: every type effect (ransom chips, handwriting reveal, typed labels) must be pre-made as PNG sequences or masked planes, and the halftone screen is a compositor build. Use it if the user insists on Blender or wants real paper relief and raking light.
1. Scene: EEVEE, 1920x1080, 30 fps, colour management view transform Standard (keeps paper hex colours true; AgX/Filmic would grey them), look None, exposure 0.
2. Camera: perspective 85 mm lens, sensor fit Vertical, sensor 24 mm (vertical FOV about 16 deg), pointing straight down at the page (rotation 0,0,0, page in the XY plane), distance 32 units for a 16 x 9 panel to fill the frame.
3. Page: one plane per panel 16 x 9 m, 1.1 m gaps, 4 per row; a big sheet plane under them at z -0.01, colour #e7e2d6.
4. Pictures: import each cut PNG as a plane (the built-in "Image as Planes" importer; check the menu name in your version), material emission strength 1 (unlit, colour exact) with alpha from the PNG; set the material's alpha/render method to blended or dithered (property name changed in 4.2: check `blend_method` vs `surface_render_method` in your version). Stack layers 0.002 m apart in z.
5. Shadows: a duplicate plane per piece, black, opacity 0.32, offset (+0.07, -0.10), with the PNG blurred 12 px beforehand in Python (PIL) or in the compositor; cheaper and more controllable than real light.
6. Type: pre-render text PNGs (ransom chips, labels) in the same import route; reveals = keyframe a mask plane or the plane's X scale with the origin at the left edge.
7. Camera moves: keyframe location per shot; set keyframe interpolation Bezier with auto-clamped handles for moves (1.6 s = 48 frames) and whips (0.85 s = about 26 frames). Enable EEVEE motion blur, shutter 0.5.
8. Compositor: Render Layers > Color Balance (lift/gamma/gain for warmth 0.15) > Mix (Overlay, factor 0.08) with a tiled paper noise image > Mix (Multiply, factor 0.07) with a 45 deg dot-pattern image tiled at 4.6 px > Lens Distortion off > Mix (Add, factor 0.03) with a noise image whose offset is keyframed per frame (grain) > Ellipse Mask + Blur for the vignette 0.16.
9. Render a PNG sequence, then mix and mux with the shipped mix tool (`--mux`).

```python
import bpy
s = bpy.context.scene
s.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'BLENDER_EEVEE'
s.render.resolution_x, s.render.resolution_y, s.render.fps = 1920, 1080, 30
s.view_settings.view_transform = 'Standard'
cam = bpy.data.objects.new('CAM_page', bpy.data.cameras.new('CAM_page'))
cam.data.lens, cam.data.sensor_fit, cam.data.sensor_height = 85, 'VERTICAL', 24
cam.location = (0, 0, 32.0); s.collection.objects.link(cam); s.camera = cam
for slot in range(6):
    col, row = slot % 4, slot // 4
    bpy.ops.mesh.primitive_plane_add(location=((col - 1.5) * 17.1, -row * 10.1, 0))
    p = bpy.context.object; p.name = f'PANEL_{slot}'; p.scale = (8, 4.5, 1)
```

### Which route when

three.js is better here: the whole look is flat paper, type and one post shader, and every reveal (ransom, handwriting, print) is a few lines of canvas code that stays exact to the word timing. Pick Blender only for a version with real paper relief under a raking lamp, or when the user already works in Blender; budget about twice the build time.

### Shot cards

#### P05 Whole front-page explainer
- Makes: a complete 60 s newspaper-collage explainer with a looping front-page finale
- Route: three.js
- Settings: 1920x1080, 30 fps, 60 s, theme press, 6 panels, halftone 0.07, grain 0.035, FOV 16 deg

~~~text
Make a 60 second newspaper-collage explainer about [TOPIC: how the postage stamp changed letter writing], 16:9, 1920x1080, 30 fps.
Look: one broadsheet front page made of 6 paper panels (4 per row, 1.1 unit gaps, each panel 16 x 9 units). Theme "press": panel paper #ede5d2, second paper #e3d6bb, kraft #c49a68, page #e7e2d6, ink #1b1815, one loud red #ad2118 for dates and marker only. Cut-out engraving pictures with a 10 px hand-cut white border #fbf9f2 and a soft shadow (opacity 0.32). Post: halftone screen 0.07 (4.6 px dots at 45 deg), paper texture 0.4, grain 0.035, vignette 0.16, slight warmth.
Pictures: public-domain engravings and old photos from Wikimedia Commons (licence Public domain or CC0 only), credits written to assets/credits.csv, cut out with a luminance key or a local background-removal tool, inked to one look. About 12 pictures, reused where it helps. No text inside any picture.
Scene / Shots: one panel per chapter, 6 chapters of 8 to 10 s. Panel 1 opens on its hero cut-out with a ransom-letter hook. Each panel: one hero cut-out 5 to 6 units tall on a third, a headline in blackletter or Playfair on the opposite top, 2 to 3 smaller cut-outs, typed labels under what they name, a date in red Anton next to what it dates.
Motion: every element lands 0 to 0.15 s before its spoken word, one at a time. Camera opens each chapter at zoom 1.2 on the hero, opens to zoom 1 as pieces land, creeps in 3.5% per shot. Whip-pans 0.85 s with motion blur between panels, moves 1.6 s inside a panel. Finale: 2.6 s pull back to the whole page with an invented masthead [MASTHEAD: The Harbour Courant] in blackletter, then a 1.6 s push back into the opening frame so the video loops.
Words on screen: all type drawn in code; nothing slams in; no chapter title cards; no stamps with verdict words.
Sound: calm narrator, paper rustles, typewriter ticks, whooshes on whips, a soft music-box bed 16 dB under the voice.
Checks: show me one test frame at 2.0 s and a 12-frame sheet before rendering; nothing cut by the frame edge, first and last frame match.
~~~

#### P06 Ransom hook opening
- Makes: the first 6 s, a ransom-note hook beside a hero cut-out on kraft
- Route: three.js
- Settings: 1920x1080, 30 fps, 6 s, panel paper kraft, zoom 1.3 to 1.0, letters 0.07 s apart

~~~text
Make a 6 second opening shot in newspaper-collage style, 1920x1080, 30 fps, for a video about [TOPIC: the first public library].
Look: one torn paper panel, kraft #c49a68 with paper fibres and specks, on a cream page #e7e2d6. Ink #1b1815, red #ad2118. Halftone 0.07 at 45 deg, grain 0.035, vignette 0.16.
Scene / Shots: the hero is a public-domain engraving of [HERO: a reading room with tall shelves] from Wikimedia Commons, cut out with a white 10 px sticker border and soft shadow, 5.5 units tall on the left third (x -4.8), already on the paper at frame 0. On the right top, the ransom-note hook [HOOK: BOOKS FOR ALL] in letters cut from 10 different papers and fonts (fat serif, condensed caps, blackletter, typewriter), each letter 82 to 118% of 1.1 units, rotated up to 6 degrees, on torn chips. Under the hero a black tape label with white condensed caps naming it. Record the picture's credit in assets/credits.csv.
Motion: frame 0 is a close framing at zoom 1.3 on the hero (stay inside the panel: x within +-(8 - 8/1.3)). The hook letters drop in one by one, 0.07 s apart, 0.28 s each, starting on the first hook word of the voice. At 2.6 s the camera eases out to zoom 1.0 over 1.6 s, creeping in 3.5% across the shot. The tape label is laid down left to right on its word. Nothing wobbles after landing.
Words on screen: letters sit at y +2.6, never over the hero; 0.4 units of air to every edge.
Sound: a paper sound on every other letter, a tape pull for the label, soft room tone.
Checks: show me frames at 0.0, 1.5 and 5.0 s before rendering; every letter fully inside the frame at both framings.
~~~

#### P07 Quill writes, marker circles
- Makes: a 7 s panel where a quill writes a line and a red marker circles one word
- Route: three.js
- Settings: 1920x1080, 30 fps, 7 s, panel paper parchment, script 0.9 units, circle 0.5 s

~~~text
Make a 7 second newspaper-collage panel shot, 1920x1080, 30 fps, about [IDEA: monks copied every book by hand].
Look: parchment panel #e3cfa3 with fibres, torn 9 px edges, on page #e7e2d6. Ink #1b1815, red #ad2118. Halftone 0.07, grain 0.035, paper texture 0.4, vignette 0.16, warm tint.
Scene / Shots: right third: a public-domain engraving of [HERO: a scribe at a slanted desk] from Wikimedia Commons, cut out (luminance key), 5.5 units tall, placed before the shot starts. Left top: a handwritten line [LINE: copied by hand] in an open-licence script font, 0.9 units tall. Below it, two smaller cut-outs 2.5 units tall in a row (an inkwell and a closed book), each with a typed label on a white strip under it (typewriter font, 0.3 units). A date [DATE: c. 1200] in red condensed type, level, unboxed, next to the book. Credits to assets/credits.csv.
Motion: the line writes itself left to right over 1.4 s, starting on the spoken word, and a cut-out quill rides the exact end of the ink, then lifts away 0.08 s after the last letter. 0.5 s after the quill is gone, a red marker circle draws around the word [WORD: hand] in 0.5 s, crossing nothing else. The inkwell and book are placed on their words (a short lift, the shadow settles in 0.42 s). Camera: one framing at zoom 1.12 with 3.5% creep, no moves.
Words on screen: labels directly under their objects, never touching another object, 0.4 units of air.
Sound: marker scratch during writing and the circle, paper sounds on placements, typewriter ticks on labels.
Checks: show me a frame mid-writing to confirm the nib sits on the ink, and the last frame to confirm the circle surrounds only its word.
~~~

#### P08 Front-page finale loop
- Makes: the closing 5 s, pull-back to the whole front page and a seamless loop push
- Route: three.js
- Settings: 1920x1080, 30 fps, 5 s, pull 2.6 s, loop push 1.6 s, masthead blackletter

~~~text
Make the 5 second finale of a newspaper-collage video, 1920x1080, 30 fps, built on top of the existing 6-panel front page in this project (if none exists, build 6 simple finished panels with one cut-out and one headline each first).
Look: theme press, page #e7e2d6, panels on paper #ede5d2 / #e3d6bb / kraft #c49a68, ink #1b1815, red #ad2118. Halftone 0.07, grain 0.035, vignette 0.16.
Scene / Shots: at the start the camera is on the last panel. It pulls back over 2.6 s (smooth erf ramp, slow in, slow out) until the whole front page fits with about 4% margin. During the pull a masthead prints in across the top: [MASTHEAD: The Lantern Ledger] in a blackletter font, 2.2 units tall, with two ink rules under it (one thick, one thin) drawn left to right, and a small-caps kicker [KICKER: Special edition, one penny] in a serif. Every panel shows its final state. Hold the full page 1.0 s.
Motion: in the last 1.6 s the camera pushes back into the exact framing of the video's first frame (smootherstep, landing 0.12 s before the end). Any panel-1 element that arrived after frame 0 lifts away during the push (rises, fades in 0.8 s), so the last frame equals the first.
Words on screen: no "THE END", no stamps, no verdict words.
Sound: one soft swish for the pull, one for the push, music bed resolving on the hold.
Checks: compare the first and last frame after a 2 px blur, they should match at 0.98 SSIM or better; show me the frame at the hold before rendering.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| No pictures could be made, so boxes, emoji and big words stood in for cut-outs, and the video looked poor | Never stand in shapes for pictures. Use the free Commons route; if even that fails, stop and tell the user what is missing |
| A style reference picture leaked its subject (the monk appeared in five other images) | Keep one shared treatment (threshold/halftone + ink) for consistency; never reuse a picture as a "style seed" |
| Generated or downloaded images came without transparency | Always cut out locally: luminance key for engravings on white, background removal for photos; one subject with margin |
| White inside a subject (gear holes) stayed or vanished wrongly | Flood-fill the key from the image edges; key enclosed white only when it is pure white |
| Text inside pictures could not be edited and broke the look | Pictures carry no text; maps with "no labels, no names"; all type is drawn |
| The quill was drawn next to the writing, not on it | Find the nib (furthest down-left opaque pixel) and move it with the measured ink column of the reveal |
| A red circle was drawn over the quill | Start marks at least 0.5 s after the pen has lifted; the pen is the top layer only while it writes |
| Panels carried "I. BEFORE ..." section kickers | No section cards on panels |
| Snappy eased camera moves felt rushed | erf ramps with real velocity: whip 0.85 s, move 1.6 s, finale 2.6 s; never shorter than 0.7 / 1.2 s |
| Elements were half outside the frame during and after moves | Write the frame box as a comment above every shot; every element fully in (0.3 air) or fully out, drift included |
| Tilted red stamps popping in big read as cheap | Dates ink in level and unboxed; headlines print in; no verdict stamps at all |
| A red underline ran across captions and a machine | A mark crosses only its target word |
| A red date on a sepia map was invisible | Check contrast on the rendered frame; on busy grounds put a paper chip behind; remove what is not needed |
| Two caption strips overlapped at the bottom of a panel | Give each label its own row; check the full-panel framing, not only the close one |
| A zoomed shot showed past its panel | x within +-(8 - 8/zoom), y within +-(4.5 - 4.5/zoom), minus the 3.5% drift |
| The incoming panel was empty during the whip | Transitions are centred on the shot's `at`: place the hero at `at - 0.5` or earlier |
| The transcript misheard a word, so a cue missed | Cue with the word as written in words.json, not as in the script |
| Pins drew over cards on a map | Pins on layer 1 under cards, and keep cards off the land that has pins |
| The loop check failed because grain changes every frame | Compare first and last frame after a 2 px Gaussian blur; 0.98+ is clean |

### Ship check

- [ ] `out/preview_2.00.png` shows the panel-1 hero fully inside the frame and the hook readable.
- [ ] `--sheet 12`: every frame has a lit, readable subject; no element cut by the frame edge; no frame shows past a panel.
- [ ] Every cut-out has real alpha, a white border and a shadow; none contains text.
- [ ] `assets/credits.csv` has one row per Commons file with licence Public domain or CC0.
- [ ] About 12 pictures per minute; no panel without a picture.
- [ ] Every element lands 0 to 0.15 s before its word (spot-check 5 cues against words.json).
- [ ] Smallest text on screen is 18 px or larger at the framing where it is seen; contrast at least 3:1 on its ground.
- [ ] Marker marks touch only their target word; marks start after the pen is gone.
- [ ] No stamps with verdict words, no chapter cards, no shake, no slam entrances.
- [ ] Whips are 0.85 s, moves 1.6 s or longer; motion blur visible only during travel.
- [ ] Post amounts: halftone 0.07, grain 0.035, vignette 0.16 (or the chosen theme's numbers), the same in every panel.
- [ ] Every fact, date and name on screen matches the narration word for word.
- [ ] First and last frame match at 0.98 SSIM or better after a 2 px blur.
- [ ] Voice at least 16 dB above the bed; mix at about -14 LUFS; no clipping.
- [ ] `out/final.mp4` is 1920x1080 (or 1080x1920), 30 fps, length equals the voice plus the finale.

---

## S03. Flat explainer

Bright flat-vector science shorts: rounded shapes lit from one top-left light, one recurring main character with
follow-through, icons and diagrams that land on the spoken word, lines that draw on, particle bursts, soft dissolves
and word-highlight captions in a reserved band. Good for "why does X happen" science, health, money and psychology
explainers. Typical length 30 to 90 s in 9:16 (1080 x 1920), or 1 to 6 min in 16:9 (1920 x 1080). 8 to 14 scenes,
a new scene every 3 to 6 s, a visual event on nearly every spoken beat.
**Best route:** three.js harness with a plain 2D canvas (the look is pure flat vector; exact clipping and easing are
trivial in code and impossible to get as tight in Blender).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 9:16 (default for shorts) or 16:9; same rules, different layout constants |
| Master resolution | 1080 x 1920 or 1920 x 1080, drawn 1:1, no internal downscale |
| Frame rate | 30 fps (60 fps optional); everything animates on ones, never on twos |
| Coordinates used below | origin at frame centre, y up (convert to canvas: `cx = W/2 + x`, `cy = H/2 - y`) |
| Backgrounds (top to bottom gradient) | night `#0d0626 > #4c0a70`, sky `#2c5bff > #2aa8ff`, sunset `#ffb35c > #ff7a3d`, lemon `#fff0a8 > #ffdf7a`, indigo `#5b2bff > #3b10c9`, violet `#5a2fd6 > #3a1aa8`, ink `#0a0820 > #1a1440`, cell `#1a0b35 > #22104a`, mint `#8ff0cf > #2fd3a0`, rose `#ffb1d0 > #ff6fa8` |
| Meaning colours | yellow `#ffcd1a` (the hero substance / energy), mint `#1ee8a0` (good, working), pink `#ff4fa3` (warning), lilac `#a25cf0` (body, system), sky `#2aa8ff`, orange `#ff8a1c`, teal `#14b8b0`, magenta `#e21ee8` |
| Neutrals | ink `#1b1238` (text outline, eyes), night `#1c0f33`, plum `#2a0f52`, violet `#4a0a6e`, purple `#7b2cc7`, cream `#fff3c4`, white `#ffffff` |
| Character defaults | skin `#f6b48c`, skin shade `#e8986f`, mouth `#9b2c46`, cheeks `#ff8f9e` |
| Shading | one light, top-left. Shade colour = base x 0.8 (multiply toward black), highlight = base mixed 35 % toward white. Lit area = form intersected with the form shifted 4 to 7 px toward the top-left; everything else of the form shows the shade |
| Strokes | no outlines on shapes. Connector lines 8 to 14 px with round caps, flat (no shading below 14 px width) |
| Fonts | Inter 800 (titles, captions, tags) and Inter 600 (small labels), open licence, loaded locally; any similar geometric open-licence sans |
| Camera | orthographic, no perspective. Slow push-in of 5 % over each shot (inOutSine) toward a focus point (default 0, +150 vertical / 0, +90 landscape) plus a 3 % punch-in that eases out over 0.4 s after each cut |
| Lights | none (flat fills); the "light" is the cut shading |
| Shadows | contact shadow under every standing thing: black ellipse, opacity 0.18, height = 16 % of width |
| Depth | 5 barely visible soft discs per background (opacity 0.025 on dark grounds, 0.04 on light) plus 22 drifting dust dots (radius 2 to 5 px, opacity 0.4, 3 lilac to 1 yellow) on dark grounds |
| Post | monochrome grain, alpha 0.07, new pattern every frame (seeded); neutral black vignette, alpha 0.16 max, smoothstep from 0.55 to 1.1 of the half-diagonal. Never above 0.16: it turns warm corners brown |
| Shot length | 3 to 6 s per scene, several shots per scene allowed; never a hold > 1 s without secondary motion |
| Transitions | dissolve 0.42 s centred on the cut, with a small drift and a soft diagonal sweep from the top-left; slides (`left/right/up`) only when the idea is "next"; hard cut only when an object carries over exactly |

### Cast

One MAIN character stars in the whole video and is never redesigned. Build them from rounded primitives in a
skeleton of nested groups. Proportions at scale 1 (pixels, hips at 0,0, y up):

- Legs: hip joints at x = +-32, y = 6. Thigh 92 px, shin 88 px, capsule width 54 px. Shoe: rounded rect 84 x 36,
  radius 18, offset 12 px forward. Feet sit 205 px below the hips.
- Torso: capsule 188 x 214 centred at (0, 98); shoulders at y ~190; hem at y ~0.
- Arms: shoulders at (+-86, 172). Upper arm 86 px, forearm 80 px, capsule width 44. Hand: circle r 27 (or a designed
  hand: palm plus fingers on one edge, thumb in front on the other). The BACK arm is drawn behind the torso so a raised
  arm never crosses the face.
- Head group at y 214: head circle centre (0, 104), r 104; ears at (+-102, 98) r 20 in skin shade; neck at (0, 4).
  Total height about 630 px; width 300 to 500 px.
- Face group (moves with the look direction, +-10 px): eyes at (+-40, 2) r 15 with a white catchlight r 5 at (+5, +6);
  brows 28 x 9 sticks at y 35; mouth from y -16 to -52. Brows live at head-space y 128 to 138: nothing may cover them.
- Expressions: eyes `open | half | shut | happy (upward arc)`; mouths `smile (arc r 18, 7 px) | flat (26 x 8) | o (r 11) |
  grin (filled D shape) | frown`; brow -1 worried (inner ends up) to +1 determined (rotate each brow by 0.28 x brow rad).
- Example original character: "Wren", plum crop hair `#2e1f3a`, mint hoodie `#1ee8a0` (shade side x 0.8), navy trousers
  `#2b3990`, ink shoes `#1b1238`, round glasses. 3 to 4 body colours, readable on night, sky, sunset and mint.
- Background people: same rig, a different hair shape AND a different top colour from the main character
  (skins, tops and hair from a seeded pick). Build width 0.94 to 1.06, head 0.97 to 1.03, legs 0.95 to 1.05.
- Friendly by default: neutral brows, smile. Things that come FROM the character (thought dots, sweat) are drawn
  BEFORE the character so they emerge from behind it.
- Never: a sad default face, a redesign mid-video, swapping in another lead, hands that are just blobs when they
  hold something, a character without a ground line or shadow.

### Stages

- Layer order: background gradient, depth discs, dust, ground band, contact shadows, actors, labels, (overlay)
  captions, grain, vignette.
- Vertical layout: ground line at y -420 (72 % down the frame). Caption band y -520 to -700 (77 % to 86 % down):
  nothing but ground or background may sit in it while a caption is on. Content zone y -420 to +880, visual centroid
  around +120 to +200. Edge margin >= 40 px AFTER the 5 % push.
- Landscape layout: ground line y -300 (78 % down). Caption band y -380 to -490 (85 % to 95 % down). Content zone
  x -960 to 960, y -300 to 480. Compose side by side: character on one third, the idea on the other two.
- Ground: a flat band below the ground line, 560 px tall, with a 14 px lighter edge stripe (base mixed 25 % to white).
- Fill: a steady frame uses >= 15 % of the content zone. One big subject (400 to 700 px) beats three small ones.
  Icons >= 110 px, labels >= 44 px.
- Dark grounds (night, ink, cell, violet, indigo) for "inside" (body, mind, machine); sky for everyday life; sunset,
  lemon, rose for urgency or distraction. 4 to 5 colours per scene.
- Typical sets: a kitchen counter, a bedroom with a moon window, a cell field, a skyline of 5 to 7 rounded blocks.

### Motion law

- Every spoken beat gets a visual event at the word's start time (from `words.json`). Look up words by text near an
  approximate time; never hand-type seconds.
- Entrances: `pop` (default: scale from 0 with outBack overshoot s = 2.2 over 0.26 s, peak at ~0.15 s), `rise`
  (from 70 px below, outBack 1.5, opacity in over the first half), `grow` (outBack 1.4), `wipe` for labels
  (left-to-right reveal), `slide` (outBack 1.25). Exit pop = inCubic shrink over 0.09 s.
- Lines draw on over 0.22 s (outCubic), the end cap pops when it lands, and the thing it points to appears AFTER.
- Characters: anticipation, action, settle. A jump is crouch, stretch, airborne, squash, settle, with squash pivoting
  at the feet. Pose changes blend through an eased weight over 0.25 to 0.4 s, never a switch.
- Follow-through: evaluate the pose at t and at t - 0.08 s; forearm angle += 0.7 x (difference of the upper-arm
  angle). Hair tufts and buns swing by 0.3 x tanh(head-turn speed), capped near 17 degrees, plus 0.03 rad x
  sin(2.3 t). Breathing: head up 3 px and torso scale-y +1.2 % on sin(2.3 t).
- Blink: every 3.4 s (seeded offset per character), open, half, shut, half, open, 0.033 s each. Mouth swap: old mouth
  shrinks out over 0.06 s, new one grows in with overshoot over 0.1 s. Eyes changing open to happy pass through shut
  for 3 frames.
- Particles are actors: 6 to 10 big particles (r 18 to 30) on purposeful paths; a burst = 14 dotted rays plus 4 dots
  from radius 150 to 330 px over 1 s. Never 30 tiny random ones.
- Colour changes spread from their cause (a second-colour copy grows from the contact point); never a global swap.
- Carriers across cuts: dots converge where the next object appears, or a diagram stays put across two shots.
- Loops use sin/cos only; a modulo on a position is a bug. Holds > 1 s get a float (+-6 px, 0.5 Hz), a pulse or a blink.
- Text holds >= 1.5 s after it settles. A camera push lasts >= 2.5 s.
- Banned: snaps (`t > X ? A : B` on a pose, face, colour or position), stamps or verdict plates slammed on
  ("DENIED", "CASE CLOSED"), any note that the voice is synthetic, motion that contradicts the narration.

### Words on screen

- Captions: Inter 800, 56 px, white `#ffffff` with a 7 px `#1b1238` outline; the spoken word turns yellow `#ffd23d`
  (fade 0.08 s in and out, lifts 4 px, scales to 1.06). 1 to 3 words per card; break at a pause > 0.22 s, after
  punctuation, or when the card would pass 24 characters (vertical) / 34 (landscape).
- Card motion: appears 0.03 s before its first word, scales 0.9 to 1.0 (outBack 2) and rises 14 px over 0.15 s;
  shrinks to fit if wider than W - 180 px (vertical) or W - 320 px (landscape).
- Position: centred in the band, 82 % down (vertical, y 1570 from top) or 90 % down (landscape, y 975 from top).
- Titles: Inter 800, 90 to 120 px, centred, every line the same size, max width 920 px (vertical) / 1500 px
  (landscape), placed at y +640 (vertical) or +400 (landscape), never in a corner. Hide captions during a title
  card whose words are the narration.
- Tags: pill labels 44 to 56 px text, padding 28 x 14 px, a 10 px darker "thickness" slab under the pill; always
  enter with a wipe.
- Every number and fact on screen matches the narration word for word.

### Sound

- Voice: one warm, curious narrator, about 150 to 170 words per minute (our choice; the source does not fix it).
- SFX on events (keep it sparse: on a 12-item grid keep the first and last pop only): pop or grow entrance = `pop`;
  wipe and line landing = `click`; slide = `whoosh` at -8 dB; dissolve = soft `whoosh` at -8 dB placed 0.2 s before
  the cut; burst = `riser` at -6 dB; clock and counting = `tick`; a coin or reward = `ding`.
- Music: one plucked "curious" bed around 100 bpm under the whole video, sitting about 30 to 33 dB below full scale,
  ducked under the voice. Darker "tense" bed only for risk sections. Optional room tone 48 dB down.
- Loudness: the source normalises to -16 LUFS; the shipped mix tool lands near -14 LUFS, which is fine for shorts.

### Route 0: the shipped engine

This style ships with its own engine: `flat` (runtime in `engines/flat/` of the engines folder, its own skill folder in `engine-skills/flat-explainer-video/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in this file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new flat my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```



### Route A: three.js

The look is flat 2D, so Route A draws on a 2D canvas (`#film`) inside the K1 harness. No WebGL needed.

1. `node TOOLS/new.mjs my-video --size 1080x1920 --fps 30 --dur 40` (use `--size 1920x1080` for landscape).
2. Voice to `my-video/audio/voice.wav`, script to `script.txt`, then
   `node TOOLS/captions.mjs my-video --audio audio/voice.wav --script script.txt --max-words 3`.
   Load `words.json` and `captions.json` in `FILM.ready` together with `document.fonts.load('800 56px Inter')`
   and `600 44px Inter` from `assets/`.
3. In `shots.js` keep a list of shots `{ t0, t1, build(), draw(ctx, t) }`. Build seeded data once (positions,
   dust, looks); `renderAt(t)` finds the active shot(s), draws each into an offscreen canvas, and composites. During
   the 0.42 s dissolve draw the outgoing shot, then the incoming one with alpha `outCubic(k)` and a 20 px drift.
4. Camera: per shot `z = (1 + 0.05 * inOutSine(k)) * (1 + 0.03 * (1 - outCubic(seg(t, t0, t0 + 0.4))))`; apply as
   `ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy)` around the focus point. Captions, grain and
   vignette are drawn AFTER, outside the camera.
5. Every solid element = a union of convex pieces (capsules, circles, polygons) drawn with the cut-shading helper
   below. Strokes under 14 px stay flat. Features (eyes, screens, doors) are clipped inside their parent's form.
6. Character = nested `save/translate/rotate` per bone (hips, thigh, shin, foot; shoulder, upper arm, forearm,
   hand; head; face). Poses are joint angle tables; blend with an eased weight; never spread a partial pose (always
   start from the full rest pose so no key is undefined).
7. Prove every new element alone at ~600 px on its real background with `node TOOLS/preview.mjs my-video --t <s>`
   (a temporary test shot) before any scene uses it.
8. Captions: draw the card for the current `captions.json` entry with the rules in Words on screen (snippet 3).
9. Finish: 4 grain tiles built once from a seeded PRNG (1-bit black/white noise, alpha 0.07), pick tile
   `floor(t * 60) % 4` and a seeded offset each frame; vignette as a radial gradient, black at alpha 0 at 55 % of the
   half-diagonal to 0.16 at 110 %.
10. Write `cues.json` from the same event list the shots use (`{ t, sfx, gain }`), then
    `node TOOLS/mix.mjs my-video --voice audio/voice.wav --music audio/music.mp3 --cues cues.json` (music: a CC0 or
    self-made plucked loop) and `node TOOLS/render.mjs my-video --audio out/mix.m4a`.

Snippet 1, shading cut from the outline (light top-left; canvas y is down, so "toward top-left" is -s, -s):

```js
function shaded(ctx, pieces, base, s = 6) {           // pieces: array of convex point lists [[x,y],...]
  const path = new Path2D();
  for (const p of pieces) { path.moveTo(...p[0]); p.slice(1).forEach(q => path.lineTo(...q)); path.closePath(); }
  ctx.save(); ctx.clip(path);                          // nothing below can leave the form
  ctx.fillStyle = mul(base, 0.8); ctx.fill(path);       // whole form in shade
  ctx.translate(-s, -s); ctx.fillStyle = base; ctx.fill(path);   // lit part = form AND shifted form
  ctx.restore();
}
const mul = (hex, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k)
  .toString(16).padStart(2, '0')).join('');
```

Snippet 2, timing on words and the pop:

```js
const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const outBack = (k, s = 1.9) => 1 + (s + 1) * (k - 1) ** 3 + s * (k - 1) ** 2;
const cue = (word, near) => WORDS.filter(w => w.w.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '') === word)
  .sort((a, b) => Math.abs(a.s - near) - Math.abs(b.s - near))[0]?.s ?? near;
const pop = (t, t0, d = 0.26) => t < t0 ? 0 : outBack(seg(t, t0, t0 + d), 2.2);   // scale factor
// use: const k = pop(t, cue('dopamine', 4.2)); if (k > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ... }
```

Snippet 3, caption card with the spoken word highlighted:

```js
function caption(ctx, t, y) {
  const c = CAPS.find(c => t >= c.start - 0.03 && t < c.end + 0.5); if (!c) return;
  ctx.font = '800 56px Inter'; ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
  const sp = 15, ws = c.words.map(w => ctx.measureText(w.w).width), tot = ws.reduce((a, b) => a + b) + sp * (ws.length - 1);
  const k = seg(t, c.start - 0.03, c.start + 0.15), fit = Math.min(1, (FILM.width - 180) / tot);
  ctx.save(); ctx.translate(FILM.width / 2, y + 14 * (1 - (1 - (1 - k) ** 3)));
  ctx.scale((0.9 + 0.1 * outBack(k, 2)) * fit, (0.9 + 0.1 * outBack(k, 2)) * fit);
  let x = -tot / 2;
  c.words.forEach((w, i) => {
    const next = c.words[i + 1]?.s ?? c.end + 0.5;
    const a = seg(t, w.s - 0.02, w.s + 0.06) * (1 - seg(t, next - 0.02, next + 0.06));
    ctx.lineWidth = 14; ctx.strokeStyle = '#1b1238'; ctx.strokeText(w.w, x, -4 * a);
    ctx.fillStyle = a > 0.5 ? '#ffd23d' : '#ffffff'; ctx.fillText(w.w, x, -4 * a);
    x += ws[i] + sp;
  });
  ctx.restore();
}
```
(`textAlign = 'left'`; a 7 px outline needs `lineWidth = 14` because half the stroke sits under the fill. For a smoother
highlight, draw the white word, then the yellow word on top with `globalAlpha = a`.)

### Route B: Blender MCP

Blender can do this look, but every pop, wipe and cut-shading band is more work than in code. Shortest workable recipe:

1. New scene "FlatShort". Resolution 1080 x 1920 (or 1920 x 1080), 100 %, 30 fps. Render engine EEVEE (no lighting is
   needed; Workbench also works for previews). Colour management view transform **Standard** (AgX or Filmic would
   wash the hex palette out), look None, exposure 0, gamma 1.
2. Camera "Cam": type Orthographic, ortho scale 19.2 for landscape (1 unit = 100 px) or 19.2 with sensor fit
   Vertical for 9:16; at (0, -10, 0) looking down +Y, or top-down at z 10. Keyframe the 5 % push as ortho scale x
   0.952 over each shot with Sine easing.
3. World colour black, strength 0. Backgrounds = a plane with a two-stop vertical gradient (Texture Coordinate >
   Separate XYZ > Color Ramp > Emission strength 1).
4. Every shape is a curve or mesh with an Emission shader (strength 1, colour from the palette). Cut shading: duplicate
   the form ("Pill_Shade", colour x 0.8, behind), and on the lit copy use a Boolean INTERSECT with a copy shifted
   -0.06 x / +0.06 z (6 px toward top-left). Keep 1 unit = 100 px so labels >= 0.44 units tall.
5. Text: Text objects with Inter 800 loaded from a local file, extrude 0, Emission white; outlines = a second text
   object with offset 0.07 in ink `#1b1238` behind it.
6. Character: an armature (hips, spine, head, arm and leg chains) with capsule meshes parented with bone parenting;
   pose with keyframes, F-curve interpolation Back (overshoot) for pops, Bezier ease for poses. Follow-through: add a
   Damped Track or just offset the forearm keys 2 to 3 frames later than the upper arm.
7. Pops: scale keyframes 0 > 1.12 > 1.0 at frames 0, 5, 8 from the word's frame (`round(word.s * 30)`).
8. Grain and vignette in the compositor: Ellipse Mask (width 1.1, height 0.62 for 9:16) > Blur 200 > Mix Multiply at
   factor 0.16 for the vignette; a Noise texture (scale 600) at factor 0.07 for grain (check node names in your
   version; the compositor node set changed in Blender 5).
9. Render PNG frames to `my-video/frames/`, encode to an mp4 with ffmpeg, then
   `node TOOLS/mix.mjs my-video --voice audio/voice.wav --music audio/music.mp3 --cues cues.json --mux out/blender.mp4`.
   Burn captions afterwards with the overlay page (see K4); do not build 200 caption text objects.

```python
import bpy
def flat_mat(name, hexcol):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    e = nt.nodes.new('ShaderNodeEmission'); o = nt.nodes.new('ShaderNodeOutputMaterial')
    rgb = [int(hexcol[i:i+2], 16) / 255 for i in (1, 3, 5)]
    e.inputs['Color'].default_value = (*[c ** 2.2 for c in rgb], 1)   # sRGB hex -> linear
    e.inputs['Strength'].default_value = 1.0
    nt.links.new(e.outputs[0], o.inputs[0]); return m
bpy.context.scene.view_settings.view_transform = 'Standard'
yellow = flat_mat('Hero_Yellow', '#ffcd1a'); yellow_shade = flat_mat('Hero_Yellow_Shade', '#cca414')
```

### Which route when

Pick Route A for almost every flat short: exact clipping for the cut shading, word-timed pops in one line each, and
the preview sheet makes snap checks cheap. Pick Route B only if the user already has a rigged Blender character or
wants the shapes to turn in 3D for a moment (a cell that rotates, a phone that flips); even then, do captions and the
mix with the tools.

### Shot cards

#### P09 Whole flat science short
- Makes: a complete 40 s vertical flat-vector explainer with a recurring character
- Route: three.js
- Settings: 1080x1920, 30 fps, 40 s, no internal downscale, cut shading top-left, grain 0.07, vignette 0.16, dissolve 0.42 s

~~~text
Make a 40 second vertical (1080 x 1920, 30 fps) flat-vector science explainer about [TOPIC: why your ears pop on a plane].
Write a 95 to 110 word script, voice it, and time every word.

Look:
Flat rounded shapes, no outlines, one light from the top-left: every solid shape has its shade (base colour x 0.8) cut from its own outline and a lit part shifted 6 px toward the top-left. Backgrounds are vertical gradients: sky #2c5bff to #2aa8ff for everyday scenes, night #0d0626 to #4c0a70 for "inside the body". One colour per idea for the whole video: yellow #ffcd1a = air pressure, mint #1ee8a0 = balanced, pink #ff4fa3 = discomfort. Fine monochrome grain at 0.07 and a vignette no stronger than 0.16.

Cast:
One original main character, "Wren": plum crop hair #2e1f3a, mint hoodie #1ee8a0, navy trousers #2b3990, round glasses, head circle r 104 px on a 630 px tall body, eyes r 15 with white catchlights. Wren stars in every scene and never changes design. Friendly neutral face by default.

Scenes:
8 to 10 scenes, a new one every 3 to 6 s, each one idea. Include: Wren in a plane seat, a cutaway ear (inner ear as a lilac chamber, the tube as a pipe), yellow air dots pushing on the eardrum, a swallow that opens the tube, a mint burst when pressure balances.

Motion:
Every spoken beat gets a visual event on its word. Objects pop in with an overshoot over 0.26 s, labels wipe in, lines draw on in 0.22 s. Wren blinks every 3.4 s, breathes, forearms trail. Poses and faces blend over 0.25 to 0.4 s, never snap. Dissolve every cut over 0.42 s, slow 5 % push-in per shot.

Words on screen:
Inter 800 captions, 56 px, white with a 7 px #1b1238 outline, 1 to 3 words per card, the spoken word in #ffd23d, centred 82 % down the frame. Nothing else enters that band. Labels at least 44 px, one centred title of 100 px.

Sound:
Pop on entrances, click on landing lines, soft whoosh on dissolves, a light plucked music bed about 30 dB under the voice.

Checks:
Show me one test frame at 2.0 s and a 12-frame sheet before the final render.
~~~

#### P10 Character jump with follow-through
- Makes: a 6 s shot of the main character jumping for joy with anticipation, squash and settle
- Route: three.js
- Settings: 1080x1920, 30 fps, 6 s, sky background, ground at 72 % down, captions on

~~~text
Make a 6 second vertical shot (1080 x 1920, 30 fps) of the main character celebrating on the word [WORD: "finally"].

Look:
Flat vector, no outlines, light from the top-left with shading cut from each shape's outline (shade = colour x 0.8, lit part offset 6 px up-left). Background gradient #2c5bff to #2aa8ff, ground band #1f6fd8 below a line 72 % down the frame with a 14 px lighter edge stripe. Soft contact shadow under the feet: black ellipse at 0.18 opacity, 300 px wide, 48 px tall, shrinking to 70 % while airborne.

Cast:
One original character, "Wren": plum crop hair #2e1f3a, mint hoodie #1ee8a0, navy trousers #2b3990, ink shoes #1b1238, skin #f6b48c with shade #e8986f. Head r 104 px, thigh 92 px, shin 88 px, upper arm 86 px, forearm 80 px. Stand Wren in the centre, scale 1.1.

Motion:
0 to 1.5 s: idle, breathing (head 3 px up and down at 2.3 rad/s), one blink (open, half, shut, half, open, 0.033 s each).
On the word: crouch 0.18 s (knees bend, body drops 30 px, squash to 1.08 x 0.92 pivoting at the feet), stretch to 0.92 x 1.1 on take-off, rise 160 px with ease-out, arms swing up into a cheer, then fall, squash on landing for 0.08 s, settle with one small overshoot.
Forearms trail the upper arms (follow-through); the hair tuft swings by up to 17 degrees and settles. Face goes from smile to happy eyes and a big grin through 3 frames of shut eyes. A burst of 14 dotted yellow #ffcd1a rays and 4 dots expands from 150 to 330 px around the head at the top of the jump.

Words on screen:
Captions in the band 77 % to 86 % down: Inter 800 56 px, white with 7 px #1b1238 outline, spoken word #ffd23d. Nothing else in that band.

Sound:
Pop at take-off, a riser on the burst, a soft thud on landing.

Checks:
Show four consecutive frames around the landing (0.033 s apart) to prove nothing snaps, then one frame at 2.0 s.
~~~

#### P11 Hub of icons landing
- Makes: an 8 s hub-and-spoke diagram where icons land on the words that name them
- Route: three.js
- Settings: 1920x1080, 30 fps, 8 s, night background, lines draw on 0.22 s, 5 icon badges

~~~text
Make an 8 second landscape shot (1920 x 1080, 30 fps) where a central idea connects to five causes as the narrator names them: [NARRATION: "Sleep depends on light, food, screens, stress and exercise."].

Look:
Flat vector on a night gradient #0d0626 to #4c0a70 with 5 barely visible soft discs and 22 slow dust dots (radius 2 to 5 px, opacity 0.4). Light from the top-left: every badge is a circle with its shade (colour x 0.8) and a lit part shifted 6 px up-left, cut from the outline. Grain 0.07, vignette 0.16.

Scene:
Centre: a large moon badge, ring radius 170 px, ring 18 px wide in lilac #a25cf0, filled with plum #2a0f52, a cream #fff3c4 crescent moon icon inside, at the left-centre third of the frame (x 760, y 540). Five smaller badges (radius 95 px) on an arc to the right and around: sun (yellow #ffcd1a), plate (orange #ff8a1c), phone (sky #2aa8ff), storm cloud (pink #ff4fa3), dumbbell (mint #1ee8a0). Icons at least 110 px. Each badge gets a 48 px Inter 800 tag under it.

Motion:
The moon badge pops in at the start (overshoot, 0.26 s). For each cause, on its word: a 10 px connector line draws from the moon to the badge position in 0.22 s, its round cap pops on landing, then the badge pops in, then the tag wipes in left to right. Once all five are in, each badge floats +-6 px on a slow sine, offset per badge. On "exercise", the moon ring pulses to 1.08 and back.

Words on screen:
Tags in white on the badge colour, 48 px. Captions at the bottom band (85 % to 95 % down): Inter 800 56 px, white with a 7 px #1b1238 outline, 1 to 3 words, the spoken word in #ffd23d. Keep every badge and tag above that band and 40 px from the edges.

Sound:
A click as each line lands, a pop per badge but silence the middle three, a calm plucked bed under the voice.

Checks:
Show one frame right after the last tag lands and one at 2.0 s before rendering.
~~~

#### P12 Inside the cell cutaway
- Makes: a 10 s inside-the-body shot where a colour change spreads from its cause
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 10 s, cell background, colour spread from contact point, 8 particle actors

~~~text
Make a 10 second vertical shot (1080 x 1920, 30 fps) inside the body showing [IDEA: insulin unlocking a cell so sugar can enter].

Look:
Flat vector, dark cell background gradient #1a0b35 to #22104a with drifting dust. No outlines. Light from the top-left; shading cut from each shape's outline (shade = colour x 0.8, lit part offset 6 px up-left). Meaning colours for the whole shot: yellow #ffcd1a = sugar, mint #1ee8a0 = the key messenger, lilac #a25cf0 = the cell. Never fade a warm colour over the dark ground; glows are opaque lighter tints of the background.

Scene:
A large lilac cell, 620 px wide, its wall a 26 px thick capsule ring, centred at 45 % down the frame. On its wall, a closed door shape in pink #ff4fa3. Eight yellow sugar balls (radius 26 px, each with a bottom-right crescent shade and a small white highlight dot) wait outside, above the cell. One mint key shape (120 px) floats in from the left.

Motion:
On "insulin": the key slides in from off-frame left with an overshoot and docks on the door. On "unlocking": the door colour changes to mint, but as a spread: a mint copy grows from the docking point outward over 0.4 s; no global swap. The door swings open (rotate 70 degrees about its hinge, ease out 0.35 s). On "sugar": the eight balls travel one by one (0.08 s apart) along curved paths through the door into the cell, each easing out over 0.6 s, and settle into a slow orbit inside (sine motion, no jumps). The cell pulses once to 1.04.

Words on screen:
One 52 px Inter 800 tag "insulin" wiping in beside the key. Captions in the band 77 % to 86 % down: 56 px, white with a 7 px #1b1238 outline, spoken word #ffd23d. Nothing in that band.

Sound:
Whoosh as the key slides, a click as it docks, soft ticks for the first and last sugar ball only.

Checks:
Show 4 consecutive frames across the colour spread to prove it grows from the dock and does not swap, then one frame at 2.0 s.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| The previous scene just vanished at a cut | Every cut is a 0.42 s dissolve unless an object carries over exactly |
| A face jumped straight to the next expression | Blink and mouth changes go through in-betweens (half, shut; old mouth out 0.06 s, new in 0.1 s); head turns ease over 0.25 to 0.4 s |
| Particles appeared out of thin air on top of the head | Things that come FROM an object are drawn before it and start hidden behind it; decide layer order per scene |
| A container leaked where there was no hole | Show a hole below the fluid line, drops fall under gravity, land and leave a puddle |
| A "ZzZ" loop jumped back to its first frame | Loops use sin/cos or fade at the wrap; never a modulo on a position |
| Hands read as blobs when holding things | Design the hand: palm, fingers on one edge, thumb in front on the other |
| Objects "just changed colour" | Grow a second-colour copy from the cause (binding site, contact point) |
| A jump looked like frames switching | Continuous weights: crouch, stretch, airborne, squash, settle; squash pivots at the feet |
| Pill shading spilled outside the pill | Shading is always the form clipped to itself (snippet 1); never a loose strip laid on top |
| Captions collided with content in 10 of 14 scenes | Reserve the band (77 % to 86 % down vertical, 85 % to 95 % landscape); nothing but ground in it |
| Labels at 26 to 34 px were unreadable on a phone | Labels >= 44 px, icons >= 110 px, titles 90 to 120 px |
| Everything crowded in the top half | Use the whole content column; visual centroid around +150 px above centre |
| The character looked sad by default | Neutral brows, smile as the default face |
| 1 to 3 s holds with nothing moving | Secondary motion on every hold: blink, breathe, float, pulse |
| A burst flew AWAY from the brain on "the brain uses it" | Motion must say what the narration says: dots flow INTO the brain |
| 30 identical particles raining read as noise | 6 to 10 big actors on deliberate paths |
| A highlight ring stayed on the old item after focus moved | When focus moves, move or remove every indicator tied to it |
| Translucent yellow halos over purple went brown; a 0.32 vignette browned orange corners | Opaque lighter tints for glows; vignette <= 0.16 |
| A clock with both hands on 12 read as one hand | Clocks show 10:10 |
| A partial pose blend returned undefined keys and the head vanished | Always blend from the full rest pose; check frames around every pose change |

### Ship check

- [ ] Test frame at 2.0 s and a 12-frame sheet reviewed before the full render.
- [ ] Every element proven alone at ~600 px: no shade, highlight or detail outside its form.
- [ ] Shading everywhere: shade bottom-right, lit top-left, offset 4 to 7 px, same on neighbours.
- [ ] No pixel of content inside the caption band while a caption is on (check 3 frames per scene).
- [ ] Nothing within 40 px of the frame edge after the 5 % push.
- [ ] Labels >= 44 px, icons >= 110 px, titles 90 to 120 px, centred.
- [ ] Each steady frame fills >= 15 % of the content zone, unless emptiness is the idea.
- [ ] 4 consecutive frames (0.033 s apart) around every pose, face, colour change and cut: no snaps.
- [ ] Every scene change is a dissolve or a deliberate carry-over; no hold > 1 s without motion.
- [ ] The main character looks identical in every scene and has a contact shadow on every ground.
- [ ] Every on-screen fact and number matches the narration exactly.
- [ ] Each visual event starts within 0.1 s of its word (spot-check 5 events against `words.json`).
- [ ] Vignette <= 0.16, grain about 0.07, no brown mud from warm-over-cool transparency.
- [ ] No stamp or verdict overlay, no note that the voice is synthetic.
- [ ] Final file: correct size and fps (ffprobe), duration within 0.1 s of the voice, loudness -16 to -14 LUFS.

---

## S04. MS Paint stick figures

Scribbly paint-program explainers: big-head stick figures with flat bucket fills and black mouse-drawn outlines,
a new still picture for every clause of the narration (2 to 3 s each), the chapter title in caps at the top of every
frame, red and yellow outlined labels, date cards and crude maps. Good for history, folklore, odd-facts and science
stories told fast. Typical length 3 to 15 min, 16:9 only. No music, no sound effects: the voice carries it.
**Best route:** three.js harness with a plain 2D canvas (each picture is a still drawn once and cached; the low-res,
no-anti-aliasing look is a pixel operation that code does exactly).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 16:9 only |
| Master resolution | 1920 x 1080 |
| Internal resolution | 960 x 540, doubled with nearest-neighbour (every drawn pixel becomes a 2 x 2 block) |
| Frame rate | 30 fps; pictures are stills, nothing moves inside a shot except a beat that adds an element |
| Coordinates below | internal units (960 x 540), y measured UP from the bottom unless stated; master px = units x 2 |
| Palette (classic paint program) | black `#000000`, white `#ffffff`, gray `#808080`, dark gray `#404040`, silver `#c0c0c0`, light gray `#e0e0e0`, red `#ff0000`, maroon `#800000`, yellow `#ffff00`, light yellow `#ffff80`, gold `#ffc000`, orange `#ff8040`, dark orange `#ff6000`, brown `#804000`, light brown `#c08040`, tan `#e0b070`, dark green `#004040`, green `#008000`, lime `#00c000`, light green `#80ff80`, olive `#808000`, cyan `#80ffff`, aqua `#00ffff`, teal `#008080`, light blue `#8080ff`, blue `#0080ff`, dark blue `#004080`, navy `#000080`, purple `#800080`, magenta `#ff00ff`, pink `#ff8080`, light pink `#ffc0c0`, sky `#a0e0ff`, sea `#0060c0`, deep `#003070` |
| Skins | white `#ffffff` (narrator), light `#ffd8b0`, tan `#e0a070`, brown `#a06030`, dark `#603818`; fantasy green `#80c080`, gray `#c0c0c0`, blue `#a0c0ff` |
| Line weights | figure limbs and spine 5 units (10 px), shape outlines 3 units (6 px), face strokes 3 units, small details 2 units; round caps |
| Wobble | outlines subdivided every 14 units (lines every 12) and each point jittered by up to +-1.2 units (ovals +-0.8, long ground edges +-2) |
| Fills | flat bucket fills, no gradients, no shading, no anti-aliasing; the only texture is the airbrush (random 2 x 2 unit squares) |
| Fonts | Comic Neue (open licence) regular for everything, bold only for big cards; any similar open-licence comic hand font. Text alpha thresholded at 50 % so letters are aliased like a paint text tool |
| Camera | none: fixed full-frame picture, no pans, no zooms |
| Post | none: no grain, no vignette, no blur; the 2 x 2 pixel doubling IS the finish |
| Shot length | mean 2.9 s, median 2.3 s; 1 s punch pictures allowed; never more than 4.5 s on one picture |
| Transitions | hard cuts only, placed 0.06 s before the first word of the clause |

### Cast

Every figure is drawn by code with a bone rig; nothing is a bitmap. (If the session has an image generator connected,
you may use it for one detailed creature that the rig cannot draw; otherwise draw it from shapes like everything else.)

- Bones (internal units, size M): head radius 40 (diameter 80, about the torso length), spine 72, neck 6, upper arm
  46, forearm 44, thigh 48, shin 46, foot 11 (feet only in side poses). Shoulders 3 units below the top of the spine;
  hips at the spine root. A standing M figure is about 250 units tall (46 % of the frame).
- Sizes: XS 0.45, S 0.65, M 1.0, L 1.3. XL = reaction close-up at scale 2.5, head and shoulders only, the head centred
  at 54 % up, legs off-frame.
- Drawing: limbs are 5-unit black segments with round caps; the head is a black disc of radius R + 2.5 with a skin disc
  of radius R - 1.5 on top (this gives a 4-unit outline). No hands. Held items attach at the forearm end with a
  4-unit black dot over the grip.
- Face (front view): eyes at (+-0.36 R, 1.16 R above the head base), eye radius 0.29 R (0.34 R when shocked or scared),
  white with a 2-unit black rim, black pupil 0.45 x eye radius (0.32 when shocked), pupils shift 0.45 x eye radius for
  look left/right/up/down. Side view: one eye at (0.45 R, 1.18 R), mouth at 0.62 R forward.
- Mouth at 0.52 R: open mouths are maroon `#800000` ovals with a black outline and a pink `#ff8080` tongue in the
  lower half; talk 0.24 x 0.2 R, yell 0.32 x 0.28 R, shock 0.24 x 0.32 R. Smile = an arc; sad/angry = an inverted arc.
- Brows (3-unit strokes, 1.45 x eye radius above the eye): angry tilt +0.5, yell +0.4, worried -0.45, sad -0.5,
  scared -0.4, think +0.15. A blue `#0080ff` sweat drop beside the head for scared and worried. X eyes = dead.
- Expressions: neutral talk smile happy shock scared worried angry sad smug confused dead sleep think yell.
- Poses (joint angle tables): front: stand, talk, shrug, present, point left/right/up, wave, cheer, scared, hips,
  think, facepalm, crossarms, pray, fight, holdup, sit, dance. Side: stand, walk, run, point, offer, carry, push, pull,
  throw, dig, kneel, crouch, lie, fall, jump, bow, sneak, ride. Side poses face right; mirror for left.
- Identity = skin tone plus one or two accessories: pith helmet (tan `#e0b070`), top hat (black with a red band),
  viking helmet (silver with white horns), crown (gold `#ffc000`), wizard hat (navy with yellow dots), hard hat
  (yellow), turban, hood (brown), moustache, full beard, glasses. Define each person ONCE (skin, hat, hair, clothes)
  and reuse the same definition all video.
- The narrator: a plain white-headed figure, no accessories, used for asides and reaction close-ups.
- Animals: drawn as filled wobbly shapes with a black 3-unit outline, a dot eye with a white highlight, stick legs
  5 units. Variants: angry brows, running legs, a tiny helmet or crown.
- Never: shading, gradients, thin elegant lines, realistic hands, a person's look changing between shots.

### Stages

- Each set paints the whole frame and returns its ground line (where feet stand). White and paper sets: ground at 60.
  Outdoor sets: a filled ground band whose wobbly top edge runs at 150 to 170 (points at x -20, 240, 480, 720, 980
  offset +4, -4, +6, -3, +3), figures stand at 90 to 110. Sea: water to 220, ground 200. Space: 270.
- Set list with fills: white (white); paper (light yellow with 14 ruled lines every 36 units in `#e0d890`); field (sky,
  lime band, olive dirt patches, 26 green grass ticks); desert (sky, gold band, 18 light-brown streaks); snow (cyan
  sky, silver mountain range with white caps, white band); forest (9 trees); village (3 huts); town (4 houses in light
  yellow, pink, tan); city (a skyline block, gray band, white road dashes); sea; beach; underwater; night (navy, 40
  yellow plus-shaped stars, a moon, dark green band); sunset glow (purple, maroon, dark orange, orange, gold stripes);
  space; storm (gray, 2 rain clouds, 60 blue rain streaks); volcanic (maroon sky, dark gray, orange lava pools); cave;
  indoor (light yellow wall, tan floor, a window); lab (white, silver bench, 5 coloured flasks); arena.
- Extra life (seeded per shot): 2 small clouds and 3 tiny birds in the sky, 3 small rocks/bushes/stumps on the ground.
- Positions: L 18 %, CL 33 %, C 50 %, CR 67 %, R 82 % across; or exact x,y in percent (y up from the bottom).
- Keep every floating thing below 85 % height: the chapter title lives above it.
- Maps: a light yellow or sea-blue frame, land as lime blobs with a wobbly 3-unit outline, rivers as 3-unit blue lines,
  a red dashed route, a red X, a yellow outlined place label. Trace land shapes by eye from a public-domain map
  (OpenStreetMap or Wikimedia Commons; record the credit) and simplify to 10 to 30 points.
- Shot types by frequency: scene with acting figures; reaction close-up (XL) after every surprising fact; text card
  (white frame, one big date/number/name); labelled scene; diagram (cross-section layers, arrows, dashed distance,
  measure bars, before/after); symbol shot (one big X, question mark, check, hourglass); spectacle (explosion, meteor,
  flames filling the frame).

### Motion law

- One clause = one picture. Split the narration at commas and at every new noun, number, place, person or claim.
  Target 2 to 3 s per picture, 1 s punch pictures are fine, never more than ~4.5 s.
- A picture appears 0.06 s before the first word of its clause and stays until the next one: hard cut, no fades.
- Inside a picture, the only change allowed is a beat: an element appears (instantly, no pop) when its word is spoken.
  Use beats for the second half of a comparison, an X after "no crater", an arrow after "so".
- No line boil: the reference style is still pictures, so each picture is drawn once from its seed and held. The same
  seed per shot keeps re-renders identical.
- No camera moves, no easing, no tweening. Energy comes from cutting fast and from faces.
- One idea per picture: a clause with two nouns becomes two pictures or one picture plus a beat.
- Banned: stamps or boxed verdict words slammed on ("DENIED", "CASE CLOSED"), any note that the voice is synthetic,
  smooth vector motion, music.

### Words on screen

- Chapter header: the chapter title in CAPS, Comic Neue regular 24 units (48 px), black, centred, 20 units (40 px)
  from the top; white outline on dark sets (night, space, underwater, cave). It is on every frame of the chapter.
- Labels: 40 units (80 px) by default, 32 to 56 for variety. Red `#ff0000` for facts, numbers and warnings; yellow
  `#ffff00` for names, places and dates; blue or green only for science terms. Black outline width = max(1.5,
  size / 14) units on coloured text; black text has no outline.
- Cards: white frame, one label at 54 units (108 px), centred at 50 % across and 55 % up, red or yellow.
- Speech and thought bubbles: white wobbly ovals with a 3-unit outline, text 24 units black, no outline.
- Photo frames: silver border, caption 26 units red below.
- No running captions: the labels and the header are the text. (If the platform needs subtitles, add them as a
  separate subtitle track, not burned in.)

### Sound

- Voice only: one narrator, fast, about 210 words per minute, about 10 words per picture. Cut pauses between
  sentences to 0.22 s. If the voice must fit a target length, speed it up with a pitch-preserving tempo of at most
  1.15.
- No music, no room tone, no sound effects. Loudness: the cleaned voice normalised (source target -16 LUFS; the
  shipped mix tool lands near -14 LUFS, which is fine).

### Route 0: the shipped engine

This style ships with its own engine: `stickman` (runtime in `engines/stickman/` of the engines folder, its own skill folder in `engine-skills/stickman-explainer/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in this file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new stickman my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `stickman` (paint-program stick figure explainer, 16:9 only: drawn at 960 x 540, doubled to 1920 x 1080
with hard pixels). Sample: `samples/stickman`. Runs on the host page: `engine.mjs frame / sheet / check / render`.

**project.json settings that matter**
- `format`: `landscape` (there is no vertical layout).
- `brand.color` (`#rrggbb`): becomes the `accent` colour of labels, number cards and text without `c=` (red when unset).
- `detail` (false), `web` (`{ "on": false }`): `web.on` only switches on the app's photo search; leave it off.
- `images`: `{ key: file }` under `assets/` for `photo <pos> img=<key>` (a framed picture with a caption).

**Read first (paths in the pack)**
1. `engine-skills/stickman-explainer/references/script.md` (the shot language: `>` lines, `set`, `cast`, positions, beats)
2. `engine-skills/stickman-explainer/references/catalog.md` (every pose, face, hat, held item, prop and backdrop name)
3. `engine-skills/stickman-explainer/references/style.md` (one clause = one picture, 2 to 3 s each; label colours)

**Scene shape:** a scene file calls `script(\`...\`)` from `'../engine.js'` once. Every `>` line holds its narration word
for word; the engine finds those words in `audio/timeline.json` and starts the picture 0.06 s before them (no times
in the scene). `@word` in front of a line makes it appear when that word is spoken.

**App-only steps in the skill docs, and what to use instead**
- `make_sprites` (people and animals drawn by an image service into `assets/sprites`): not available. Use the seed
  narrator that ships in `engines/stickman/sprites` (`cast narr`, 17 poses/faces: pointR, pointL, pointUp, talk,
  shrug, crossarms, crouch, stand, lie, and XL close-ups smug / confused / think / worried). Every other person, every
  animal and any pose the seed set lacks is drawn by the built-in procedural rig (clean, but not hand-drawn).
- `web_image` (photos from a picture library): put a public-domain picture in `assets/`, list it in `images`, credit it
  in the description. Or `photo <pos> set=sea prop=volcano` for a framed mini backdrop drawn in code.
- `check_preview` / `render_frames`: `engine.mjs check` and `engine.mjs frame --times a,b,c --scale 0.5` / `sheet`.
  Unknown names in a script are printed as engine messages with file:line.
- Voice timing: `captions.mjs` on the voice, then `engine.mjs timeline <dir>` writes `audio/timeline.json`.
- Sound: the style is voice only (no music, no effects). `mix.mjs --voice audio/voice.wav --lufs -16 --mux out/final.mp4`.

**What a user without any image service can and cannot do**
- Can: the full paint look (25 backdrops, 128 props, cards, labels, arrows, diagrams), the seed narrator in his
  17 sprite poses, every other figure from the procedural rig, real photos they supply themselves.
- Cannot: new hand-drawn sprites for their own cast (no make_sprites); those people stay procedural.

- Sound events: `node TOOLS/engine.mjs events <dir>` writes what the scenes scheduled to `out/events.json` and a draft
  `cues.engine.json` already mapped to the built-in sounds of `mix.mjs`; review it, then use it as `cues.json`.

**Limits hit**
- The engine loads sprites from `<project>/assets/sprites/`; the tool serves the seed sprites that ship with the engine
  from there automatically, and your own files in `<project>/assets/sprites/` win over them.
- `measure` is a vertical bar with no text; for a distance use `arrow ... len=` plus a `text` label.

### Route A: three.js

Draw each picture on a 960 x 540 offscreen 2D canvas, snap it to the palette, and blit it doubled onto `#film`.

1. `node TOOLS/new.mjs my-video --size 1920x1080 --fps 30 --dur 180`.
2. Put the voice in `my-video/audio/voice.wav` and the script in `script.txt`, then
   `node TOOLS/captions.mjs my-video --audio audio/voice.wav --script script.txt --max-words 3` (you use
   `words.json` only, for shot and beat timing).
3. Write the shot list as data in `shots.js`: `{ say: 'In 1932, the farmers', set: 'desert', title: 'THE BIRD WAR',
   items: [...], beats: [{ word: 'farmers', items: [...] }] }`. Find each shot's start by matching the first words of
   `say` in `words.json` in order; `t0 = firstWord.s - 0.06`. Leave no clause out and keep the order.
4. Load Comic Neue regular and bold from `assets/` in `FILM.ready`.
5. Drawing kit (snippet 1): `wob(points)`, `shape(points, fill)` = flood fill then a 3-unit black outline,
   `limb(a, b)` = 5-unit black segment, `oval`, `box`, `spray` (airbrush). Use a seeded PRNG reset per shot (seed =
   shot index x 7 + 1) so a picture is identical every time it is drawn.
6. Rig (snippet 2): nested transforms per bone, angles from pose tables, head and face drawn last except for poses
   that touch the face.
7. Text: draw at 2 x on a small canvas, threshold alpha at 128 (snippet 3 does this for the whole picture anyway).
8. Kill anti-aliasing: after a picture is drawn, map every pixel to the nearest palette colour used in that picture
   (snippet 3). Canvas strokes are always anti-aliased; this pass makes them hard-edged like a paint program.
9. Cache: one ImageBitmap per (shot, beat count). `renderAt(t)` picks the active shot and beat and draws the cached
   picture with `imageSmoothingEnabled = false` at 2 x. Frames are cheap after the first.
10. Check: `node TOOLS/preview.mjs my-video --sheet 12`, then `--t` on any picture in doubt.
11. Mix voice only: `node TOOLS/mix.mjs my-video --voice audio/voice.wav` (no music, no cues), then
    `node TOOLS/render.mjs my-video --audio out/mix.m4a`.

Snippet 1, the mouse-drawn wobble and the fill-plus-outline:

```js
let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function wob(pts, amt = 1.2, step = 14, closed = true) {
  const out = [], n = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], k = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let j = 0; j < k; j++) out.push([a[0] + (b[0] - a[0]) * j / k + (rnd() - .5) * 2 * amt,
                                          a[1] + (b[1] - a[1]) * j / k + (rnd() - .5) * 2 * amt]);
  }
  if (!closed) out.push(pts[pts.length - 1]); return out;
}
function shape(g, pts, fill, line = 3, amt = 1.2) {     // g: 960x540 context with y flipped (setTransform(1,0,0,-1,0,540))
  const q = amt ? wob(pts, amt) : pts;
  g.beginPath(); q.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath();
  g.fillStyle = fill; g.fill();                          // the bucket fill
  if (line) { g.lineWidth = line; g.lineJoin = g.lineCap = 'round'; g.strokeStyle = '#000'; g.stroke(); }
  return q;
}
```

Snippet 2, a big-head figure from a pose table (angles in degrees, front view):

```js
const DIM = { R: 40, spine: 72, upper: 46, fore: 44, thigh: 48, shin: 46 };
function figure(g, x, y, s, pose, skin = '#ffffff', face = drawFace) {
  const D = Math.PI / 180, seg = (l) => { g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -l); g.stroke(); g.translate(0, -l); };
  g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 5; g.lineCap = 'round'; g.strokeStyle = '#000';
  for (const k of ['L', 'R']) { g.save(); g.rotate(pose['thigh' + k] * D); seg(DIM.thigh); g.rotate(pose['shin' + k] * D); seg(DIM.shin); g.restore(); }
  g.beginPath(); g.moveTo(0, 0); g.lineTo(0, DIM.spine + 6); g.stroke();
  for (const k of ['L', 'R']) { g.save(); g.translate(0, DIM.spine - 3); g.rotate(pose['upper' + k] * D); seg(DIM.upper);
    g.rotate(pose['fore' + k] * D); seg(DIM.fore); g.restore(); }
  g.save(); g.translate(0, DIM.spine + 6);
  g.fillStyle = '#000'; g.beginPath(); g.arc(0, DIM.R, DIM.R + 2.5, 0, 7); g.fill();
  g.fillStyle = skin;  g.beginPath(); g.arc(0, DIM.R, DIM.R - 1.5, 0, 7); g.fill();
  face(g, DIM.R); g.restore(); g.restore();
}
// y-up context: 0 deg = limb hangs straight down, positive = counter-clockwise
// stand: { thighL: -12, shinL: 0, thighR: 12, shinR: 0, upperL: -25, foreL: -10, upperR: 25, foreR: 10 }
// cheer: upperL: -150, foreL: -10, upperR: 150, foreR: 10
```
(Wobble the head outline with `wob(circle points, 0.8)` instead of `arc` for the hand-made look.)

Snippet 3, palette snap (removes anti-aliasing) and the doubled blit:

```js
function snap(cv, pal) {                                 // pal: array of [r,g,b] used in this picture
  const g = cv.getContext('2d'), im = g.getImageData(0, 0, cv.width, cv.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    let best = 0, bd = 1e9;
    for (let j = 0; j < pal.length; j++) { const p = pal[j], e = (d[i] - p[0]) ** 2 + (d[i + 1] - p[1]) ** 2 + (d[i + 2] - p[2]) ** 2; if (e < bd) { bd = e; best = j; } }
    d[i] = pal[best][0]; d[i + 1] = pal[best][1]; d[i + 2] = pal[best][2]; d[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
}
// in renderAt: film.imageSmoothingEnabled = false; film.drawImage(cachedPicture, 0, 0, 1920, 1080);
```

### Route B: Blender MCP

Honest verdict: Blender is a poor fit. The style has no depth, no light and no motion, and Grease Pencil smooths
lines unless you fight it. It works if the user insists, because each picture is a single still:

1. Scene "PaintPictures": resolution 960 x 540, 100 %, render engine EEVEE, film filter size 0.0 px (closest to no
   anti-aliasing; check the name in your version), transparent off. Colour management **Standard**, look None:
   paint-program colours must come out exactly as their hex values.
2. Camera "Cam": Orthographic, ortho scale 9.6 (1 unit = 100 internal px), at (4.8, -10, 2.7) looking along +Y, so the
   frame spans x 0 to 9.6, z 0 to 5.4. World colour white, strength 1 (only for the background colour).
3. One Grease Pencil object per picture ("Pic_012"). Materials: one per palette colour, stroke and/or fill, solid,
   no texture. Stroke thickness: limbs 10 px at 960 wide, outlines 6 px (in Blender 4.3+ Grease Pencil v3 radius is in
   scene units: 0.025 units = 5 internal px wide; check the property name in your version).
4. Build strokes from Python with the same wobble as snippet 1 (subdivide every 0.14 units, jitter +-0.012); fill
   shapes with a fill material, outline strokes in black on top. Figures use the bone lengths from Cast x 0.01.
5. Text: Text objects with Comic Neue, Emission colour, a black copy enlarged with offset 0.02 behind for the outline.
6. Render each picture to `frames/pic_012.png` (one still per shot and per beat), then build the timeline with an
   ffmpeg concat list (`file pic_012.png` + `duration 2.34`), scale x 2 with `-vf scale=1920:1080:flags=neighbor`,
   and `node TOOLS/mix.mjs my-video --voice audio/voice.wav --mux out/blender.mp4`.

```python
import bpy, random
def wob(pts, amt=0.012, step=0.14, seed=7):
    random.seed(seed); out = []
    for (x0, z0), (x1, z1) in zip(pts, pts[1:] + pts[:1]):
        k = max(1, round(((x1 - x0) ** 2 + (z1 - z0) ** 2) ** 0.5 / step))
        for j in range(k):
            out.append((x0 + (x1 - x0) * j / k + random.uniform(-amt, amt), z0 + (z1 - z0) * j / k + random.uniform(-amt, amt)))
    return out
scene = bpy.context.scene
scene.render.resolution_x, scene.render.resolution_y = 960, 540
scene.view_settings.view_transform = 'Standard'
```

### Which route when

Route A, nearly always: the whole look is flat pixels, pictures are cached stills, and the palette snap gives the
real no-anti-aliasing edge. Route B only for a user who wants to hand-draw extra figures with a tablet in Grease
Pencil and export them as stills; even then, assemble the timeline and the voice with the tools.

### Shot cards

#### P13 Whole paint-program history video
- Makes: a complete 3 minute MS Paint stick-figure history explainer
- Route: three.js
- Settings: 1920x1080, 30 fps, 180 s, internal 960x540 doubled nearest-neighbour, no anti-aliasing, hard cuts, voice only

~~~text
Make a 3 minute landscape video (1920 x 1080, 30 fps) in a scribbly MS Paint stick-figure style about [TOPIC: the town that tried to move a whole church on log rollers].
Write a 600 to 640 word script in 3 chapters, fast and punchy, then record or synthesise one narrator at about 210 words per minute with pauses cut to 0.22 s.

Look:
Draw every picture at 960 x 540 and double it with nearest-neighbour to 1920 x 1080, no anti-aliasing, no gradients, no shading, no grain. Classic paint palette only: black #000000, white #ffffff, red #ff0000, yellow #ffff00, lime #00c000, sky #a0e0ff, gold #ffc000, brown #804000, tan #e0b070, gray #808080, navy #000080. Flat bucket fills with black wobbly outlines (3 px at 960 wide, points jittered up to 1.2 px every 14 px).

Cast:
Every figure is drawn in code: big round heads (radius 40 px at 960 wide, about the torso length), 5 px black stick limbs, no hands, eyes with pupils, brows and open mouths with a tongue. Define each person once by skin tone plus one or two accessories (an original mayor with a top hat and a moustache, a carpenter with a hard hat) and reuse them unchanged. A plain white-headed narrator for reactions.

Shots:
One clause = one new still picture, 2 to 3 s each, never longer than 4.5 s, cut 0.06 s before the clause's first word. Mix scenes with acting figures, XL reaction close-ups after every surprising fact, white date cards, a crude map with a red dashed route, a cross-section diagram, one symbol shot (a big question mark).

Words on screen:
The chapter title in caps at the top centre of every frame, 48 px black (white outline on dark sets). Labels in Comic Neue with a black outline: red for facts and numbers, yellow for names, places and dates. Nothing floats above 85 % height. No running captions.

Sound:
Voice only. No music, no sound effects.

Checks:
Show me one test frame at 2.0 s and a 12-frame sheet before the final render.
~~~

#### P14 Reaction close-up punchline
- Makes: a 3 s two-picture beat: a fact picture, then a huge shocked face
- Route: three.js
- Settings: 1920x1080, 30 fps, 3 s, internal 960x540, palette snap, hard cut

~~~text
Make a 3 second landscape beat (1920 x 1080, 30 fps) in the MS Paint stick-figure style for the line [LINE: "The bridge was finished in 1871. It had no river."].

Look:
Draw at 960 x 540, double with nearest-neighbour, no anti-aliasing: snap every pixel to the paint palette after drawing. Flat fills, black wobbly outlines 3 px, limbs 5 px (all at 960 wide). No shading, no gradients, no camera move.

Picture 1 (first clause, about 1.8 s):
Set: sky #a0e0ff with a lime #00c000 ground band whose wobbly top edge sits at 155 px from the bottom. A long brown #804000 wooden bridge with tan #e0b070 planks spans the middle over plain dry ground. A small original engineer figure with a yellow hard hat stands proudly on it, hands-on-hips pose, smug face. A yellow #ffff00 label "1871" with a black outline, 40 px at 960 wide, at 50 % across and 78 % up.

Picture 2 (second clause, hard cut 0.06 s before "It"):
An XL reaction close-up of the plain white-headed narrator: head radius 100 px at 960 wide, centred, head at 54 % up, shoulders and the top of the stick body visible, legs off-frame. Shock face: big eyes (radius 0.34 of the head) with small pupils, brows raised, open maroon #800000 mouth with a pink #ff8080 tongue, a blue #0080ff sweat drop beside the head. White background.

On both pictures:
The chapter title "THE DRY BRIDGE" in caps, 24 px at 960 wide, black, top centre, 20 px from the top. Nothing above 85 % height except the title.

Sound:
Voice only.

Checks:
Show one frame from each picture; confirm no grey anti-aliased edge pixels remain.
~~~

#### P15 Red route on a map
- Makes: a 6 s map sequence with a date card, a route and a labelled destination
- Route: three.js
- Settings: 1920x1080, 30 fps, 6 s, 3 pictures plus one beat, internal 960x540, hard cuts

~~~text
Make a 6 second landscape sequence (1920 x 1080, 30 fps) in the MS Paint stick-figure style for: [NARRATION: "In 1789, a crew of nine set off from the south coast, sailed for forty days, and landed on an island nobody had mapped."].

Look:
Everything drawn at 960 x 540 and doubled with nearest-neighbour; no anti-aliasing, flat fills, black wobbly outlines 3 px. Paint palette: sea #0060c0, light yellow #ffff80, lime #00c000, red #ff0000, yellow #ffff00, white, black.

Picture 1 ("In 1789,"): a date card: white background, "1789" centred at 50 % across and 55 % up, Comic Neue bold 54 px at 960 wide, yellow with a black outline.

Picture 2 ("a crew of nine set off from the south coast,"): sea set: sky top, sea #0060c0 up to 220 px with cyan wave ticks, a small brown boat with a white sail carrying nine tiny stick figures (size XS, scale 0.45), one wearing an original captain's hat.

Picture 3 ("sailed for forty days, and landed on an island nobody had mapped."): a crude map: light yellow #ffff80 frame with a wobbly black border, sea-blue water, two lime land blobs with wobbly black outlines (one big coast at the bottom left, one small island at the top right). A red dashed route of 5 px dashes curves from the coast to the island. Beat on "landed": a red X appears on the island. Beat on "nobody": a yellow outlined label "???" appears beside it, 40 px.

On all pictures:
Chapter title "THE LOST ISLAND" in caps, top centre, 24 px at 960 wide, white outline on the sea picture. Nothing floats above 85 % height. Cut 0.06 s before each clause's first word.

Sound:
Voice only, no music, no effects.

Checks:
Show one frame from each picture and one after each beat.
~~~

#### P16 Cross-section diagram picture
- Makes: a 5 s diagram picture explaining layers underground, with beats
- Route: either (better: three.js)
- Settings: 1920x1080, 30 fps, 5 s, one picture plus 2 beats, internal 960x540, palette snap

~~~text
Make a 5 second landscape picture (1920 x 1080, 30 fps) in the MS Paint stick-figure style for: [NARRATION: "Under the farm, there were three layers: soil, clay, and a pocket of salt water."].

Look:
Drawn at 960 x 540 and doubled with nearest-neighbour, no anti-aliasing (snap every pixel to the palette), flat bucket fills, black wobbly outlines 3 px, limbs 5 px. No shading, no gradients, no camera move.

Picture:
Top 30 % of the frame: sky #a0e0ff with a lime #00c000 ground strip, a small red barn and one original farmer stick figure (tan skin #e0a070, straw hat in gold #ffc000, holding a shovel) standing on the surface at 30 % across, scared face, looking down.
Below: a cross-section box 640 px wide (at 960 wide) with three stacked bands, each with a wobbly 3 px outline: soil in brown #804000 (top), clay in light brown #c08040 (middle), and a rounded pocket in blue #0080ff inside the bottom band of dark gray #404040. A black label column to the right of the bands, Comic Neue 22 px: "SOIL", "CLAY".
Beat on "salt": the blue pocket gets airbrush speckles in white (2 x 2 px squares, about 120 of them) and a label "SALT WATER" in blue with a black outline, 32 px. Beat on "pocket": a red arrow 5 px thick points from the farmer's feet down to the pocket.

Text:
Chapter title "THE SINKING FARM" in caps, top centre, 24 px at 960 wide, black. Keep everything else below 85 % height.

Sound:
Voice only.

Checks:
Show one frame before the beats and one after both beats; check that every label is readable and nothing overlaps the title.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| A skipped clause left the previous picture on screen far too long | Every clause gets a picture, in order; no picture longer than 4.5 s |
| Floating props crashed into the chapter title | Keep floating things below 85 % height |
| A line with two nouns crammed both into one picture | Split into two pictures, or bring the second noun in as a beat on its word |
| Items placed "at the hand" drifted off when the pose changed | Attach held items to the forearm end of the rig, with a black dot over the grip |
| Figures on a horse or a boat stood on the ground under it | Give riders and passengers explicit x,y positions (not ground-planted) |
| The same person looked different in two shots | Define each person once (skin, hat, hair, clothes) and reuse that definition all video |
| Text at 1 x came out as fat 2-pixel blobs after doubling | Draw text at 2 x and threshold alpha at 50 %; regular weight with a thin outline |
| Bold text with a thick outline merged letters into one shape | Regular weight; outline width max(1.5, size / 14) units |
| Smooth canvas strokes looked like vector art, not a paint program | Palette-snap every picture so no anti-aliased in-between pixels survive |
| Labels in random colours read as noise | Red for facts, numbers, warnings; yellow for names, places, dates; blue/green only for science terms |
| Surprising facts landed flat | Follow each with an XL reaction close-up (big face, shock or smug) |
| A long explanation stayed on one picture | Show it: cross-section, arrows, dashed distance line, before and after, a big X |
| Black title disappeared on night and space sets | Give the title a white outline on dark sets (night, space, underwater, cave) |
| A picture changed slightly each time it was rendered | Reset the seeded PRNG per shot; never use unseeded random |
| Music and whooshes made it feel like a different genre | Voice only; no beds, no effects |

### Ship check

- [ ] 12-frame sheet and a test frame at 2.0 s reviewed; each picture shows what its words say.
- [ ] Every clause of the script has its own picture, in order; none longer than 4.5 s (list picture durations).
- [ ] Median picture length 2 to 3 s; mean under 3.2 s.
- [ ] Each cut lands 0.06 s before the clause's first word (spot-check 5 against `words.json`).
- [ ] Zoom a frame to 400 %: every edge is a hard 2 x 2 pixel step, no grey anti-aliased pixels, only palette colours.
- [ ] Chapter title in caps on every frame, readable on every set.
- [ ] Nothing except the title above 85 % height; nothing cut by the frame edge by accident.
- [ ] Every recurring person looks identical in every shot.
- [ ] Labels follow the colour rule and every number matches the narration.
- [ ] At least one reaction close-up per surprising fact; one idea per picture.
- [ ] No stamp or verdict overlay, no note that the voice is synthetic.
- [ ] Audio is the voice only; loudness -16 to -14 LUFS; no music, no effects.
- [ ] Final file 1920 x 1080, 30 fps, duration within 0.1 s of the voice (ffprobe).

---

## S05. 3D reconstruction (bright clay tabletop and dark investigation)

Real events re-staged as matte clay 3D: real street maps from OpenStreetMap, real relief from free elevation tiles, public-domain photos and footage in white print frames, free CC0 / CC-BY 3D models for vehicles and objects, and faceless jointed mannequins for every person. Two looks share one build method. The **bright clay look** is a clean, high-key tabletop reconstruction in a seamless light grey room ("what really happened" explainers, 3 to 12 min, or 40 to 90 s shorts). The **investigation look** is a dark, cinematic investigative documentary that works for any topic (sport, business, history, science, a crime), 1 to 15 min. Both run at 16:9 (1920x1080) or 9:16 (1080x1920).

**Best route:** either. three.js wins on maps, overlays, word-timed cuts and long films; Blender MCP wins on rigged mannequins, hand contacts and soft clay light. See "Which route when".

### Fingerprint

| Property | Bright clay look | Investigation look |
|---|---|---|
| Aspect / master | 1920x1080 or 1080x1920 | same |
| Internal render | 2x supersampled, averaged down (kills city-edge shimmer) | same |
| Frame rate | 30 fps, no stepping | 30 fps |
| Room / background | seamless floor and backdrop #dadad6 (never near-white) | near-black #07080a, floor #24272b (roughness .5; darker reads as a hole) |
| Clay materials | clay #f2f1ee (rough .88), clay2 #dcdbd6, clay3 #bdbcb6 (rough .9), dark #25282c (rough .45), glass #3a4048, accent blue #7fa6e6, water #a9b8c4 | props #6a6e74 / #4b4f55 / #2e3136 (rough .72), dark #0d0e10, glass #1a1f26, water #2a3540 |
| Text / ink | ink #16181b, sub #2f3438, card #f8f8f6, accent #2f6fd6, alarm red #d23b3b (alarms only) | text #e1e7e7, sub #a7aeb1, one crimson #d30007 (dots #c00014), highlighter #e6d63a, "mind" blue #3c5a86 |
| Camera | vertical FOV 32 deg (about 35 mm on a 36 mm-wide 16:9 sensor); sizes 22 to 40 deg (Motion law) | FOV 30 deg (about 38 mm) |
| 9:16 lens | keep the 16:9 FOV meaning, widen the portrait lens by 1.45x on tan(fov/2) | same |
| Ambient | hemisphere sky #ffffff, ground #b4b3ad, 0.66; room environment reflections 0.3 | hemisphere #8496ac / #050506, 0.2; environment 0.12 |
| Key light | directional #fffcf6, 2.2, from [6, 14, 8] (upper right front), soft shadow radius 6, 4096 map, bias -0.0004, normal bias 0.02 | directional #e6edf5, 1.37 + rim #a9c0e0, 1.5 from behind [-6, 7, -8]; per scene a three-point rig: key 30 to 45 deg off axis, 15 to 35 deg up, fill 25 to 50 % of key, rim 60 to 120 % of key, practicals #ffe2bd |
| Map sun (outdoor) | #fff4e6, 2.6, 24 deg elevation, from the north-west | #ffdcb4, 4.4, 22 deg (low warm raking light on dark land) |
| Ambient occlusion | GTAO radius 0.5 m, strength 1: this IS the depth | same |
| Fog | linear, start 54 m, end 264 m, colour = background (far past the frame only) | same distances, colour #07080a |
| Tone map | neutral (Khronos PBR Neutral), exposure 1 | same, then the grade below |
| Grade | none. Grain at most 0.015 (use 0.014), vignette at most 0.07, no bloom, no colour fringe, no contrast curve, no heavy DOF | contrast 1.18 around pivot 0.32, desaturate 55 %, highlight cap 0.90 with knee 0.72, shadow crush 0.035, shadow tint (-0.004, +0.001, +0.009), vignette 0.30 to 0.45 (inner 0.06, outer 0.62), grain 0.03, colour fringe 0.0035, bloom 0.14 above 0.86 |
| Depth of field | off, or very subtle on close shots only | on the look point: aperture 0.0045, max blur 0.012; blur only BEHIND the subject |
| Archive grade (photos, film) | lift 0.045, cap 0.80, desat 15 %, grain 0.02, vignette 0.25, contrast 0.95 | lift 0.055, cap 0.775, desat 25 %, grain 0.035, vignette 0.38, contrast 0.92 |
| Map palette | land #e2e1dc, water #b7c4cf, shore band #9eb0bf, roads #fafaf8, parks rgba(200,210,190,.55), borders #787c82, edge fade to #dadad6; roofs #eceae4, walls #9aa4ad; markers #d0342c | land #2a2c30, water #10161d, band #1c2731, roads #787c82, parks rgba(44,56,46,.6), edge fade to #07080a; roofs #aeb2b7, walls #2c3138; markers #d30007 |
| Fonts | Inter 600/800 (titles, tags), JetBrains Mono 400/700 (labels, credits); any similar open-licence fonts | same |
| Visibility gate | frame mean luma >= 90 (0-255), < 2 % pixels clipped at >= 250 | frame mean luma >= 45, < 35 % pixels below 16, subject mean >= 70 and 1.4x its surround, faces and hands >= 80 and sharp |
| Shot length | 4 to 8 s per narration beat | median 2.3 s; bursts of 0.6 to 0.8 s, holds 3 to 19 s |
| Cuts | hard cut, or a dip through the #dadad6 grey (0.4 s); never a cross-dissolve of two 3D scenes | 95 % hard cuts about 1 frame (0.04 s) before the word; white flash for a hit, a 5-frame glitch out of archive, black for chapters; never a dissolve |

### Cast

Every person is a faceless, jointed mannequin: no faces, hair or clothes, never downloaded. A person is told apart by **body + finish + colour**, and **the colour is the identity** for the whole film.

- **Bodies:** male 1.80 m, female 1.68 m: a CC0 rigged mannequin (a universal animation library such as Quaternius, or a CC0 character pack), recoloured. From primitives for 1.80 m: head egg 0.22 h x 0.16 w x 0.20 d; neck r 0.05 x 0.10; chest rounded box 0.36 w x 0.30 h x 0.22 d, shoulders at 1.48 m; pelvis 0.34 w x 0.18 h, hips at 0.94 m; upper arm r 0.045 x 0.29, forearm r 0.04 x 0.26; hand a 0.09 x 0.18 x 0.03 paddle with a thumb and a hinged finger block (2.5 cm thick); thigh r 0.075 x 0.44, shin r 0.055 x 0.42, foot 0.10 x 0.07 x 0.26. Joints are separate darker spheres. Female: scale 0.933, shoulders 0.32.
- **Finishes:** matte roughness 0.85 (suits bright clay); glossy porcelain roughness 0.3, clearcoat 1, coat roughness 0.12, joints #b9bdc2 on #e8ebee (best on dark: the rim draws a streak on the head); glow = emissive body 0.85 / joints 0.45, not tone mapped, lighter fresnel rim, inverted-hull outline (dark look only). Matte joints = body colour x 0.12 mixed 70 % toward #1c1e23.
- **Roles:** main #e8742a (male, glossy), suspect #c9343a, victim #e6d9c2 (female), detective #3f6fc4, witness #3fa68c (female), accomplice #8a5fb0, official #c9a43c, prisoner #cf611f, police #3c5a8a, tactical #5a6068, unknown #8a9097, extra #b9b2a6 (matte unless said). Groups share one look. A withheld person stays the grey unknown until the reveal. Crime roles only in a crime story; elsewhere they are the coach, founder, referee.
- **Posing:** 1 to 4 people carry a shot; crowds 0.95 m apart centre to centre when arms swing, 0.6 m when still, arm-out poses only at row ends. Everyone plays a motion-capture clip that fits the words (walk, idle, sit, typing, phone, talk, point, carry, pick-up), never a frozen pose; act changes crossfade (sit/stand 0.5 s, gestures 0.25, walk start/stop 0.35). Walkers move at the clip's planted-foot speed (1.0 to 1.4 m/s): 0 cm foot slide. Seated: 0.45 m seat, thighs 3 mm on it, back 1.2 cm off the backrest, soles on the floor; sit down from the standing spot, never inside the chair. Spine lean at most 25 deg; pick-ups only from about 1 m high within 45 cm. Doorways: opening radius at least shoulder half-width + 10 cm, a real hole.
- **Hands:** anything held is parented to the hand bone; wrist within 2 cm of the grip, palm facing it, fingers closed to touch (no air, no penetration), clipping at most 1 cm. Thin bars: palm centre 3 cm toward the wrist so the bar lies across the finger bases. Handles: at least 4.5 cm clear under the bar, at most 2 cm deep. Sheets and phones: palm beside the edge, thumb in front, index and middle behind. Two-hand carries: hands at the back corners, box against the belly. Hand-overs: 0.85 m apart, both hands on it on one frame, parent switches on that frame. Reach starts 0.5 s early and lifts in a 6 cm arc. Typing clips hover hands 13 to 16 cm up: bring them to 2 to 3 mm over the keys. One hold per hand; no holds during fist clips (point, punch, folded arms).

### Stages

- **The room (bright):** one floor plane, the backdrop the same #dadad6, no horizon line; the key shadow lands on the floor. Interiors are cutaways (two or three walls, camera outside) and switch the room floor off: one floor surface only.
- **The room (investigation):** near-black void with a lit set: a practical (lamp, monitor, window) in frame and a pool of light behind the subject. Sets: bedroom with screens, office, lobby, night street, a void with a desk, a pinned board with red string, a red network grid, an evidence desk.
- **Map table (both looks):** a real region 2 to 18 km across draped on real relief (1.6x), buildings standing (2x), markers resting on the ground; a map shot frames the place (radius 1 to 5 km), not the whole region.
- **Close sets:** real-size props (desk 140x75x70 cm, chair seat 46 cm, door 104x217 cm, A4 21x30 cm, phone 7x15 cm), resting 0.8 mm proud of what holds them, 1 cm inside its edge, facing what they serve, parts overlapping 2 mm (no loose bits).
- **Downloaded objects** (vehicles, aircraft, spacecraft, animals): CC0, public domain or CC-BY from sources needing no account (NASA 3D Resources, Smithsonian CC0, Poly Pizza, Quaternius, Kenney, Khronos glTF samples). Check the licence on the model's own page (no NC / ND / editorial), under 40 MB, credit in `assets/CREDITS.json`. Restyle its light and dark parts as two or three clay tones, real size, upright, contacts by raycast, never bounding boxes. Each asset is viewed alone, front and side, before use.
- **Real media:** photos from Wikimedia Commons (public domain, CC0, CC-BY, CC-BY-SA), credited on screen and in the description. Bright look: a white print frame (#fbfbfa, 14 px border, soft shadow 40 px blur, 14 px down) 520 px wide at the right third (x = width - w - 90, y = 170), or 780 px centred in the upper half in 9:16, caption Inter 800 19 px, credit mono 14 px. Investigation look: full screen edge to edge with the archive grade and a numbered credit bottom-left. Never magnify a picture more than 1.5x (Ken Burns included).
- **Scale and depth range per scene:** interiors near 0.05 to 0.1, far 60 to 120; km maps near 0.02, far 120 to 200 (in km units); metre exteriors near 1 to 2, far 12000 to 16000. Wrong ranges z-fight.
- **Period rule:** only what existed at the time (no later roads or bridges); remove land thinner than about 40 m (modern bridge decks and piers hide in coastline and elevation data).

#### Getting a real place (method, both routes)

1. **Box:** the event's coordinates, square of half-side 2 to 9 km (7.5 default), fetched 8 % larger. km around the centre: x = (lon - lon0) x 111.32 x cos(lat0), y = (lat - lat0) x 110.57; world = (x, height, -y).
2. **Elevation:** free Terrarium tiles (open AWS Terrain Tiles: SRTM, GMTED, ETOPO) `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png`, zoom 13. Height m = R x 256 + G + B / 256 - 32768. Tile x = (lon + 180) / 360 x 2^z, y = (1 - asinh(tan(lat)) / pi) / 2 x 2^z. Stitch, crop, smooth about 30 m. Water flattened to its level, seabed 10 m below.
3. **Layers:** Overpass API (`https://overpass-api.de/api/interpreter`, a public mirror as fallback, 4 to 6 retries with growing waits, generic User-Agent), `[out:json][timeout:120]; <query>(south,west,north,east); out geom;` per layer: coast `natural=coastline`; water `natural=water` + `waterway=riverbank`; rivers `waterway~river|stream|canal`; roads `highway~motorway|trunk|primary|secondary|tertiary`; parks `leisure=park`, `landuse=forest`; airport `aeroway~runway|taxiway|apron|terminal|hangar`; buildings `way["building"]` (box under 2 km in city centres).
4. **Texture** 4096 px: land x (1 + 0.05 x normalised height) + north-west hillshade clamped so it never clips; rivers 14 / streams 4 px; roads 7 / 6 / 4 / 3 px by class; runways at real width with a 30 m on / 20 m off centreline; 8 % edge fade into the room colour. Bake both palettes. Keep a 512x512 int16 height grid.
5. **Terrain:** a plane of 256 to 512 segments, y = height x 1.6 (km units), smooth normals, receives shadows.
6. **Buildings:** extrude footprints; height = `height` tag, else `building:levels` x 3.2 m, else 9 m (estimates: say so in the description); x2 on map shots; walls flat-shaded, foot vertex colour 0.86 to 1.0 at the top; base sunk 3 m under the footprint's lowest ground point.
7. **Credit:** "Map data (c) OpenStreetMap contributors, ODbL; elevation: AWS Terrain Tiles (SRTM and others)".

### Motion law

- **Everything eases** (smoothstep or easeInOutCubic). A push or dolly lasts at least 2.5 s, an orbit at least 4 s, hold at least 1.5 s before and after a big move. At most 20 deg/s (8 in close-ups), at most 0.25 x subject distance per second, no speed jump over 50 % of peak within 0.2 s, one continuous move per shot. Handheld only if declared: 0.25 deg under 1.5 Hz.
- **Paths:** anything travelling follows one CatmullRom curve sampled by arc length; the drawn route line samples the same curve. Real speeds: walking 1 to 1.4 m/s, ferry about 6 m/s, airliner climb about 77 m/s, a bird 15 m/s. Aircraft pitch at most 15 deg (divide out the altitude exaggeration), bank at most 25 deg from smoothed curvature. A following camera tracks position after the subject moved, with a fixed offset, never its heading.
- **Nothing pops:** objects leave the frame, hide inside an effect, or fade with a cause. Never switch visibility on screen.
- **Shot sizes** (person: share of body; object: share of frame height; vertical FOV in deg):

| Size | Person | Object fill | FOV |
|---|---|---|---|
| EWS (establishing) | ~8 % of frame height, high angle | 0.10 | 40 |
| WS | full body ~45 % | 0.35 | 34 |
| FS | full body ~80 % | 0.55 | 32 |
| MFS | knees up | 0.68 | 30 |
| MS | waist up | 0.80 | 30 |
| MCU | chest up | 0.92 | 28 |
| CU | head and shoulders | 1.10 | 26 |
| ECU | face, a hand, a detail | 2.20 | 22 |

  Angles: eye, low (-18 deg), worm (-40), high (+30), overhead (+60), top-down (90), profile (side 90), dutch (roll 10). Default side offset 20 deg for people, 30 for objects. Headroom: top of head at least 6 % of frame height below the top edge, FS to CU.
- **Move catalogue** (defaults): static; dutch roll 10 deg; two-shot with 4 % creep; over-the-shoulder at MCU; pan 18 deg onto the subject (reveal: from 40 deg away); tilt down from 22 deg above; zoom one size (FOV only); slow zoom 15 % of FOV over 7 s; dolly zoom pulling back 1.8x; rack focus; dolly in/out one size; creep 8 % closer over 6 s; truck 1.2 m; parallax slide; push through an opening; track side-on with 6 % look room; follow / lead; steadicam with 1.5 cm bob; orbit 60 to 90 deg; arc up to 30 deg (default 24); turntable 360 deg in 34 s or more; crane up/down one size; crane reveal to EWS; boom over to top-down; flyover at 12 % of the map extent looking 38 deg down; drone rise to EWS; top-down descend whole region to 30 % with a 25 deg turn; aerial orbit 45 deg; satellite zoom straight down, start at least 3x the end height. Snap moves only across a cut on motion: whip pan 70 deg in 0.45 s, crash zoom two sizes in 0.35 s.
- **On the words:** push on the word that matters, pull out on aftermath, crane up to close a chapter, satellite zoom on "where". Every event lands on its word (word times from K3). Investigation: the cut lands 0.04 s before its word, inserts lead by 0.15 to 0.7 s, highlighter wipes lead by 0.4 s and take 0.7 s, labels unscramble in 0.4 s and finish within 0.6 s.
- **Investigation pacing:** about 16 to 18 cuts/min (median 2.3 s); cold open and montages 40 to 60/min; archive bursts ~1.2 s; dialogue ~3 s; grid or quote explanations 8 to 40 s holds. Burst then hold: 3 to 12 cuts under a second, then a 3 to 19 s hold. List items 0.6 to 0.8 s each. Keyboard stutter: three 0.65 s typing close-ups. Black and chapter cards only inside narration pauses. Never shorter than the read time.
- **Banned:** cross-dissolves between 3D scenes, linear starts, two moves with a dead stop between, a push under 2.5 s, camera inside geometry, random camera shake.

#### Investigation script structure (12 min master, about 1,770 words; scale by target words / 1,770)

| # | Beat | Words | What it does |
|---|---|---|---|
| 1 | Cold open | 95 | "It's [Month Year], [detail]." The peak moment; stakes by 0:30 |
| 2 | Inversion + list | 85 | Not who you think; three things they did |
| 3 | Title sting | 0 | 0.3 to 0.8 s cuts, black frame, 8 s title |
| 4 | Setup A | 200 | Origin, the habit; plant object 1 |
| 5 | First set piece | 205 | First time it works, step by step |
| 6 | Escalation | 170 | Bigger goal, partner; plant object 2 |
| 7 | Plant + foreshadow | 110 | Precaution; foreshadow line, flash-forward, break 4 s |
| 8 | Context hinge | 205 | Wider world; withheld identity revealed |
| 9 | Setup B | 95 | Second protagonist (rival, reporter) |
| 10 | Climax (starts ~63 %) | 245 | Reuses the cold open's words and shots |
| 11 | Hubris / the turn | 95 | The planted object decides it |
| 12 | Outcome (~83 %) | 140 | 4 to 8 word sentences, break 8 to 12 s |
| 13 | Aftermath | 65 | Past tense from here |
| 14 | Coda (last ~5 %) | 60 | Moral, dated big number, one line to the viewer |

Under 4 minutes: cold open 15 %, setup 15 %, central event 20 %, break 2 s, turn 20 %, reveal 15 %, aftermath + coda 15 %. Rules: historical present (past only in the aftermath); median sentence 12 words, none over 35, micro-beats end on a 2 to 5 word punch; a hard fact every ~8 s; first mention "[role], [name]"; at most 2 numbers per sentence, the big one last; each chapter opens with a date and a place; no hype words. Each sentence starts with one visual tag, not read aloud: `[MANNEQUIN] [PHOTO name] [DOC] [HEADLINE] [UI] [GRID] [BOARD] [PLACE+DATE] [STOCK] [ARCHIVE] [SIDEVIEW] [MAP] [QUOTE: name] [CHAPTER: title] [LIST] [BREAK Ns]`; the shot list is built from them.

### Words on screen

- **Bright clay:** black name tag (#16181b box, 3 px radius) on a 2 px leader line to an anchor dot ON the subject: title Inter 800 24 px uppercase white, subtitle JetBrains Mono 17 px #c3c8cd letter-spacing 1.5 px, box 42 px tall (64 with a subtitle), kept 40 px inside the frame, wipes in left to right in 0.3 s. Timecard bottom-left (x 64, baseline 132 px above the bottom): accent bar #2f6fd6 5 x 66 px, title Inter 800 38 px #16181b, sub mono 19 px #2f3438. Source line bottom-left mono 14 to 16 px. Minimum: labels 16 px, body 22 px, dark charcoal, never light grey.
- **Investigation:** lower third (name ~48 px light #e1e7e7 over a faint grid plate, role in mono #a7aeb1) at x 130, baseline y 690 (16:9), decodes in 0.4 s, holds 3 s; place/date tag at x 150, y 690, holds 2.8 s, rolling year allowed, carried across the cut; minimum body 28 px, labels 22 px, credits 16 px on a dark box, contrast at least 4.5:1. Never over a face, the subject or the centre third of a photo.
- **Both:** one soft neutral drop shadow only (black 0.3 to 0.5 alpha, 10 to 14 px blur, 2 to 3 px down, plus a tight 0.2 to 0.3 contact shadow); never a coloured glow behind text. Text holds at least 1.5 s after it settles, plus 0.3 s per word beyond 5. Never two tags at once.
- **Captions** (K4): Inter 800, 58 px (16:9) / 64 px (9:16), 2 to 3 words, white with a 6 px #16181b outline on bright, #e1e7e7 with the drop shadow on dark; active word in the accent (#2f6fd6 bright, #d30007 dark). 16:9 at 86 % of height; 9:16 at 62 % (above the bottom 400 px of platform buttons; top 190 px also reserved, sides 60 px).
- **Banned:** red rubber stamps, plaques or verdict marks ("CASE CLOSED", "DENIED"), any notice that the voice is synthetic, a drawn primitive faking evidence. Show the real document with a highlight.

### Sound

- Voice: calm, measured narrator. Bright: 150 to 160 wpm. Investigation: ~175 wpm inside a paragraph, 145 to 155 wpm over the whole track with breaks; 0.30 s between sentences, 0.10 to 0.25 s after commas, 0.8 s at paragraph ends.
- Bright clay: one soft bed per stretch at about -30 dB (wind, water, low drone indoors); sparse effects on the frame that shows them (impact, splash, alarm, tick); a soft whoosh on grey dips.
- Investigation: no sound effects unless the user supplies them (they read as disruptive); voice plus a dark ambient music bed ducked under the voice; music-only stretches live in the breaks (4 s after cliffhangers, 8 to 12 s after climax and outcome).
- Loudness: about -14 LUFS integrated for the mix (K5).

### Route 0: the shipped engine

This style ships with its own engine: `recon` (runtime in `engines/recon/` of the engines folder, its own skill folder in `engine-skills/recon-reconstruction/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in this file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new recon my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `recon` (3D reconstruction: matte clay sets and faceless mannequins, name tags on leader lines,
timecards, chapter titles). Sample: `samples/recon` (a tabletop scene: kit props + one mannequin, no map or model
downloads). Runs on the host page: `engine.mjs frame / sheet / check / render`.

**project.json settings that matter**
- `theme`: leave it out for the bright clay look (light grey room, high key); `"investigation"` for the dark look
  (near-black room, glossy mannequins, crimson accent, depth of field). The same scene renders in both.
- `format`: `landscape` (1920 x 1080) or `vertical` (1080 x 1920: keep overlays in the centre column, `OV_SAFE`).
- `quality.ss`: supersampling, 2 by default; `1` renders four times fewer pixels (the sample uses 1 for drafts).
- `figures`: per role body / finish / colour (`main`, `suspect`, `witness`, ...); `brand.color`; `badge` (corner tag).
- `graphics` belongs to the user (exposure, AO, DOF, bloom): never write it from a scene.

**Read first (paths in the pack)**
1. `engine-skills/recon-reconstruction/references/engine_api.md` (shot, S.studio, overlays, figures, checks)
2. `references/props.md` (the prop kit and `place()`), `characters.md` (`figure(role)`), `camera_moves.md` (`camera(S).move`)
3. `references/quality.md`, `no_slop.md`, `failures.md`; for the dark look `investigation_shots.md`

**Scene shape:** `shot({ t0, trans, build(S) })`: `S.studio({ near, far })`, kit props put down with `place(S, prop(kind),
{ on, uv })`, people with `figure('main', { parent: S.scene, x, z, ry })` and `S.tick(t => f.act('point', { t }))`, the
camera with `camera(S).move('dollyIn', { subject, t0, dur, from, to, side: <degrees> })`, overlays with `S.over(tag(...))`.

**App-only steps in the skill docs, and what to use instead**
- `scripts/region.py`, `fetch_terrain.py`, `bake_region.py` (OpenStreetMap + AWS terrain maps) and `fetch_model.py`
  (CC0 / CC-BY models): free sources, no account, but they need internet, Python with numpy, scipy and Pillow, and the
  credits written into the description. Without them: build places from the prop kit and procedural shapes.
- `web_image`, `make_image`, `make_texture`, `make_target` (image services): use public-domain photos and footage
  frames you download yourself (list them in `setup({ images })`, credit them with `source()`), or none.
- `view_prop`, `check_preview`, `render_frames`: `engine.mjs frame --times a,b,c --scale 0.5`, `sheet`, `check`.
- `check_layout`: `node TOOLS/engine.mjs check <dir> --layout` runs the engine's own layout pass and prints its findings
  (cut-off text, overlaps, hidden faces and so on). Still look at a still of every shot.
- Sound events: `node TOOLS/engine.mjs events <dir>` writes what the scenes scheduled to `out/events.json` and a draft
  `cues.engine.json` already mapped to the built-in sounds of `mix.mjs`; review it, then use it as `cues.json`.
- Sound (`audio/events.json` from the app's event pass, `beds.json`, `scripts/sound_design.py`): the script also needs
  `sfxlib.py`, not in this folder. Write `cues.json` from your `sfx()` moments and run `mix.mjs` (`--lufs -16`).
- People are never downloaded: `figure(role)` uses the two mannequins and the CC0 clips that ship with the engine.

**What a user without any image service can and cannot do**
- Can: both looks, the full prop kit (office, home, building, things), both mannequin bodies with 131 clips, every
  overlay and the dark-look kit (board, network grid, side view, evidence desk, cards).
- Cannot (without internet for the fetch scripts): real maps, terrain or downloaded 3D models.

**Limits hit**
- `side` in camera moves is degrees; a word like `'left'` gives an empty grey frame with no error.
- `tag()` draws its leader line only with `line: true`.
- `__anims/catalog.json` (the user's own clip library) 404s: harmless, the built-in clips are catalogued from their names.

### Route A: three.js

1. `node TOOLS/new.mjs my-recon --size 1920x1080 --fps 30 --dur 60` (or `--size 1080x1920`). Script with visual tags, voice (K3), then `node TOOLS/captions.mjs my-recon --audio audio/voice.wav --script script.txt --max-words 3`.
2. **Assets first.** curl the terrain tiles and Overpass JSON into `my-recon/assets/map/`, Commons photos into `assets/photos/`, CC0 GLB models and a CC0 rigged mannequin into `assets/models/`, credits into `assets/CREDITS.json`. Load all of them in `FILM.ready` (GLTFLoader, images, `fetch('words.json')`) so frame 1 never misses a texture.
3. **Renderer** on the `film` canvas: `setPixelRatio(1)`, render into a 2x WebGLRenderTarget (4 MSAA samples) and downsample; NeutralToneMapping, exposure 1, sRGB output, PCFSoftShadowMap; RoomEnvironment via PMREM at 0.3 (bright) / 0.12 (dark).
4. **Materials:** MeshStandardMaterial clay (Fingerprint), smooth shading; `flatShading` only on extruded profiles and building walls. Glossy figures: MeshPhysicalMaterial roughness 0.3, clearcoat 1, clearcoatRoughness 0.12. Glow: emissive, `toneMapped: false`, plus a back-face hull scaled 1.02.
5. **Cast:** clone the mannequin per person with SkeletonUtils, recolour per role. Per frame: `mixer.setTime(t - shotStart)` with crossfade weights, then two-bone IK (upper arm, forearm) to the grip with a pole behind the elbow, then held props parented to the hand bone. Walkers: start + dir x clipSpeed x (t - t0).
6. **Set or map** (snippets 1 and 2); camera near/far per scene. Investigation: add the per-scene rig (SpotLight key with 2048 shadows, fill 25 to 35 %, rim 60 to 120 %, PointLight practicals #ffe2bd 1.4 with range 9 m and a visible emissive bulb, a wall wash).
7. **Post** (EffectComposer): RenderPass, GTAOPass (radius 0.5), BokehPass (dark only: aperture 0.0045, maxblur 0.012, focus on the look point), UnrealBloomPass (dark only: 0.14, radius 0.55, threshold 0.86), OutputPass, then your own ShaderPass grade with the Fingerprint numbers and grain seeded by the frame number. GTAO and Bokeh draw `scene.background` as a quad at the origin: clear it during those passes or use a background mesh.
8. **Overlays** on a 2D canvas over `film`; anchors by `v.project(camera)`, skipped when z > 1 (behind the camera).
9. **Check and ship:** `node TOOLS/preview.mjs my-recon --t 2.0` at each shot's start, middle and end (`--sheet 12` for pacing only), then `node TOOLS/mix.mjs my-recon --voice audio/voice.wav --music audio/music.mp3 --cues cues.json` (investigation: empty cues unless the user gave sounds) and `node TOOLS/render.mjs my-recon --audio out/mix.m4a`; drafts `--scale 0.5`, parts `--from/--to`.

Snippet 1, the bright clay room and light (dark look: swap the numbers in the Fingerprint):

```js
import * as THREE from 'three';
export function brightRoom(scene, camera, { near = .05, far = 120 } = {}) {
  const bg = new THREE.Color(0xdadad6);
  scene.background = bg; scene.fog = new THREE.Fog(bg, 54, 264);
  camera.fov = 32; camera.near = near; camera.far = far; camera.updateProjectionMatrix();
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb4b3ad, 0.66));
  const key = new THREE.DirectionalLight(0xfffcf6, 2.2);
  key.position.set(6, 14, 8); key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: .5, far: 80 });
  key.shadow.mapSize.set(4096, 4096); key.shadow.radius = 6; key.shadow.blurSamples = 16;
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000),
    new THREE.MeshStandardMaterial({ color: bg, roughness: 1 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  scene.add(key, key.target, floor);
  return { key, floor };
}
```

Snippet 2, terrain from Terrarium tiles and OSM buildings (km units; tiles and Overpass JSON already in `assets/map/`):

```js
const K = { lat0, lon0, kx: 111.32 * Math.cos(lat0 * Math.PI / 180), ky: 110.57 };
const toKm = (lat, lon) => [(lon - K.lon0) * K.kx, (lat - K.lat0) * K.ky];
// heights: draw each tile PNG into a canvas, h = R*256 + G + B/256 - 32768, sample bilinear -> heightAt(xKm, yKm)
export function terrain(heightAt, half, tex, vScale = 1.6) {
  const g = new THREE.PlaneGeometry(2 * half, 2 * half, 384, 384); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, heightAt(p.getX(i), -p.getZ(i)) * 0.001 * vScale);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: .95 }));
  m.receiveShadow = true; return m;
}
export function buildings(osm, heightAt, hScale = 2) {
  const out = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: .92, flatShading: true });
  for (const w of osm.elements.filter(e => e.type === 'way' && e.geometry?.length > 3)) {
    const t = w.tags || {}, hm = parseFloat(t.height) || (parseFloat(t['building:levels']) * 3.2) || 9;
    const pts = w.geometry.map(q => toKm(q.lat, q.lon));
    const base = Math.min(...pts.map(([x, y]) => heightAt(x, y))) * 0.001 * 1.6 - 0.003; // sunk 3 m
    const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))),
      { depth: hm * 0.001 * hScale + 0.003, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);                     // shape y (north) -> world -z, extrusion -> up
    const m = new THREE.Mesh(geo, mat); m.position.y = base; m.castShadow = m.receiveShadow = true; out.add(m);
  }
  return out;
}
```

### Route B: Blender MCP

Blender suits this style well: real IK, Child Of constraints for held props, and Cycles soft shadows and AO make mannequin scenes and the bright clay light cleaner than in a browser. Fetch map data outside Blender (curl, as in "Getting a real place"), build it inside. One job per call, name every object, save the .blend once the room exists.

1. **Scene:** 1920x1080 or 1080x1920, 30 fps. Bright: Cycles, 64 to 128 samples, denoise, max bounces 6. Investigation and drafts: EEVEE with AO distance 0.5 m and soft shadows. Colour management: "Khronos PBR Neutral" view if present (check the name in your version), else AgX (look None for bright, Medium High Contrast for dark); never Filmic High Contrast on bright (it greys the whites).
2. **World:** bright #dadad6 at strength 0.6; dark #07080a at 0.15. Room: a 40 m plane with a curved backdrop (back edge bevelled 4 m), Principled base = room colour, roughness 1 (dark floor #24272b, roughness 0.5). Interiors are cutaways with no room floor under them.
3. **Lights:** bright = Sun #fffcf6 strength 3.5, angle 8 deg, from (6, 8, 14) (Z-up) + a 4x4 m Area 6 m up at 150 W as sky fill. Dark = Spot key #e6edf5 600 to 1000 W, size 45 deg, blend 0.6, 30 to 45 deg off axis and 15 to 35 deg up; Area fill at 25 to 35 % of key; Area rim #a9c0e0 behind at 80 %; Point practicals #ffe2bd 20 to 60 W beside an emissive bulb (strength 8); a 2 m Area wall wash behind the subject.
4. **Camera:** sensor fit Vertical, sensor 20.25 mm, lens = 20.25 / (2 x tan(fov/2)) (FOV 32 deg = about 35 mm). Bright: no DOF. Dark: DOF on an empty at the subject's head, f/2.8 to 4. Bezier "Ease In and Out" on every key; check the Graph Editor for speed spikes.
5. **Materials:** Principled, Fingerprint colours, roughness 0.88, specular IOR level 0.3. Glossy mannequin: roughness 0.3, coat weight 1, coat roughness 0.12 (coat inputs were renamed in 4.0: check the name in your version). Glow: Emission 4 to 6 + Solidify (-0.015, flipped normals, back-face culling) as the outline.
6. **Mannequins:** import the CC0 rigged mannequin GLB or build from primitives (Cast) parented to an armature; apply the CC0 library clips. Hands: IK on the forearm, chain 2, target an empty at the grip, pole behind the elbow; the prop gets Child Of to the hand bone, influence keyed 0 to 1 over 2 frames at contact. Measure wrist-to-grip under 2 cm with a script.
7. **Map:** terrain from the baked 512 grid (below); buildings: read the Overpass JSON, create each footprint face in bmesh 3 m below ground, extrude it up height x 2 + 3 m (same height rule as Route A). 1 unit = 1 m for close maps, or 1 unit = 1 km with clip 0.02 to 200 for wide ones.
8. **Compositor:** bright = only an Ellipse Mask vignette (multiply 0.93 at corners). Dark = Hue Saturation Value saturation 0.45, RGB Curves for contrast 1.18 and a 0.9 cap, Color Balance cool shadows, Glare Bloom threshold 0.86 mix -0.85, Lens Distortion dispersion 0.01, vignette to 0.62 at the corners, 3 % noise grain.
9. **Output:** PNG sequence, burn tags and captions with the overlay page (K4), then `node TOOLS/mix.mjs my-recon --voice audio/voice.wav --music audio/music.mp3 --cues cues.json --mux out/blender.mp4` writes `out/final.mp4`.

Snippet B1, room and light (bright):

```python
import bpy, math
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.samples = 96; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y, sc.render.fps = 1920, 1080, 30
w = sc.world; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.70, 0.70, 0.68, 1); bg.inputs[1].default_value = 0.6
bpy.ops.object.light_add(type='SUN', location=(6, 8, 14))
sun = bpy.context.object; sun.name = 'key_sun'
sun.data.energy = 3.5; sun.data.angle = math.radians(8); sun.data.color = (1.0, 0.988, 0.965)
d = -sun.location.normalized(); sun.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
bpy.ops.object.light_add(type='AREA', location=(0, 0, 6)); f = bpy.context.object
f.name = 'fill_top'; f.data.size = 4; f.data.energy = 150
bpy.ops.wm.save_mainfile()   # after a first Save As by the user, or save_as_mainfile(filepath=...)
```
(Z-up: the three.js key [6, 14, 8] is (6, 8, 14) here; #dadad6 in linear is about 0.70, 0.70, 0.68.)

Terrain in Blender: add a grid with 511 x 511 subdivisions sized 2 x half-side, then set each vertex z = height[row, col] x 0.001 x 1.6 (rows run north to south, so row = (half - y) / (2 x half) x 511), shade smooth, and give it the baked map texture on its default UVs.

### Which route when

three.js is better for word-locked cuts and long films (16 shots per minute for 10 minutes), every overlay (tags, timecards, lower thirds, boards, grids, highlighted documents), draped map shots, both looks from one codebase, and one-frame previews. Blender MCP is better for mannequin scenes with real hand contacts (IK + Child Of), seated and walking people, soft Cycles clay light and AO, and hero model shots. The honest split for a serious film: build maps, cards and the whole timeline in three.js; render the 3 to 6 hardest people scenes in Blender as clips and drop them in as footage. Pick Blender alone only for short films (under 60 s) that are mostly people.

### Shot cards

#### P17 Bright clay full reconstruction
- Makes: a complete narrated 3D reconstruction of a real event in the bright clay tabletop look
- Route: either (better: three.js for the timeline and maps; people scenes may come from Blender)
- Settings: 1920x1080, 30 fps, 75 s, 2x supersampled, bright clay look, Cycles-soft AO, grain 0.014, vignette 0.07

~~~text
Make a 75-second narrated 3D reconstruction of [EVENT: the night a loaded river ferry ran aground in thick fog] at [PLACE: a real river port, give its latitude and longitude].
Look: bright clay tabletop. Seamless grey room #dadad6, matte clay #f2f1ee / #dcdbd6 / #bdbcb6 (roughness 0.88), dark parts #25282c, water #a9b8c4. Warm white key #fffcf6 from upper right front, ambient occlusion 0.5 m for depth. No bloom, no colour fringe, grain 0.014, vignette 0.07. Camera FOV 32 deg (about 40 mm).
Scene / Shots: Shot 1: satellite zoom down onto a real OpenStreetMap map with free elevation relief (1.6x), buildings 2x. Shot 2: the vessel (a credited CC0 or CC-BY model in clay) on its real route, route line on the same curve. Shots 3 to 7: close reconstructions of the key moments with faceless jointed mannequins (crew = extras #b9b2a6, the pilot = main #e8742a glossy), hands on the wheel, feet planted. One public-domain photo from Wikimedia Commons in a white print frame on the empty right third. Last shot: a closing headline with sources. A shot every 4 to 8 s.
Motion: eased; pushes at least 2.5 s, orbits 4 s, under 20 deg/s; hard cuts or a 0.4 s dip through grey, never a dissolve.
Words on screen: black name tags (Inter 800 24 px) on 2 px leader lines to the subject, a bottom-left timecard with a #2f6fd6 bar, 2 to 3 word captions at 86 % height, every real asset credited.
Sound: narrator about 155 wpm, water bed at -30 dB, one thud on the grounding frame, -14 LUFS.
Checks: show me one test frame at 2.0 s and one in the busiest people shot before rendering.
~~~

#### P18 Dark investigation documentary
- Makes: a complete investigation-look documentary on any topic with mannequin dioramas, archive, documents and a network grid
- Route: three.js
- Settings: 1920x1080, 30 fps, 180 s, 2x supersampled, investigation look, median shot 2.3 s

~~~text
Make a 3-minute dark investigative documentary about [TOPIC: how a small regional bakery chain, Halden and Pryce, grew into a national pricing scandal]. Names are invented unless I give real ones.
Look: near-black rooms #07080a, floor #24272b, glossy faceless mannequins, each role one colour for the whole film (main #e8742a, official #c9a43c, witness #3fa68c). One crimson accent #d30007 for threat or data; nothing else saturated. Every scene lit, never murky: key, fill 25 to 35 %, cool rim #a9c0e0, a warm practical #ffe2bd in frame, a light pool behind the subject. Grade: contrast 1.18, desaturate 55 %, highlights capped at 0.9, vignette 0.38, grain 0.03, light bloom only above 0.86, depth of field only behind the subject. FOV 30 deg.
Scene / Shots: write the script first in the short arc: cold open with "It's [Month Year], [sensory detail]." (15 %), setup (15 %), the central event (20 %), a 2 s break, the turn (20 %), the reveal as the last words of a sentence (15 %), aftermath and coda (15 %). Tag every sentence ([MANNEQUIN], [DOC], [GRID], [BOARD], [MAP], [ARCHIVE]). About 16 shots per minute. Desk documents get a yellow #e6d63a highlighter on the spoken phrase; the grid gets one node per spoken noun.
Motion: cuts land one frame before their word; bursts of 0.6 to 0.8 s cuts then 3 to 19 s holds; pushes at least 2.5 s, eased; black and chapter cards only inside narration pauses.
Words on screen: 48 px lower thirds at first appearance, place and date tags, text held 1.5 s after it settles, no coloured glow, no red stamps.
Sound: narrator about 175 wpm, dark ambient bed ducked under the voice, no effects.
Checks: show me frames at 2.0 s and at the first mannequin shot before rendering, with each frame's mean brightness (at least 45 of 255).
~~~

#### P19 Mountain pass terrain flyover
- Makes: an 8 s establishing shot over real relief with a route that draws on
- Route: three.js (Blender also fine)
- Settings: 1920x1080, 30 fps, 8 s, 2x supersampled, bright clay map, vScale 1.6

~~~text
Make an 8-second establishing map shot of [PLACE: a real mountain pass, give its latitude and longitude] for a reconstruction of [EVENT: a winter mail convoy caught by an avalanche].
Look: bright clay map table. Fetch real elevation from free public terrain tiles (Terrarium encoding, zoom 13) over a 10 km square, smoothed about 30 m, relief 1.6x. Land #e2e1dc with a soft north-west hillshade (never clipping), water #b7c4cf with a #9eb0bf shore band, OpenStreetMap roads that existed at the time in #fafaf8 (7/6/4/3 px by class on a 4096 px texture), 8 % edge fade into #dadad6. Low raking sun #fff4e6 at 24 deg elevation from the north-west, ambient occlusion on; grain 0.014, vignette 0.07 only.
Scene / Shots: one shot. A red #d0342c route line follows the real road over the pass, drawn on with the camera, on the same arc-length curve as a small clay vehicle moving along it. A marker dot with a soft pulsing ring rests on the ground at the event site.
Motion: a flyover at 12 % of the map extent above ground, looking 38 deg down, eased in and out over the full 8 s, under 20 deg/s; the route line starts drawing at 1.0 s and reaches the marker at 6.5 s.
Words on screen: a map label pinned to the site with a dot ("[SITE NAME: Kessel Gap]", Inter 800 24 px on a black #16181b tag, mono 17 px subtitle with the date), appearing at 6.5 s and held 1.5 s; a credit line bottom-left in mono 14 px: map data OpenStreetMap contributors, ODbL; elevation AWS Terrain Tiles.
Sound: wind bed at -30 dB.
Checks: show me frames at 0.5, 4.0 and 7.5 s; confirm no modern roads appear and the route line sits on the ground, not floating.
~~~

#### P20 Seated caller desk diorama
- Makes: a 6 s mannequin scene of a person taking a phone call at a desk, hands on real contacts
- Route: either (better: Blender MCP for the hand contacts)
- Settings: 1920x1080, 30 fps, 6 s, investigation look, glossy finish, DOF behind subject

~~~text
Make a 6-second dark diorama shot: [WHO: an invented night-shift dispatcher, Mara Quill] sits at a desk and picks up a ringing desk phone handset on the word [CUE WORD: "answered"].
Look: investigation look. Near-black void #07080a, floor #24272b, a lit set: desk 140x75x70 cm, office chair (46 cm seat), monitor, a desk lamp as the warm practical (#ffe2bd), a pool of light on the wall behind her. Faceless jointed female mannequin 1.68 m, glossy porcelain finish, body in her role colour [COLOUR: witness green #3fa68c] with darker joints. Key light 40 deg off the camera axis and 25 deg up, fill 30 % of key, cool rim #a9c0e0 at 90 % of key from behind. Grade: contrast 1.18, desaturate 55 %, cap 0.9, vignette 0.35, grain 0.03. Focus on her hand and head; blur only the wall.
Scene / Shots: she sits fitted to the chair (thighs on the seat, back just off the backrest, soles on the floor), hands resting on the keyboard 2 to 3 mm above the keys. Her right hand reaches 0.5 s before the cue, lifts the handset in a 6 cm arc to her ear; wrist within 2 cm of the grip, fingers touching, nothing through the desk; handset parented to the hand from contact.
Motion: camera starts at MS from 20 deg to her left at eye height, FOV 30, and dollies in to MCU over 3.5 s, eased, holding 1.5 s at the end.
Words on screen: a lower third at lower left at 1.0 s: her invented name 48 px in #e1e7e7 and her role in mono, held 3 s after it decodes.
Sound: none beyond the voice.
Checks: show me three stills 0.3 s apart around the pick-up and report the wrist-to-grip distance.
~~~

#### P21 Tabletop photo evidence beat
- Makes: a 7 s bright clay shot of a clay scale model with a real archive photo in a print frame and a name tag
- Route: three.js
- Settings: 1920x1080, 30 fps, 7 s, bright clay look, print frame right third

~~~text
Make a 7-second bright clay shot that pairs a clay scale model with a real archive photograph, for [EVENT: the opening day of a long-demolished timber footbridge].
Look: seamless light grey room #dadad6, matte clay #f2f1ee with darker clay #bdbcb6 for the deck and #25282c for railings, ambient occlusion for depth, warm white key from upper right front, soft shadow edges. No bloom, no contrast curve, grain 0.014, vignette 0.07. FOV 30 deg.
Scene / Shots: the bridge as a procedural clay model built to its real span and width from the sources, standing on a strip of clay riverbank, with three faceless matte mannequins (extras #b9b2a6, 1.80 / 1.68 m) walking across at 1.2 m/s, feet planted, 0.95 m apart. A public-domain or CC-BY Commons photo of the real bridge sits in a white print frame (#fbfbfa, 14 px border, soft shadow) 520 px wide in the empty right third, rising in 22 px at 1.5 s; caption Inter 800 19 px, credit mono 14 px.
Motion: a slow arc of 20 deg around the model over 6 s, eased, starting from a 30 deg high angle; never pass behind the print.
Words on screen: a black name tag "[NAME: ASHFORD LANE FOOTBRIDGE]" with a 2 px leader to a dot on the deck at 3.0 s, kept in empty space left of the model and 40 px inside the frame; nothing covers a walker.
Sound: soft outdoor wind bed at -30 dB, no other effects.
Checks: show me frames at 1.0, 3.5 and 6.5 s; confirm the photo is never magnified above 1.5x and the credit is legible.
~~~

#### P22 Vertical dark route map
- Makes: a 10 s 9:16 dark map shot showing a journey between two real places with a date tag
- Route: three.js
- Settings: 1080x1920, 30 fps, 10 s, investigation look, dark map, portrait lens 1.45x

~~~text
Make a 10-second vertical (1080x1920) dark map shot that follows [JOURNEY: a delivery truck's overnight drive between two real towns, give both latitude and longitude].
Look: investigation look map. Real relief from free terrain tiles, smoothed, exaggerated 1.6x; land #2a2c30, water #10161d with a #1c2731 shore band, real OpenStreetMap roads in #787c82, background #07080a with an 8 % edge fade. Low warm raking sun #ffdcb4 at 22 deg elevation so the relief reads; fog only far past the frame. One crimson accent #d30007. Grade: contrast 1.18, desaturate 55 %, cap 0.9, vignette 0.35, grain 0.03; no depth of field.
Scene / Shots: frame the route running up the screen (start low, end high). A crimson line with a glowing head draws along the real road on one arc-length curve; crimson marker dots with soft rings rest on the ground at both towns. Keep it all in the centre column, clear of the top 190 px and bottom 400 px.
Motion: top-down descend from the whole route to 30 % of it with a 25 deg turn, eased over the full 10 s; the line starts at 1.0 s and arrives at 8.0 s.
Words on screen: a place and date tag "[PLACE+DATE: NORTH ROAD, MARCH 1987]" in #e1e7e7, 34 px, unscrambling in 0.4 s at 0.5 s and held 2.8 s, inside the safe area; a second tag at the end town at 8.0 s held to the end; 2 to 3 word captions at 62 % height with the active word in #d30007; credit line in mono 16 px: OpenStreetMap contributors, ODbL; AWS Terrain Tiles.
Sound: dark ambient bed under the voice, no sound effects.
Checks: show me frames at 1.0, 5.0 and 9.5 s at full 1080x1920; confirm frame mean brightness is at least 45 of 255 and every tag is inside the safe area.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| Bright look washed out: white on near-white, thick fog | Room #dadad6 (not lighter), stronger key, fog past 50 m; values step: white figure, grey seat, darker floor |
| Heavy post (bloom, colour fringe, vignette, contrast curve, strong DOF) made the bright look harsh | Vignette at most 0.07, grain at most 0.015, no bloom or fringe; depth comes from AO and the key only |
| Dark look taken as underexposure: shots where nothing could be seen | Relight, do not brighten in post: three-point rig plus a practical and a wall pool; frame mean luma at least 45, under 35 % crushed |
| Floors flickered: three planes 1 to 3 mm apart and a 4000-unit far plane | One floor per space, paint runners into its texture, set near/far per scene; anything on a surface at least 1 cm proud |
| City shimmered from the air | Render 2x and average down; snap the shadow box to whole shadow-map texels when the key follows a subject |
| A dark slab appeared in the middle of a map, only with AO on | The AO normal pass drew `scene.background` as a quad at the origin; clear the background during override passes |
| A 1940 map showed modern roads and two later bridges | Period rule: list only layers that existed; strip land thinner than about 40 m from coastline and elevation |
| Downloaded scan stood tilted 24 deg; a docked part floated off its partner | Find the true symmetry axis and turn it to up; find contact points by raycast, never bounding boxes; use precise boxes for rescale |
| Hands were blobs aimed by fixed angles; a carried painting floated with arms unattached; walkers slid | Palm, finger block and thumb; IK to grip points (wrist within 2 cm), prop parented to the hand, a matching carry clip; walkers at the clip's measured foot speed |
| Three bodies in a 2.4 m cabin passed through each other and the console, and stills review missed it | Plan positions in numbers (0.95 m between swinging arms), use a cutaway with the camera outside, run a capsule collision check every 0.1 s |
| Cards held 0.7 s, decode text still scrambled at the cut, an abrupt push | Hold 1.5 s after settling (+0.3 s per word over 5), decode within 0.6 s, pushes at least 2.5 s |
| Red stamps, an on-screen synthetic-voice notice, and unrequested sound effects | Banned in every look: show the real document with a highlight; investigation sound is voice plus music only |

### Ship check

- [ ] Every real place came from coordinates; map layers match the period; credit line for OSM (ODbL) and terrain tiles on screen and in the description
- [ ] Every downloaded model and photo has licence CC0 / PD / CC-BY / CC-BY-SA recorded with author and page URL; no people downloaded
- [ ] Bright look: frame mean luma at least 90, under 2 % pixels at 250 or above, vignette 0.07 or less, grain 0.015 or less, no bloom
- [ ] Investigation look: every shot's start, middle and end has mean luma at least 45, under 35 % pixels below 16, subject at least 70 and 1.4x its surround
- [ ] Each investigation scene has a written key, fill, rim and practical; DOF never blurs the subject
- [ ] No coplanar surfaces under 1 cm apart; no flicker in 6 consecutive frames at every transition and fast move
- [ ] No body through a body or a solid in any 0.1 s sample of shots with people; nobody hidden or headless
- [ ] Every held prop: wrist within 2 cm of the grip, clipping at most 1 cm, checked on 3 stills 0.3 s apart at contact
- [ ] Walking feet slide 0 cm; seated soles on the floor; nobody frozen while the narration says they act
- [ ] Every camera move eased, pushes at least 2.5 s, under 20 deg/s (8 in close-ups), no stop-start
- [ ] No tag or card covers a subject; tags 40 px inside the frame (9:16: inside 190 px top, 400 px bottom, 60 px sides); never two tags in one place
- [ ] Every text held at least 1.5 s after it settles; no scramble unresolved at a cut; no coloured glow on text
- [ ] Investigation: cuts within 0.05 s before their word; black and chapter cards only inside narration gaps; about 16 shots per minute
- [ ] No red stamps or verdict plaques, no synthetic-voice notice; investigation mix has no effects the user did not supply
- [ ] Mix about -14 LUFS; final file is the right size and fps, and frames pulled from the encoded file match the previews

---

## S06. Low poly shorts (game-capture people, one shot per clause)

A narrated short that looks like a capture from a modern low-poly 3D game: rigged low-poly people playing motion-capture clips in ready-made sets (casino, office, street, hospital, lab), drawn at a tiny internal resolution, scaled up soft, then sharpened until edges halo and fringed in red and blue. Every clause of the voice gets its own literal picture; numbers appear as 8-bit banners and bold callouts inside the picture, next to the thing they count. Two looks: **Bright** (flat daylight, saturated, small yellow lowercase captions, 30 to 45 s, about 30 cuts a minute) and **Moody** (dark rooms, warm key on the subject, glowing lamps, heavy halos, white captions, 45 to 90 s, about 24 cuts a minute). Master 1080 x 1920 (9:16) or 1920 x 1080 (16:9), 30 fps, full-rate motion (no animating on twos).
**Best route:** three.js (GLB people with `AnimationMixer.setTime(t)` are exact and deterministic, and the low-res plus sharpen plus fringe chain is one small shader pass).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 9:16 default; 16:9 as a reframed second version (re-aim every camera, never just crop) |
| Master resolution | 1080 x 1920 (or 1920 x 1080) |
| Internal render | Short side 320 px (Bright: 320 x 568) or 270 px (Moody: 270 x 480); long side = short x 16/9 rounded to even. Usable range 240 to 540 px short side; below 240 faces stop reading, above 540 the look turns clean |
| Upscale | Bilinear (soft), NOT nearest. The softness is the style; never "fix" it |
| Frame rate | 30 fps, every frame animated (mocap motion is smooth) |
| Palette, Bright | sky `#659dda`, horizon haze `#dcebf9`, grass `#808851`, caption yellow `#f0f000`, fact yellow `#ffd21a`, hazard `#f2c200`, void teal `#34808d`, void purple `#4e0170`, void red `#440201`, radio green `#3cff3c`, skin `#e0ac8a`, brand accent `#f0c000` |
| Palette, Moody | room black `#070408`, fog `#06080f`, navy `#0a192f`, felt `#0f5a2a` / `#024a1c`, dealer red `#ab3a27`, loss red `#e8231d`, chip blue `#536b9d`, gold `#c69c73`, lamp `#ffcf86`, money green `#36e24a`, cream `#efe6d2` (use instead of white paper), ink `#101014` |
| Callout colours | gain `#36e24a`, loss `#e8231d`, fact `#ffd21a`, also blue `#3aa0ff`, orange `#ff8a1c`, pink `#ff4fa3`, cyan `#3ff0ff`; UI panel blue `#2186e8` |
| Fonts | Inter 700 / 800 (any similar open-licence heavy grotesque) for captions and numbers; an original 5 x 7 pixel font (capitals, digits, `$ % + - / : ! ?`) for 8-bit banners and labels |
| Camera | Vertical FOV 56 deg default Bright (about 22.6 mm on a 24 mm-tall sensor), 42 deg default Moody (31 mm); face close-up 72 deg Bright (16.5 mm, wide-angle face) / 42 deg Moody; insert 50 deg + 14 deg dutch; POV 68 deg; low 64 deg; FOV never above 84 deg. Subject fills 74% of frame height by default (face 74%, insert 62%, wide 45%, low 70%, top-down 60%) |
| Light, Bright | Hemisphere sky `#dcebf9` / ground `#8c8a62` at 2.1; one directional `#fff3e0` at 1.6 from (4, 9, 6) aimed at (0, 0.8, 0); NO shadows; outdoors ambient 2.1, interiors 1.5 |
| Light, Moody | Hemisphere `#2a3f66` / `#0a0a12` at 0.55; one warm spot `#ffc98a` at 40 to 80 (45 default), range 20 m, cone 42 to 46 deg, penumbra 0.65, decay 1.6, 3 m above and in front of the SUBJECT and following it shot by shot; blue rim fill directional `#4a6fb0` at 0.45 from (-5, 4, -3); visible lamps = emissive bulb + point light `#ffc070` 9, range 7 m, decay 1.8; neon pair `#ff2fb0` / `#2fe0ff` at 18 for club rooms |
| Shadows | Bright: none. Moody: soft shadows, 1024 map, blur radius 4, bias -0.0006, normal bias 0.03 |
| Fog | Bright exteriors: linear haze `#c9dcef` from 30 m to about 260 m. Moody interiors: exponential `#06080f`, density 0.05, background the same colour |
| Sharpen | Unsharp at internal res: `c + k * 1.7 * (c - mean of 4 neighbours)`; k = 0.28 Bright, 0.75 Moody (Moody shows clear 1 px halos) |
| Chroma fringe | Red and blue sampled outward / inward from centre; offset = ca x 1 internal px x (1.2 + 6 r^2); ca 0.35 Bright, 1.0 Moody (about 1 px at the centre, 2 to 3 px at the corners). Overlay text gets 55% of the same fringe |
| Bloom | Half-res bright pass, threshold 0.88 Bright / 0.82 Moody (soft knee +0.25), 4 separable blur passes, added at 0.18 Bright / 0.40 Moody. Soft shoulder above 0.85 luminance |
| Vignette | 0 Bright; 0.5 Moody (darkening from 12% to 72% of the radius) |
| Grain | none |
| Optional strict PS1 toggles | Off by default: vertex snap to a grid of (internal W/2 x internal H/2), affine texture warp, 4 x 4 Bayer dither to 32 levels per channel. Only for a "retro console" brief |
| Shot length | Bright: median 1.5 s, 28% under 1 s, 30 to 33 cuts/min. Moody: median 1.8 s, mean 2.4 s, about 24 cuts/min. Never above 4 s unless the camera travels |
| Cuts / transitions | Bright 90% hard cuts, rest push wipes (mostly vertical), 7-strip blinds, colour-shift time lapse. Moody 85% hard cuts, pixel-mosaic dissolve for a state change of one object, white flash on a shock (peak 70% white, 0.1 s), drop to black, split screens with a 1.5 px white seam. All transitions 0.36 s |

### Cast

- Source: a CC0 low-poly character pack (realistic low-poly bodies, not toy-rounded) plus a CC0 universal animation library whose clips share that pack's skeleton (Quaternius publishes both). Load as GLB. One video = one pack style; never mix rounded toy people with realistic ones.
- Height 1.6 to 1.9 m, at real scale. Seats 0.45 m high, desks 0.75 to 0.78 m, standing work surface 1.0 m (standing typing hands sit at 1.03 m).
- One recurring protagonist with costume and expression changes, plus roles (dealer, doctor, boss, clerk, police, stranger). Keep the same body, hair and outfit colours for a role across the whole video.
- Faces: a drawn face, not modelled eyes. Paint a 3 x 3 sheet of original expressions on a canvas (neutral, shocked, grin, grimace, crying, smug, scared, thinking, laughing; eyes and mouth as separate layers) and show one cell on a small plane or decal on the front of the head. Change the cell on the word that carries the feeling, never on a timer.
- Outfits must read as cloth: no skin-coloured tops. Dark suits `#1d2230`, dealer vest `#ab3a27`, scrubs `#4fa3a5`, lab coat `#e6e6df` (not pure white), police `#1f3466`.
- Primitives fallback (no pack available): 1.75 m person = feet boxes 0.10 x 0.08 x 0.26, legs 0.86 m (two boxes 0.15 x 0.43, knee break), hips 0.34 x 0.20, torso 0.38 x 0.55 x 0.22, arms 0.09 x 0.62 in two segments, head box 0.22 x 0.26 x 0.24 with the face plane, hair a slightly larger box cap. Pivot each limb at its joint and drive it with your own keyed angles; walks then need foot-plant logic (see Motion law).
- Never: T-poses on screen, sliding feet, photos of real faces, a real person's likeness, platform logos, three people side by side across a 9:16 frame (stack them along the camera axis instead).

### Stages

- Sets: casino (rows of upright slot cabinets, green felt tables, chips), office (desks, monitors, water cooler), street (sidewalk, road tiles, storefronts, parked cars), hospital (beds, curtains, drip stand, monitors), lab (benches, screens, glassware), plus bedroom, living room, kitchen, diner, classroom, courtroom, park, farm, desert, stadium. Build them from a CC0 furniture / city pack (Kenney, Quaternius) and CC0 textures (Poly Haven, ambientCG: felt, carpet, wood floor, concrete, asphalt, tiles, marble, brick, grass).
- Rooms are closed boxes: four walls and a ceiling, 3.0 m high, typically 8 x 8 m; the camera always stays inside. Exteriors need a ground at least 20 m in radius plus haze, so no world edge shows.
- Three depths in every frame: a foreground prop or shoulder, the subject, background dressing or extras. No empty floor in the bottom third: the caption lives there, but the picture must not die there.
- Furniture faces its use: chairs face their table with the same yaw as the sitter; signs sit 1 cm in front of their wall; rugs are scaled in width with a fixed 1 to 2 cm height (a uniform scale turns a rug into an 18 cm slab).
- Symbolic "void" sets for abstract beats: flat teal `#34808d`, glowing grid floor, black with white grid, wavy purple `#4e0170` or red `#440201` backdrop, star field. ONE object plus one label or number in the void, lit by hemisphere 1.4 + white key 1.8.
- Library prop sizes are approximate (+-30%): set an explicit height for anything next to a person. Stack things vertically in 9:16 (a coin stack, not a row of coins: wide objects frame small).
- Moody: no white surfaces under a lamp; tint paper, sheets and table tops to cream or grey, glow only lamps, screens and neon.

### Motion law

- People ALWAYS act: a clip that fits the words (talk, phone call, typing, point, shrug, facepalm, hands on head, cheer, pick up, sit, fall, get up), an expression, a head turn toward what matters. Idle is the fallback, never the plan.
- Clips: blend 0.2 to 0.25 s between them. Non-looping gestures start and end on idle; start a gesture after a walk has ended, not during it.
- Walks: move the root at the clip's own ground speed (measure the planted foot over one cycle on this body), about 2 steps a second; never slide a body by hand. Walk at least 1.2 m. A walk that crosses a shot starts at the shot's first frame. Planted-foot slide must stay under 3.5 cm.
- Head turns at most 70 deg from the body; beyond that turn the body first.
- Hand-overs: the giver's hold ends at time T and the taker's begins at T, both hands at the prop at T.
- The camera ALWAYS moves: default push-in of 5 to 6% of the distance per second, eased in-out cubic. Other moves: drift sideways, orbit 6 to 12 deg/s, dutch push 10 to 25 deg (16 default), insert macro with 14 deg dutch, wide-angle face close-up, POV from a person's eyes, top-down over tables and beds with a slow turn, tracking alongside a walker at hip height 0.6 m, follow from behind at 1.7 m, fast pull-out over 10 frames (0.33 s) from an insert to the wide. A push needs at least 2.5 s to read.
- One clause = one shot: split the timed script at commas, "and", "but", "so", "because", "which", or a new verb; 4 to 8 words = 1.2 to 2.5 s; a 2 to 3 word punch = 0.6 to 1 s. Cut on the last word of the clause.
- Frame 0 is a finished, lit, moving shot of the strongest moment (the hook). The last shot either lands a punchline image or replays the opening so the video ends on its first frame (a loop). Nothing after the last word.
- Banned: red rubber-stamp verdicts ("DENIED", "CLOSED" and the like), any on-screen notice about the voice, strobing white flashes on every bolt (flash once, about 0.1 s), cutting faster than a shot can be read.

### Words on screen

| | Bright | Moody |
|---|---|---|
| Caption font | Inter 700, 46 px | Inter 800, 50 px |
| Colour / outline | `#f0f000` fill, black stroke 5.5 px | `#ffffff` fill, black stroke 7 px, shadow `rgba(0,0,0,0.55)` offset 2, 3 px |
| Position | centre at 67.5% of height (9:16); 82% in 16:9 | centre at 75% of height; 82% in 16:9 |
| Case | all lowercase, trailing comma removed | as spoken (sentence case) |
| Chunk | 2 to 4 words, max 26 characters | 2 to 5 words, max 24 characters |
| Width | one line, shrink to fit 90% of width (70% in 16:9) | same |

- Chunk breaks at a pause over 0.28 s, at punctuation once 2 words are in, or at the limit. Join a lone one-word chunk to the one before. Hard swaps, no animation; a chunk stays until the next starts or 1.2 s after its last word.
- In-picture numbers (one at a time, anchored to their object and following it, never on a face or hair, never in the caption band):
  - "num": Inter 800, 110 px, black stroke 16% of size, drop shadow offset 6% / 8% at 85% black, vertical gradient to 18% darker; green gains, red losses, yellow facts; optional sub line at 45% size.
  - "banner" (the 8-bit number): pixel font 70 px tall (10 px per font pixel), white text, red `#e8231d` bar with 3 font-pixel padding and a darker bar (35% darker) offset one font pixel down-right.
  - "pixel" label: 56 px pixel font, green, dark-green outline `#04210a`.
  - Pop in over 0.25 s with a back-overshoot (scale about 1.15 peak), float 4 px up and down at 1.6 rad/s, fade out 0.15 s. Hold every text at least 1.5 s after it settles.
- Game-UI panels: 640 x 340 px, blue `#2186e8` bevelled frame with a 6 px dark inner line, title 92 px, sub 34 px. LIVE scoreboard: red `#e8231d` tag 120 px wide, Inter 800 at 36 to 40 px.
- Minimum text height on the 1080-wide master: 26 px. Keep the bottom 20% of the picture free of important action.

### Sound

- Voice: deadpan third person (Bright: weird facts, dumb crimes, body horror) or second person ("You run a casino...", Moody, ends on a rhetorical question). 3.3 to 3.4 words a second (about 200 wpm), speech from 0.1 s, almost no pauses.
- SFX only on picture events, never on every cut: whoosh on wipes and pull-outs, pop on callouts, coin / cash on gains, thud when someone lands, glass, door, phone ring before a call, typing under keyboards (cut to length with a fade), chips on bets, gasp on a shock, heartbeat under tension. Prefer whole CC0 recorded packs (Kenney audio) over single downloads; synthesized pop / click / tick / whoosh / thud are fine.
- Music: none by default (music is the user's choice). If asked, one quiet bed about 27 dB under the voice. Ambience only when the scene needs it (rain, crowd, city at -40 to -34 dB, room tone at most -45 dB).
- Master: -14 LUFS integrated, true peak -2 dBTP, voice always on top. (Method: K5.)

### Route 0: the shipped engine

This style ships with its own engine: `lowpoly` (runtime in `engines/lowpoly/` of the engines folder, its own skill folder in `engine-skills/lowpoly-shorts/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in this file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new lowpoly my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `lowpoly` (runs on the host page: `engine.mjs frame / sheet / check / render` all work). Sample: `samples/lowpoly`.

**project.json settings that matter**
- `format`: `vertical` (default, 1080 x 1920) or `landscape` (1920 x 1080). Any value other than `landscape` is vertical.
- `look`: `bright` (daylight, saturated sets, 320 px internal render, small yellow lowercase captions) or `moody` (dark
  rooms, warm key light, 270 px render, heavy sharpening, colour fringe, vignette, bold white captions).
- Optional, normally left to the look: `render.short` (internal pixels, 160 to 720), `post` (sharpen, ca, bloom, vignette,
  grain), `captions` (on, size, y, case), `camera` (push, shake), `transitions.duration`, `ps1` (snap, affine, dither),
  `brand.color` ('#rrggbb').
- The engine draws captions from `audio/timeline.json` by itself. Never "fix" the soft low-res upscale: it is the style.

**Read first (paths in the pack)**
1. `engine-skills/lowpoly-shorts/references/engine_api.md` (shot, S.person, sets, kit, callouts, cameras, transitions)
2. `engine-skills/lowpoly-shorts/references/library.md` and `references/motion.md` (asset ids, the mocap clip names)
3. `engine-skills/lowpoly-shorts/references/style.md`, then `PITFALLS.md`

**Scene shape:** `shot({ say: 'first words', set: 'office', build(S) {...}, trans })`. Shots are timed from their words
in the timeline (`say`), so the timeline must contain the scene's words. Library ids are plain strings in the scene
files: the engine scans and preloads them from `__lib/` (served by engine.mjs from `engines/lowpoly/library`).
The hero is `S.person({ ...HERO })` from `models.js`; without the app the main character falls back to the roster default.

**App-only steps in the skill docs, and what to use instead**
- `check_preview`, `render_frames`: use `engine.mjs frame <dir> --t <s> --scale 0.5` (or `--times a,b,c`) and `sheet`.
- `check_layout`: `node TOOLS/engine.mjs check <dir> --layout` runs the engine's own layout pass and prints its findings
  (cut-off text, overlaps, hidden faces and so on). Still look at a still of every shot.
- Sound events: `node TOOLS/engine.mjs events <dir>` writes what the scenes scheduled to `out/events.json` and a draft
  `cues.engine.json` already mapped to the built-in sounds of `mix.mjs`; review it, then use it as `cues.json`.
- `lowpoly_asset` search / add / credits: not available. Search `engines/lowpoly/library/index.json` (ids, kinds, tags,
  licence) and look at `engines/lowpoly/library/previews/*.webp`. New models: put the .glb in the project's own
  `library/` folder (engine.mjs serves it before the pack library at `__lib/`) with its own index entry.
  Credits: the CC-BY authors are in `engines/lowpoly/library/CREDITS.json`; copy the lines for the ids you used.
- Sound design (`sfx()` in scenes, `scripts/sound_design.py`): the engine's `sfx()` calls make no sound outside the app.
  Write a `cues.json` by hand from the same picture times and run `mix.mjs` (built-in pop click tick blip ding thud
  whoosh riser). No music bed, as the skill says.
- Captions: none to do; the engine draws them. For real narration run `captions.mjs`, then `engine.mjs timeline <dir>`.

**Limits hit**
- `--verbose` lists `fonts/orbitron.woff2` and `fonts/share-tech-mono.woff2` as missing: the host page only probes for
  them, the engine uses its own Inter fonts. Harmless.
- `S.callout(..., { x, y })` is not a thing: a callout with no `on` sits at 30 % height; nudge it with `dx` / `dy`.
- A seated typing person: `person.sit({ pos: [0, .45, -.75], ry: Math.PI }, { enter: false, clip: 'G_Typing_Seated_Loop' })`
  in the office set, camera `side` 60 to 90 (from behind, the chair back hides him).

### Route A: three.js

1. Make the project at the master size: `node TOOLS/new.mjs my-short --size 1080x1920 --fps 30 --dur 38` (16:9: `--size 1920x1080`). Put the character GLB, the animation library GLB, furniture GLBs and textures in `my-short/assets/`. Use only uncompressed GLB (no Draco / Meshopt / KTX2) under about 8 MB each.
2. Voice and words: `node TOOLS/captions.mjs my-short --audio audio/voice.wav --script script.txt --max-words 4` (Bright) or `--max-words 5` (Moody). Then cut `words.json` into clauses (Motion law) and write a shot table: clause, literal picture, set, cast + clip, camera, callout, transition, start / end from the word times.
3. Renderer: `new THREE.WebGLRenderer({ canvas: film, antialias: false, preserveDrawingBuffer: true })`, `setPixelRatio(1)`, size = master. `shadowMap.enabled = true`, type `PCFSoftShadowMap` (Moody only casts). Output sRGB, tone mapping off (the final pass does a soft shoulder).
4. Low-res target: `WebGLRenderTarget(RW, RH, { type: HalfFloatType, depthBuffer: true, minFilter: LinearFilter, magFilter: LinearFilter })` with RW x RH = 320 x 568 (Bright) or 270 x 480 (Moody), swapped for 16:9. The depth buffer is not optional: without it hair draws over faces and far walls over people.
5. Materials: keep the pack's `MeshStandardMaterial`; set roughness 0.8 to 1, metalness 0 for cloth, walls and floors; `flatShading` only for primitive fallbacks. If the character GLB stores a mask in vertex colours, switch `vertexColors` off or heads render black. Screens, lamps, neon: `MeshBasicMaterial` (they feed the bloom). Moody: nothing else may exceed 0.8 luminance.
6. Cast: load the character pack once in `FILM.ready`, `SkeletonUtils.clone()` per person, one `AnimationMixer` per person. In `renderAt(t)` call `mixer.setTime(localTime)` with a manual cross-fade (weights from t) for the 0.25 s blends. Re-bind hair and accessories to the body's own skeleton. Face: a `CanvasTexture` sheet, cell chosen from t. The mixer only rewrites a bone when its sampled value changed, so head turns added on top pile up on held poses: call `skeleton.pose()` and sample the clip tracks yourself each frame if you add offsets (`track.createInterpolant().evaluate(time)` per track, written to the bone every frame).
7. Sets: build each set once as a `Group` (room box with ceiling, furniture, lamps) and toggle visibility per shot; shot-specific dressing hangs on a child group. Light rigs exactly as in the Fingerprint table; in Moody re-aim the warm spot at the current shot's subject every frame.
8. Cameras: one `PerspectiveCamera` whose position, target, FOV and roll are pure functions of `(shot, t)`; ease with in-out cubic; keep the camera inside rooms.
9. Post chain, in this order: scene into the low-res target, then bloom (half-res bright pass plus blur) at internal resolution, then ONE full-size pass that samples the target bilinearly and applies sharpen, chroma fringe, bloom add, soft shoulder, grade, vignette. Transitions (push, blinds, mosaic, flash) mix two low-res targets before the final pass, like a real capture.
10. Overlay: a second 2D canvas, master size, on top of `film`: captions from `captions.json`, callouts projected from the 3D anchor (`vector.project(camera)`), banners, panels. Clamp callouts to 14 to 86% of width and 8 to 90% of height.
11. Check: `node TOOLS/preview.mjs my-short --t 2.0`, then `--sheet 12`; fix (L7); `node TOOLS/mix.mjs my-short --voice audio/voice.wav --cues cues.json` and `node TOOLS/render.mjs my-short --audio out/mix.m4a`.

Snippet 1, the full-size final pass (my own; drop it on a fullscreen quad with an orthographic camera):

```js
const finalPass = new THREE.ShaderMaterial({
  uniforms: { tLow: { value: lowRT.texture }, texel: { value: new THREE.Vector2(1 / RW, 1 / RH) },
              sharpen: { value: MOODY ? 0.75 : 0.28 }, ca: { value: MOODY ? 1.0 : 0.35 },
              vig: { value: MOODY ? 0.5 : 0.0 }, aspect: { value: W / H } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  fragmentShader: `uniform sampler2D tLow; uniform vec2 texel; uniform float sharpen, ca, vig, aspect; varying vec2 vUv;
  vec3 sharp(vec2 uv){ vec3 c = texture2D(tLow, uv).rgb;
    vec3 n = (texture2D(tLow, uv + vec2(texel.x, 0.)).rgb + texture2D(tLow, uv - vec2(texel.x, 0.)).rgb
            + texture2D(tLow, uv + vec2(0., texel.y)).rgb + texture2D(tLow, uv - vec2(0., texel.y)).rgb) * .25;
    return max(c + sharpen * 1.7 * (c - n), 0.); }
  void main(){ vec2 d = vUv - .5; float r2 = dot(d * vec2(aspect, 1.), d * vec2(aspect, 1.));
    vec2 off = d * ca * texel.x * (1.2 + 6. * r2);
    vec3 c = vec3(sharp(vUv - off).r, sharp(vUv).g, sharp(vUv + off).b);
    c = c / (1. + max(c - .85, 0.) * .9);
    c *= 1. - vig * smoothstep(.12, .72, r2 * 1.9);
    gl_FragColor = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)), 1.); }` });
```

Snippet 2, a person driven purely by t (cross-fade between two clips, walk at the clip's speed):

```js
function poseActor(a, t) {               // a = { mixer, actions: { name: AnimationAction }, plan: [...] }
  const seg = a.plan.findLast(p => t >= p.at) || a.plan[0];
  const prev = a.plan[a.plan.indexOf(seg) - 1];
  const k = prev ? Math.min(1, (t - seg.at) / 0.25) : 1;      // 0.25 s blend
  for (const act of Object.values(a.actions)) act.setEffectiveWeight(0);
  a.actions[seg.clip].play().setEffectiveWeight(k);
  a.actions[seg.clip].time = (t - seg.at) % a.actions[seg.clip].getClip().duration;
  if (prev && k < 1) { a.actions[prev.clip].play().setEffectiveWeight(1 - k);
    a.actions[prev.clip].time = (t - prev.at) % a.actions[prev.clip].getClip().duration; }
  a.mixer.update(0);                                          // apply weights and times, no clock
  if (seg.path) {                                             // walk: distance = clip ground speed x time
    const d = Math.min(seg.length, (t - seg.at) * seg.speed);
    seg.path.getPointAt(d / seg.length, a.root.position);
  }
}
```

### Route B: Blender MCP

Blender works well for the people and the light (real soft shadows, EEVEE bloom) but the look's signature (bilinear upscale + unsharp halo + edge fringe) is a post step. Render the internal resolution from Blender and finish in ffmpeg.

1. New file, save it as `lowpoly_short.blend` at once. Scene: 30 fps, frame range from the voice length x 30.
2. Render engine: EEVEE (fast, bloom-like glow, soft shadows; Cycles adds nothing at 320 px). Resolution 320 x 568 (Bright) or 270 x 480 (Moody), percentage 100. Colour management: view transform **Standard**, look None, exposure 0, gamma 1 (AgX / Filmic would wash out the saturated Bright primaries and the black Moody rooms). Film filter size 0.5 px or less, so the low-res image stays crisp before the post sharpen.
3. Camera: sensor fit Vertical, sensor height 24 mm; lens 22.6 mm (56 deg Bright default), 31 mm (42 deg Moody default), 16.5 mm (72 deg face close-up), 25.7 mm (50 deg insert). Camera roll 14 to 16 deg on inserts and dutch shots.
4. Cast: import the CC0 character GLB (File > Import > glTF), then the CC0 animation library GLB; its actions share the skeleton. Per person: duplicate the armature with linked meshes, push clips as NLA strips with 6 to 8 frame blend in / out (0.2 to 0.25 s). Walks: animate the root along a path at the clip's measured ground speed; check the planted foot in the viewport at 3 frames 3 apart. Never use Mixamo-licensed clips. Faces: an image texture plane on the head with the 3 x 3 expression sheet; switch cells with a keyed UV offset (constant interpolation).
5. Light, Bright: world colour `#dcebf9` strength 1.0, Sun `#fff3e0` strength 3.0, angle 10 deg, rotation pointing down from (4, 9, 6), shadows off in the light. Moody: world `#0a0a12` strength 0.15, Spot `#ffc98a` 400 to 800 W, spot size 44 deg, blend 0.65, radius 0.3 m, placed 3 m above and 1.2 m in front of the subject; Area fill `#4a6fb0` 60 W from back-left; lamp bulbs = emission 5 spheres + Point `#ffc070` 50 W.
6. Glow: in Blender 4.2 and later EEVEE bloom moved to the compositor (Glare node, type Bloom or Fog Glow, threshold 0.82 to 0.88, mix 0.18 Bright / 0.4 Moody); in older EEVEE use the Bloom panel. Check the node and property names in your version.
7. Fog (Moody): a world Volume Scatter is too heavy at this size; use the compositor Mist pass mixed toward `#06080f` (mist start 2 m, depth 18 m).
8. Render the frames as PNG at internal resolution, then upscale and finish in ffmpeg, then mix and mux (`node TOOLS/mix.mjs ... --mux`). Captions and callouts: burn them with the overlay page (K4); Blender text objects would be fringed and pixelated with the scene, which is wrong for captions.

```python
import bpy
s = bpy.context.scene
s.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in [e.identifier for e in
    bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'BLENDER_EEVEE'
moody = True
s.render.resolution_x, s.render.resolution_y = (270, 480) if moody else (320, 568)
s.render.resolution_percentage = 100
s.render.fps = 30
s.view_settings.view_transform = 'Standard'
s.view_settings.look = 'None'
cam = bpy.data.objects.get('CAM_main') or bpy.data.objects.new('CAM_main', bpy.data.cameras.new('CAM_main'))
if cam.name not in s.collection.objects: s.collection.objects.link(cam)
cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 24
cam.data.lens = 31.3 if moody else 22.6
s.camera = cam
bpy.ops.wm.save_mainfile()
```

ffmpeg finish for the PNG sequence (Moody numbers; Bright: unsharp amount 0.5, rgbashift 1 px, no vignette):
`scale=1080:1920:flags=bilinear,unsharp=5:5:1.3:5:5:0,rgbashift=rh=-2:bh=2,vignette=angle=0.55`

### Which route when

three.js is the better fit: the whole look (internal res, sharpen, radial fringe, bloom, overlay with its own lighter fringe) is one deterministic pass, mixers are frame-exact, and a 40 s short renders in minutes. Pick Blender when the shots need real soft shadows across many people (a crowded Moody casino floor), hand-tuned contact poses (sitting, lying, hand-overs) that you want to fix by eye in the viewport, or when the user already has the cast rigged in a .blend. The ffmpeg fringe in Route B is uniform, not radial; that is acceptable but slightly flatter.

### Shot cards

#### P23 Whole vertical low-poly short
- Makes: a complete 9:16 narrated low-poly game-capture short, one shot per clause
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, about 40 s, internal 320x568 (Bright) or 270x480 (Moody), sharpen 0.28 / 0.75, fringe 0.35 / 1.0

~~~text
Make a 40 second vertical (1080x1920, 30 fps) low-poly 3D short about [TOPIC: why a hotel in the desert keeps every clock stopped at 4:10]. Look: [LOOK: Moody].
Look: a capture from a modern low-poly game. Draw the 3D at 270x480 (Moody) or 320x568 (Bright), scale it up bilinear, sharpen (unsharp 0.75 Moody / 0.28 Bright, visible 1 px halos), red-blue edge fringe about 1 px at centre and 3 px at corners (Moody) or a third of that (Bright), bloom on lamps and screens only, vignette 0.5 in Moody. Moody: near-black rooms #070408, one warm key #ffc98a above and in front of the subject, blue rim #4a6fb0, glowing lamps #ffc070, soft shadows. Bright: flat daylight, sky #659dda, no shadows, saturated colours.
Scene / Shots: write a 130 word script at 3.3 words per second, hook in the first sentence, 3 to 6 concrete steps, one number that grows, a dry ending that loops into the first line. Split it at every clause: one clause = one shot of 1.2 to 2.5 s (about 24 shots a minute Moody, 30 Bright). Each shot is a literal picture of its clause. Cast: one invented protagonist (rigged CC0 low-poly person, drawn face) in a dark green suit #1d3a2a plus 2 roles. Sets: a hotel lobby, an office, a street; abstract beats go to a black void with one object and a label.
Motion: people always act (talk, point, type, sit, fall); feet never slide; the camera always moves (push-in 5 percent per second, dutch 16 degrees on inserts, a 0.33 s pull-out once). 85 percent hard cuts, one white flash at 70 percent on the twist.
Words on screen: captions Inter 800 50 px white with 7 px black outline at 75 percent height, 2 to 5 words (Bright: Inter 700 46 px yellow #f0f000 lowercase at 67.5 percent, 2 to 4 words). Every number from the voice appears once as an 8-bit pixel banner, white on red #e8231d, 70 px tall, next to its object.
Sound: voice on top, effects only on picture events, no music, -14 LUFS.
Checks: show me one test frame at 2.0 s and a 12-frame sheet before rendering.
~~~

#### P24 Moody casino number banner
- Makes: one 3 s Moody shot where an 8-bit banner number pops next to a slot cabinet
- Route: three.js
- Settings: 1080x1920, 30 fps, 3 s, internal 270x480, sharpen 0.75, fringe 1.0, bloom 0.4, vignette 0.5

~~~text
Make a 3 second vertical shot (1080x1920, 30 fps) for the line [LINE: "and the machine had eaten 9,400 dollars"].
Look: low-poly game capture, Moody. Render at 270x480, upscale bilinear, unsharp 0.75 so edges halo, red-blue fringe 1 px at centre rising to 3 px at the corners, bloom threshold 0.82 at 0.4 on the cabinet screen only, vignette 0.5. Room near-black #070408 with fog #06080f, carpet in dark red, rows of upright slot cabinets 1.9 m tall with glowing reels. One warm spot #ffc98a, cone 44 degrees, 3 m above the player; blue rim #4a6fb0 from behind left.
Scene: an invented gambler, 1.78 m, grey hoodie #3b3f4a, drawn face, stands 0.9 m in front of a cabinet called "LUCKY OASIS" (original name), right hand pressing the button.
Shots: camera at 42 degrees vertical FOV, low three-quarter angle from the cabinet side so the face and the screen both read, slow push-in 5 percent per second, eased.
Motion: press clip from 0.0 s, the expression changes from neutral to shocked exactly on the word "9,400". The reels stop one after another at 0.6, 0.9 and 1.5 s (the last one crawls).
Words on screen: on "9,400" an 8-bit banner "-$9,400" pops beside the cabinet (not on the face, not below 70 percent height): original 5x7 pixel font, 70 px tall, white letters on a red #e8231d bar with a 35 percent darker shadow bar offset one font pixel, pops in 0.25 s with a slight overshoot, floats 4 px. Captions Inter 800 50 px white, 7 px black outline, at 75 percent height.
Sound: button click at 0.1 s, reel ticks, a low thud on the banner.
Checks: show me frames at 0.5, 1.6 and 2.8 s; the banner must be fully inside the frame and off the face.
~~~

#### P25 Bright clinic walk and track
- Makes: a 4 s Bright tracking shot of a nurse walking a hospital corridor with a callout counter
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 4 s, internal 320x568, sharpen 0.28, fringe 0.35, no shadows, no vignette

~~~text
Make a 4 second vertical shot (1080x1920, 30 fps) for the line [LINE: "she walked eleven kilometres every single shift"].
Look: low-poly game capture, Bright. Render at 320x568, upscale bilinear, light unsharp 0.28, faint red-blue fringe, bloom 0.18 above 0.88 brightness only, no vignette, no shadows. Flat daylight: hemisphere light sky #dcebf9 over ground #8c8a62 at high strength plus one soft sun #fff3e0 from high front right. Walls pale mint #cfe7dc, floor light grey tiles, window light, saturated accents.
Scene: a hospital corridor 2.4 m wide and 18 m long, closed ceiling with panel lights, beds and a drip stand along the left wall, a door sign "WARD 7" on the right wall, two extras in the background. The nurse: invented, 1.68 m, teal scrubs #4fa3a5, dark bun, drawn face with a tired smile.
Shots: tracking camera beside her at hip height 0.6 m, 3 m to her side, vertical FOV 56 degrees, moving with her; keep her head in the upper third.
Motion: she walks 6 m along the corridor at the walk clip's own speed (about 2 steps a second, feet planted, no sliding); at 3.0 s she glances at the camera.
Words on screen: a yellow #ffd21a number callout "11 KM", Inter 800 110 px with a thick black outline and drop shadow, follows a point 0.4 m above her head from 1.0 s, pops in over 0.25 s. Captions: Inter 700 46 px, lowercase, yellow #f0f000 with a 5.5 px black outline, centred at 67.5 percent height, 2 to 4 words per caption.
Sound: soft footsteps on tile, a pop on the callout, no music.
Checks: show me frames at 0.5, 2.0 and 3.5 s and three frames 0.1 s apart at 2.0 s to prove the feet do not slide.
~~~

#### P26 Lab void explainer orbit
- Makes: a 3.5 s symbolic void shot, one object orbiting with a pixel label
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 3.5 s, internal 320x568, Bright post, teal void

~~~text
Make a 3.5 second vertical shot (1080x1920, 30 fps) for the line [LINE: "because one gram of the crystal holds a whole battery"].
Look: low-poly game capture, Bright. Render at 320x568, upscale bilinear, unsharp 0.28, faint red-blue fringe, bloom 0.18 on the glowing object only, no vignette.
Scene: an abstract void. Flat teal #34808d floor and backdrop that meet with no visible horizon line, haze to the same teal. In the centre on a small dark grey pedestal (0.4 m tall, 0.5 m wide) floats one faceted low-poly crystal, 0.3 m tall, 12 facets, colour #6fe3ff with a soft self-glow, turning 30 degrees per second. Beside it a small invented battery shape, 0.25 m, yellow #f2c200 with black stripes, so the comparison is clear. Nothing else in the frame. Light: hemisphere white over #445566 plus one white key from front right.
Shots: orbit camera at 10 degrees per second around the crystal at 1.6 m distance, vertical FOV 50 degrees, slightly high (0.45 m above the crystal), crystal at 40 percent of frame height, slow push of 5 percent per second at the same time.
Motion: on the word "battery" the battery pops up from the pedestal edge with a 0.25 s overshoot.
Words on screen: a pixel-font label "1 G = 1 BATTERY" in the original 5x7 pixel font, 56 px tall, green #36e24a with dark green outline #04210a, placed above the crystal, never in the lower third. Captions Inter 700 46 px, lowercase, yellow #f0f000, 5.5 px black outline, at 67.5 percent height.
Sound: a soft riser under the orbit, a blip on the label, a pop on the battery.
Checks: show me a frame at 2.0 s and confirm the label is at least 26 px tall and not cut by the frame edge.
~~~

#### P27 Office dutch insert pull-out
- Makes: a 2.5 s office insert of a monitor that snaps out to the wide room
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 2.5 s, internal 270x480, Moody post, 10-frame pull-out

~~~text
Make a 2.5 second vertical shot (1080x1920, 30 fps) for the line [LINE: "the spreadsheet said they had lost four hundred customers"].
Look: low-poly game capture, Moody. Render at 270x480, upscale bilinear, strong unsharp 0.75 with visible halos, red-blue edge fringe about 1 px rising to 3 px in the corners, bloom 0.4 above 0.82 on the monitor screen and the desk lamp only, vignette 0.5. Office at night: near-black walls #0a192f, warm desk lamp #ffc070 glowing, one warm key #ffc98a on the worker, blue rim #4a6fb0, soft shadows, fog #06080f.
Scene: an open-plan office, 8 x 8 m closed room with a 3 m ceiling, four desks with dark monitors, one lit monitor showing an invented spreadsheet app "LEDGERLY" with a red falling line chart and the cell "-400" in red #e8231d. At that desk sits an invented manager, 1.80 m, navy suit #1d2230, loosened tie, drawn face, hands on head.
Shots: the shot opens as a macro insert on the monitor (vertical FOV 50 degrees, camera 0.45 m from the screen, 14 degree dutch roll, slow push). At 1.2 s the camera pulls out in 10 frames (0.33 s, eased) to a wide of the room at 42 degrees FOV, level, with the manager at 45 percent of frame height. Hold and keep a gentle push to the end.
Motion: the manager plays a hands-on-head despair loop from 1.2 s, expression worried, then crying on "lost".
Words on screen: no callout (the number is on the screen). Captions Inter 800 50 px, white, 7 px black outline with a soft shadow, at 75 percent height, 2 to 5 words.
Sound: a whoosh on the pull-out, a low thud on "lost", quiet keyboard typing from another desk at -30 dB.
Checks: show me frames at 0.6, 1.4 and 2.3 s; the screen must not blow out to white.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| The low-res render target had no depth buffer: hair drew over faces, far walls over people | Always create the target with a depth buffer |
| Moody people became black silhouettes | The warm key must aim at the current subject every shot; a keyframed camera must still tell the light who the subject is |
| Bloom ate white table tops, paper and walls in Moody | Keep every non-light surface under 0.8 brightness; tint paper and sheets cream `#efe6d2` or grey; glow only lamps, screens, neon |
| A white flash on every lightning bolt strobed for 1 to 2 s | One flash, about 0.1 s (2 to 3 frames), peaking at 70% white, never full white |
| Heads rendered black on the character pack bodies | The base mesh stores a mask in vertex colours: switch vertex colours off on those materials |
| Hair and beards came out turned 180 deg after rebinding with a generic helper | Bind attachments to the body's own skeleton with its own inverse bind matrices, then check one close-up |
| Chairs placed with yaw + 180 deg: every seated person's shins went through the chair back | A chair has the same yaw as its sitter and faces its table; check one still before copying a seating helper |
| A rug scaled uniformly to 5.5 m became an 18 cm slab and feet sank into it | Scale rugs in width only with a fixed 1 to 2 cm height, or use a floor texture |
| A seat block 0.5 m deep under a sitter swallowed the calves | Seat depth about 0.34 m, top at 0.45 m, front edge at the knees |
| A briefcase held 22 cm off the hand swung through the thigh on the walk | Hold props within 3.5 cm of the palm; hang bags close or use a smaller one |
| A sitting clip rotated onto the back for "asleep" put the legs in the air | Use proper lying clips; the lying clip floats about 0.42 m, so lower the root to surface minus 0.42 m |
| Gestures started during a walk were overridden when the walk ended in idle | Start gestures after the walk's end time |
| `lookAt` on a body facing away twisted the head about 180 deg | Turn the body toward the target (yaw = atan2(dx, dz)); use head turns only for under 70 deg |
| Two people side by side in 9:16 framed tiny | Stack two-shots along the camera axis (over the shoulder); stack objects vertically (a coin stack, not a row) |
| A tiny 4 m hill under a low camera filled the frame like a slab, and the world's edge showed | Wide low ground meshes (radius about 10 m, height scale 0.1) and the camera above the slope; haze the horizon |
| Labels ("7/7", names) sat on the hair and read as part of the head | Place labels beside or well above the head; never more than 20% over a face |
| Teal trees, salmon rocks and a skin-coloured top broke the look | Natural greens and greys outdoors (tint packs about 80% toward them), outfits that read as cloth |
| Captions at 67.5% height sat in the middle of a 16:9 picture | In 16:9 move captions to the lower band (82% height) and put panels beside the subject |
| Downloads from a public media archive left empty sound files after about 40 requests (rate limit), and "whoosh" searches returned spoken-word recordings | Prefer whole CC0 sound packs; check file sizes and titles; fetch in small batches |
| A quiet music track sat 33 dB under the voice and the level slider did nothing | Normalise any user music to -16 LUFS first, then apply the offset; measure voice-to-music while speaking |

### Ship check

- [ ] Internal render is 320 x 568 (Bright) or 270 x 480 (Moody), swapped for 16:9; upscale is bilinear, not nearest
- [ ] A crop at 300% of a test frame shows halos at edges and a red / blue fringe that grows toward the corners (Moody clearly, Bright faintly)
- [ ] Every clause has its own shot; shot count is 28 to 33 per minute (Bright) or 22 to 26 (Moody); no shot over 4 s without a travelling camera
- [ ] Frame 0 is a lit, moving picture of the hook; the last frame either matches frame 0 (loop) or is the punchline; nothing after the last word
- [ ] The camera position or FOV differs between the first and last frame of every shot
- [ ] Every person plays a fitting clip; no T-pose on any frame of the 12-frame sheet
- [ ] Three frames 0.1 s apart on each walk: planted foot moves under 3.5 cm; feet neither float over 5 cm nor sink
- [ ] No body part through furniture, other people (keep 0.6 m apart) or its own body; props within 3.5 cm of the palm
- [ ] Moody: subject never a silhouette; at least 23% of the frame near black; no white-out surface outside lamps and screens
- [ ] Bright: high median brightness, saturated primaries, no shadows, no grey haze on the subject
- [ ] Captions: correct font, size (46 / 50 px), colour, outline, height (67.5% / 75%, 82% in 16:9), 2 to 4 / 2 to 5 words, one line inside 90% width
- [ ] One callout or banner at a time, anchored to its object, at least 26 px tall, inside the frame, off faces and hair, out of the caption band, held 1.5 s
- [ ] Every number on screen equals the number in the voice; counts of people and objects match the words
- [ ] No red stamp verdicts, no notice about the voice, no real brands, logos or faces; all names invented
- [ ] Loudness -14 LUFS integrated (+-1), true peak at or below -2 dBTP; no music unless asked; SFX only on picture events
- [ ] The same frame rendered twice is identical (determinism)
- [ ] CC-BY credits (if any asset is not CC0) written into the description file

---

## S07. 3D cartoon shorts (three.js)

Fast, dry explainer shorts told to "you": a big-headed cartoon hero acts out the story in small, densely dressed 3D sets lit by warm practical lamps. Every clause is a literal picture, every spoken number is an object that changes on its word, the painted face swaps on the stressed word, the camera never stops creeping. Matte shading, warm ink outlines, depth of field, bloom, 6-frame dissolves, bold white captions. 35 to 45 s (range 30 to 70), 9:16 first, 16:9 too. Two looks: Cinema (default: strong focus fall-off, warm bloom, vignette, faint grain) and Clean (brighter, flatter, for map and diagram explainers).

**Best route:** three.js, because faces swapped per frame, word-keyed acting and the post chain are all pure functions of t and render headless with the shipped tools.

### Fingerprint

| Property | Value |
|---|---|
| Aspect / master | 9:16 at 1080x1920 (primary), 16:9 at 1920x1080; 3D rendered at full size (outlines must stay crisp); drafts only at `--scale 0.5` |
| Frame rate | 30 fps on ones (the camera moves every frame); F = 1/30 s |
| Units | metres, floor y = 0, characters face +z |
| Ink | #2a1d17 warm brown-black, never pure black |
| Skin | pale #f8e2cc, light #f1d3b3, warm #e8bd93, tan #d29b6c, brown #a66d43, deep #6e4529, white-head palette #f4f3ef |
| Core colours | red #e2432f, orange #f08a2a, yellow #f6c945, green #5fae4a, teal #2f9c95, blue #3f6fd1, navy #1d2b4f, purple #7a4fc4, pink #ee7fa6 |
| Materials, lights | cream #f6ecd9, wood #a46a3c, dark wood #6e4325, steel #c9d0d8, gold #e9b44c, glass #bfe3f2, lamp glow #ffd28a, fire #ff8a2a, neon #ff3fa4 / #33c7ff; sky #7ec4ef, sea #1f8ccf, sand #efd19a, grass #79b64a |
| Colour rule | saturated, never neon on surfaces; 2 to 3 tones per object; one complementary accent per set; the hero in one strong colour that contrasts with the set; always 6-digit hex |
| Line weights | world: head and torso 0.017 m (3.5 % of the 0.49 m head), limbs 0.0045, small parts 0.0055, fine 0.0035, props 0.6 to 1 % of their size. Screen: characters 4 to 14 px at 1080 wide; props 2 to 4 px |
| Fonts | captions Inter ExtraBold 800 (or any similar open-licence heavy sans) |
| Camera | vertical FOV 40 deg default (about 50 mm on the 36 mm side of a portrait full-frame sensor); 34 deg for ECU/CU (59 mm); 60 deg for corridors, low arrivals, aerials (31 mm); 22 deg tele two-shot over a blurred foreground (93 mm). Tilt 6 deg above the subject (18 for extreme wides, 70 for aerials). Roll 0. Never shake |
| Framings (9:16) | head width / frame width, head centre from top: ECU 128 % / 44 %, CU 57 / 40, MCU 40 / 36, MS 27 / 32, MWS 19 / 33, WS 11 / 40, EWS 4 / 46, aerial 1.7 / 50 |
| Light rig | directional key + directional fill + rim from behind + hemisphere; per-mood numbers in Route A step 5 |
| Shadows | soft PCF from the key only, 2048 map over 12 m (28 to 40 m outdoors) |
| Fog | exteriors only, linear #cfe8f6 from 40 to 160 m |
| Post, Cinema | DOF aperture 0.12 (amount 1), bloom 0.32 over threshold 0.82, vignette 0.28, grain 0.006, chroma fringe 0, sharpen 0.12, camera micro-drift 1 |
| Post, Clean | DOF amount 0.45, bloom 0.20 over 0.88, vignette 0.12, grain 0, fringe 0, sharpen 0.10, micro-drift 0.6 |
| Tone curve | linear light, soft shoulder `c / (1 + max(c - 0.8, 0) * 0.85)`, then sRGB; no filmic curve |
| Shot length | one shot per sentence, 2.5 to 5 s (travelling shots up to 10 s), a beat every 1.1 to 1.5 s, 10 to 13 shots in 40 s |
| Transitions | dissolve 6 frames (4 to 8; 11 for a slow change of place) on every sentence; match dissolve 7; zoom-through 9; whip 12 to 16 (same set only); flash 4; dip to black 16 (one time skip); hard cuts only in the five allowed cases |

### Cast

**Body plan.** A sphere head sits directly on a bean torso (no neck: the head's bottom sinks into the shoulder dome), thin stick limbs, mitten hands, tiny rounded shoes. Law: head diameter 1 : torso 1.2 to 1.4 : leg 1.2 to 1.3 : limb thickness 0.05 to 0.07.

| Body | head r | torso h | hip r | waist r | chest r | arm r | leg | arm | height |
|---|---|---|---|---|---|---|---|---|---|
| regular | 0.245 | 0.60 | 0.168 | 0.158 | 0.148 | 0.0115 | 0.60 | 0.50 | 1.63 |
| slim | 0.236 | 0.64 | 0.138 | 0.128 | 0.128 | 0.0105 | 0.68 | 0.54 | 1.74 |
| round | 0.250 | 0.60 | 0.232 | 0.236 | 0.198 | 0.0130 | 0.50 | 0.48 | 1.54 |
| strong | 0.240 | 0.64 | 0.168 | 0.182 | 0.214 | 0.0145 | 0.62 | 0.56 | 1.69 |
| kid | 0.228 | 0.38 | 0.122 | 0.116 | 0.110 | 0.0098 | 0.34 | 0.34 | 1.13 |
| elder | 0.240 | 0.56 | 0.170 | 0.166 | 0.142 | 0.0110 | 0.54 | 0.48 | 1.53, stoop 0.12 |

Leg = floor to torso bottom; arm = shoulder to wrist; leg radius = arm radius x 1.08; height = leg + torso + 1.65 x head r + 0.03.

**Build (regular, metres).**
1. Torso: `LatheGeometry` bean from y 0.60 to 1.20 (56 segments): hip radius at about 20 % of its height, waist at 50 %, chest at 75 %, then a round shoulder dome. Pear when hip > chest, V when chest > hip. Clothes are painted flat on a canvas texture (collar, placket, pockets, tie); the trouser line sits at 30 % of the torso height.
2. Head: `SphereGeometry(0.245, 64, 48)` scaled (1, 0.97, 0.98), centre y = 0.60 + 0.60 + 0.68 x 0.245 + 0.03 = 1.40, top 1.63; its bottom (1.16) sinks 4 cm into the torso.
3. Shoulders at 84 % of the torso radius sideways, 75 to 80 % up the torso. Arms and legs: two-bone tubes (arm 0.25 + 0.25, leg 0.30 + 0.30), solved with simple 2-bone IK toward hand and foot targets; push any limb point inside the torso back to its surface.
4. Hands: palm radius rp = 0.025 x (head r / 0.245), a unit sphere scaled per grip: mitt (1, 1.18, 0.78) x rp, fist (0.96, 0.94, 0.9), open (1.16, 1.3, 0.58), point = fist + one finger capsule (r 0.34 rp, length 1.05 rp). Thumb capsule r 0.36 rp, length 0.5 rp. A held prop's grip point: 0.9 rp down the fingers, 0.55 rp in front of the palm.
5. Shoes: ellipsoid half-sizes 0.030 wide, 0.027 high, 0.056 long, centred 0.32 x length forward of the ankle, on a 0.012 m sole in the shoe colour darkened 40 %. Ankle height 0.045.
6. Hair: a shell at 1.03 R cut at a hairline (forehead 0.29 pi from the top, ears 0.5 pi, nape 0.58 pi), plus spheres for buns (0.3 R) or puffs (0.36 R). Hats are lathes at 1.0 to 1.1 R.
7. Materials: `MeshStandardMaterial`, skin roughness 0.78, clothes 0.82, hands 0.7, metalness 0.

**Identity and count.** Same body recipe for everyone; a character is told apart by top type and colour, a hair cap or hat and ONE accessory (round glasses, moustache, beard, scarf, backpack). 2 to 4 characters per short: the hero ("you", one strong colour, identical in every shot), 1 to 2 supporting roles named by job, optional extras with one calm face. Objects can be characters (a coin, a pill, a gate) with the same faces and stick limbs.

**The face system.** A face is a 512x512 transparent canvas texture holding only the features in ink #2a1d17, projected flat onto the front of the head along +z (1 texture px = head diameter / 512), so it turns with the head and wraps in three-quarter view; never a billboard. Layout (origin top left, head centre 256, 256): eye centres x 184 and 328, y 254; eye white ellipse rx 41, ry 45, fill #ffffff, 11 px ink ring; pupil r 28 with a white catch-light r 7 up-left; brows 70 px long, 10 px thick, round caps, at y 196; mouth centred at x 256, y 352. Pupils look: offset = look (-1 to 1) x (eye radius - pupil radius), 2 frames to get there, leading the head by 2 frames. Lids: a skin-coloured fill from the top of the white with an ink edge: 0 open, 0.45 sleepy, 0.5 half, 1 shut (the white vanishes, one closed curve with ends up is drawn just below the middle).

| Expression | Eyes (white rx x ry, centre y, pupil r) | Brows | Mouth |
|---|---|---|---|
| neutral | 41x45 at 254, pupil 28 | flat at 196 | soft line 60 px, 4 px upward curve |
| happy | 41x45, 28 | raised 6 px | open D 110 wide, 50 deep, fill #5a1e1e, tongue #e2727a |
| laugh | no whites: upturned arcs 46 px, 13 px line | raised 12 | open D 130x70, top teeth band 14 px white |
| smug | half-lid 41x21 at 278, flat lid line, 26 | one up 14 px | smirk 70 px rising to one side |
| bored (deadpan) | half-lid 43x29 at 300, 27 | flat, low at 214 | flat line 50 px |
| skeptical | one squinted 41x25, one 40x47, 26 | open eye's brow up 18 | flat line pushed to one side |
| shocked (rings) | 44x63 at 266, pupil 8 | high at 150, arched | O 40x55 |
| surprised | 44x63, pupil 20 | high at 160 | o 26x30 |
| angry | 41x34, 26 | 25 deg down to the nose, 12 px thick | trapezoid 100x40, tooth grid 5 x 2 |
| sad | 42x34 at 268, pupil 35 | 20 deg up to the nose | arc down 70 px |
| scared | 41x45, pupil 16 | inner ends up 15 deg | wobbly line 80 px, 3 waves |
| pain / effort | no whites: chevrons > < 40 px tall, 17 px line | up to the nose | gritted zigzag or tooth grid 100 px |
| asleep / dead | closed arcs / X eyes 50 px | relaxed / none | small o 18 px / wavy line |

Extras are separate small textures over the face: sweat drop #bfe3f2 30x42 px at the temple, blush ovals #ee7fa6 at 45 % alpha 60x26 under the eyes, 3 stress dashes that slide down 20 px when they end, tears, gloom lines at 50 % alpha.

**Face rules.** Swaps are instant: between different emotions show half-lid then shut (1 frame each), then the new face; shock faces (shocked, surprised, scared, terrified) skip that and pop at 85 % size for 1 frame. Each big swap tips the head about 6 deg of roll, alternating sides. Never lip-sync the narrator; only an on-screen character saying one short quoted line moves its mouth. A face carrying an expression is at least 8 % of the frame width (subtle ones 15 %). Faces without whites (laugh, pain, asleep, dead) cannot blink or look.

**Never:** breathing or idle sway; squash and stretch on heads or bodies (except a 2 to 3 frame +24 % torso stretch in a startle); morphing faces; real people; a copy of a known show's character; a deep-skin face carrying a beat in a dim room (light it well).

### Stages

- **Density:** 12+ distinct story props per interior; exteriors get a dressed midground and a far layer (skyline, tree line, sea). No bare floor or wall over a third of the frame. A sparse room only when one swinging bulb does all the work (strong vignette, bold patterned floor).
- **Three depth layers** from MS outward: a blurred foreground piece within about 1 m of the lens, the character plane, a soft background.
- **Practicals:** 2+ glowing sources per set (lamps, screens, windows, signs) with emissive materials so they bloom; about 6 real lights per shot, the rest glow only.
- **One ticking element** per set (a fan, a creeping counter, a lamp swinging 3 to 5 deg on a 2.7 s period, a scrolling screen, drifting dust or clouds) and **one joke sign** per short (original, deadpan, 4 words or fewer, where the camera lingers).
- **Room shell:** typical 7 m wide, 6 deep, 3 high; floor, side walls and ceiling run 6 m past the front so a pulled-back 9:16 camera never sees the void; skirting, patterned surfaces (wood grain, bordered carpet, terrazzo, tiles), never a grey default floor.
- **Sizes:** chair seat 0.45, sofa seat 0.49, table top 0.75, worktop 0.92, door 0.9 x 2.1, pictures at 1.55, wall clock at 2.0, mug 0.1, phone 0.17, tree about 5.
- **Shapes:** rounded and chunky (bevelled boxes, capsules, lathes), slightly exaggerated, nothing razor-thin; give objects their telltale features (a bag gets a tied top and crinkles, tape a roll and a torn edge).
- **Placement:** props rest on something; wall items 1 cm off the wall; rugs and posters lifted 1 cm (no flicker); dress the side THIS camera sees.
- **Facts are props:** counters, calendars, gauges, stacks of real objects, documents with a marker highlight. A screen-style view (map with a YOU marker, x-ray, thermal) is its own 1.5 to 3 s insert, followed by a reaction shot. At most one 2D label with a leader line per short.

### Motion law

**Pose to pose.** A move takes 2 to 6 frames on outCubic with no overshoot, the body follows 3 frames later, then the body is dead still. Life in holds comes only from the camera, the face, blinks, lights and particles.

| Event | Lands at |
|---|---|
| Gesture | end pose reached 4 frames before the stressed word (3 to 5) |
| Face swap | fully on 2 frames before the stressed word (0 to 6 before, never more than 3 after) |
| Startle (jolt, hop) | the impact + 4 to 6 frames, never a word |
| Reaction to a touch / a finished reveal | 2 to 4 / 6 to 10 frames after |
| A number's object | ON its word (a counter lands exactly on the spoken value) |
| A concrete noun's picture | within 0 to 10 frames of the word |
| Camera move / reaction push | within 3 frames of its word / 5 to 7 frames after the swap |

- One thing at a time: a gesture lands and holds 15+ frames before the next; the second arm starts about 10 frames after the first; back to rest over 8 frames. Gestures take 4 to 6 frames; arms out ("this big") 11.
- A new face on the subject about every 1.2 s; an emotional beat is a chain of 2 to 3 faces. A dry line gets a deadpan held 20 to 40 frames with a nod as the button (up 4 % of the head in 1 frame, down 6 % over 4, settle over 4).
- **Blinks:** most come free from swaps. A CU/MCU/MS subject whose face holds over 2 s gets seeded blinks every 1.5 to 4 s, 3 frames (lid 0.5, 1, 0.5); none in the 10 frames before a swap, none on shock, terror, asleep or dead faces, extras, or faces under 8 % of the width. Nervous: every 8 to 10 frames. Double blink (4 to 6 frames apart) buttons a deadpan ending.
- **Look:** pupils on what the character touches, wants or fears; head turns 5 frames, at most about 63 deg sideways and 20 up or down, beyond that turn the body (180 deg in 4 frames). In close shots move pupils, not the head, away from the lens.
- **Walks:** feet plant, start accelerates over 9 frames, stop eases over 7, body low just after each contact. Walk 5.5 frames a step at 1.42 m/s (stride 0.26); stroll 8.5 frames, 0.81 m/s; run 4 frames, 3.45 m/s; sneak 10 frames, 0.54 m/s. Start 0.3 s before the shot for a mid-stride first frame. Never glide.
- **Sit:** dip 3, rise 5, descend 11, contact, hold 2, rebound 3, settle 5 frames. Stand: lean 4, hold 3, rise 8. **Jolt:** up in 2 frames, eyes pop 1 frame later, down over 11. **Hop:** 4-frame squat, arc 0.32 m over 0.36 s, 3-frame landing squash. **Fall:** plank topple 90 deg quadIn over 24 frames, one bounce, stays down. Falling props: y = y0 - 4.9 t^2, spinning, ending on the impact frame.
- **Hands:** reach arrives in 4 frames; a press is 3 in, 1 cm push for 1 frame, 7 back; held props are parented to the grip point.

**Camera, every shot:** arrive moving (decelerating out of the dissolve over 0.7 to 1.2 s); live (creep 6 % of the distance per second after a 0.4 s ease-in, capped at 35 %, plus a wander of 0.4 % of the distance at 0.35 Hz); leave accelerating (cubic ease-in over the last 0.6 to 1.0 s, peak speed on the dissolve's middle frame).

| Beat | Move |
|---|---|
| a reaction | push +6 to 13 % over 19 frames, sine |
| a punchline | gag punch-in +15 % (MCU to CU) over 12 frames, ENDING on the swap frame |
| a big move lands / an impact | bump +2.4 % over 9 frames / flinch, pull back 12 % over 9 |
| "the whole street" | reveal pull-out CU to WS over 1.0 to 1.6 s, starting 0.55 s before the place word |
| next subject, same set | whip 12 to 16 frames, or a re-aim of 18 frames cubic-out |
| going inside a thing | fly-through: the door opens AHEAD of the lens, inCubic, then a zoom transition |
| full stop | at most 2 per short, each under 1 s |

A creep on a close-up pushes the head down toward the caption band: check every shot's last frame.

**Shot planner.** New sentence = new shot, its transition starting 0 to 3 frames before the first word; a clause inside it = a beat (a move, a swap, a prop pop, a light change). 2 to 4 beats per shot. Frame 1 is mid-action; the hook pays off by 2 to 3 s. Framings: CU for reactions and gags, MCU the default delivery, MS for hands and two-shots, MWS/WS for walks and sets, EWS/aerial for "where", top-down for tables, POV (the hero's hands at the bottom) for "you see". One analogy built as a real place per short; the last shot loops into the first or bookends it.

**The five allowed hard cuts:** match on action; the same prop filling both shots; the end of a rush from outside to inside (or out of a zoom-through hole); under a 3 to 4 frame white flash; one quick jump in the same set (once).

**Light is a beat:** an alarm turns the world red over 3 to 6 frames on its word; going deeper cools the key over 1 s; a day passing slides sunset to night over 0.6 s.

**Banned:** static shots beyond the 2 stops, shake, idle breathing, lip-sync to the narrator, 2D panels over a character shot, rubber stamps and red verdict plaques, any notice that the voice is synthetic, smiles in a death or disaster beat (effort, fear, grief; the comedy stays in the objects).

### Words on screen

- Inter ExtraBold 800 (or similar), white #ffffff, 72 px at 1080x1920, 86 px at 1920x1080.
- Black #000000 outer stroke 0.2 x size (14 px), round joins; a thin white stroke 0.055 x size on top; shadow rgba(0,0,0,0.45), blur 0.18 x size, offset down 0.06 x size.
- Centred; middle at 70.5 % of the height (9:16) or 80 % (16:9). The band 66 to 76 % of the height, 20 to 80 % of the width, never holds a face, eyes or key prop.
- 1 to 2 words, max 15 characters; a short function word ("a", "the", "to") glues to the next; break at sentence ends and commas.
- On 3 frames before the first word, swapped instantly (no animation), held to the next caption if the gap is under 0.7 s, else cleared 0.35 s after the last word. No highlight colour: emphasis comes from the face and the picture. Drawn over transitions too.
- In-world signs: 4 words or fewer, dark text on a light board, labels fade in over 3 to 6 frames.

### Sound

- Narrator: warm, dry, a little mischievous, about 215 words a minute (205 to 240), 125 to 160 words for 35 to 45 s; pauses 0.2 s at sentence ends, 0.18 s at commas, never over 0.3 s; one 0.5 s beat per short, filled with an effect. The hero never speaks.
- SFX only on visible events: 3 to 5 in the first 5 to 8 s, then one every 3 to 5 s (12 to 20 a minute). Under the voice: impacts about 10 LU, pops and whooshes 15, foley 16, landing dings 20, UI ticks 22.
- Built-in cue names map well: `pop` (a prop appears), `thud` (landings), `whoosh` (real camera rushes, throws, whips, zooms), `click` (buttons), `tick` (under a rolling counter), `ding` (a counter lands), `blip` (screens), `riser` (rare build into a reveal). Splashes, coins, doors, glass: CC0 files in `assets/`.
- No music by default; if asked, a bed about 18 LU under the voice, constant. Final mix about -14 LUFS.

### Route 0: the shipped engine

This style ships with its own engine: `toon` (runtime in `engines/toon/` of the engines folder, its own skill folder in `engine-skills/toon-shorts/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in this file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new toon my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `toon` (runs on the host page: `engine.mjs frame / sheet / check / render` all work once the tool waits for
the page to finish loading, see Limits). Sample: `samples/toon` (a dressed kitchen, two characters, face swaps on words).

**project.json settings that matter**
- `format`: `vertical` (default, 1080 x 1920) or `landscape` (1920 x 1080). Any value other than `landscape` is vertical.
- `look`: `cinema` (default: soft key + rim light, depth of field on every shot, warm bloom, vignette, light grain) or
  `clean` (brighter and flatter: less depth of field, no grain, for map and diagram heavy videos).
- Optional, normally left to the look: `post` (bloom, threshold, dof, vignette, grain, ca, sharpen), `captions` (on, size,
  y, words), `camera.drift`, `transitions.duration`, `quality` (0.5 to 1, internal render scale), `brand.color`.
- `characters`: `main` (a cast id or an own character id: who `S.char('main')` is), `custom` (own looks:
  `{ "c_ab12": { name, role, body, skin, hair, top, bottom, shoes, hat, acc } }`), `palette: "white"` (white heads).
- The engine draws captions from `audio/timeline.json` by itself; keep faces out of the band at 66 to 76 % height.

**Read first (paths in the pack)**
1. `engine-skills/toon-shorts/references/engine_api.md` (shot, S.place / S.room / S.prop, S.char + the Actor timeline,
   S.camera framings, S.fx, S.info; section 12 has worked examples to copy)
2. `engine-skills/toon-shorts/references/catalog.md` (cast, poses, gestures, expressions, places) and `references/props.md`
3. `engine-skills/toon-shorts/references/sop.md`, `references/motion.md`, `references/style.md`, then `PITFALLS.md`

**Scene shape:** `shot({ say: 'first words', build(S) {...; return st} })`; `S.at('word')` for every time. Shots are
placed from their `say` words, so the timeline must contain them, in order.

**App-only steps in the skill docs, and what to use instead**
- `check_preview`, `render_frames`, motion frames: `engine.mjs frame <dir> --t <s> --scale 0.5` and `sheet --n 6`;
  several `frame` calls 1/30 s apart for a motion strip. `list_shots`: `engine.mjs info <dir>` (the `shots` list).
- `check_layout`: `node TOOLS/engine.mjs check <dir> --layout` runs the engine's own layout pass and prints its findings
  (cut-off text, overlaps, hidden faces and so on). Still look at a still of every shot.
- Sound events: `node TOOLS/engine.mjs events <dir>` writes what the scenes scheduled to `out/events.json` and a draft
  `cues.engine.json` already mapped to the built-in sounds of `mix.mjs`; review it, then use it as `cues.json`.
- The face pictures ship as images inside the engine (`lib/faces/`): no image generation step is needed.
- "New project" character maker: write `settings.characters.custom` by hand (colours always 6-digit hex).
- Sound (`S.sfx` + `scripts/sound_design.py`, which needs the app's event pass, numpy, scipy and a sound library): the
  host page's `window.suite.events()` returns every scheduled sfx (`{ t, type, gain, pan }`); turn them into a
  `cues.json` for `mix.mjs` (map swish to whoosh, door and impact to thud, sparkle to ding). No music unless asked.
- Crew parts, Ultraedit, `Project settings > Music`: not needed; music is `mix.mjs --music`.

**Limits hit**
- `S.char` look overrides replace whole parts; a second character placed in front of the camera subject hides it: a
  two-shot reads best with `S.camera('creep', { on: [x, 1.2, z], frame: 3.4 })` on a point between them.
- `--verbose` lists `fonts/orbitron.woff2` and `fonts/share-tech-mono.woff2` as missing: the host only probes them. Harmless.

### Route A: three.js

1. **Project.** `node TOOLS/new.mjs my-video --size 1080x1920 --fps 30 --dur 40` (16:9: `--size 1920x1080`). Voice in `audio/voice.wav`, then `node TOOLS/captions.mjs my-video --audio audio/voice.wav --script script.txt --max-words 2` (K3, K4). Write the storyboard table first: one row per clause with time, words, literal picture, set, framing, camera move, faces, the event on the stressed word, transition, sfx.
2. **Renderer.** In `shots.js`: `WebGLRenderer({ canvas: document.getElementById('film'), antialias: false, preserveDrawingBuffer: true })`, `setPixelRatio(1)`, `setSize(FILM.width, FILM.height, false)`, `shadowMap.type = THREE.PCFSoftShadowMap`, `toneMapping = THREE.NoToneMapping`. Render into a `WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 })` with a `DepthTexture`, then the post chain to the canvas. `FILM.ready` awaits `document.fonts.load('800 72px Inter')`, `words.json`, `captions.json` and all face textures.
3. **Materials and ink.** `MeshStandardMaterial` roughness 0.82 (plastic 0.3 to 0.5, metal metalness 0.4 to 0.7), smooth shading (never `flatShading`), shared per colour. Emissive only on real light sources, emissiveIntensity 1 to 2 so they pass the bloom threshold. Patterns from small seeded `CanvasTexture`s, never photos. Outlines: an inverted hull child per solid mesh, `MeshBasicMaterial({ color: '#2a1d17', side: THREE.BackSide })`, vertices pushed out along normals by the world width (`transformed += normal * width;` in `onBeforeCompile`). Skip glass, particles and parts under 2 cm; use rounded boxes or merged vertices so hulls do not split at corners.
4. **Cast.** One build function per spec (Cast numbers), posed every frame from keyed poses: a sorted list of { t, pose, dur } blended with outCubic, constant between keys. Draw every expression once (open, half-lid and shut variants) into its own canvas at load; the face layer is a second sphere at 1.004 R with planar UVs (snippet 1) whose `map` the timeline sets each frame.
5. **Lights per mood** (key directional from dir, fill from the opposite front side, rim from behind and above, `HemisphereLight(sky, ground, int)`; only the key casts shadows):

| Rig | key hex / int / dir | fill hex / int | rim hex / int | hemi sky / ground / int |
|---|---|---|---|---|
| neutral | #fff1dc / 2.4 / [3, 6, 4] | #bcd2ff / 0.55 | #ffffff / 1.1 | #dfe9ff / #8a7a6a / 0.55 |
| interior | #ffd9a8 / 2.2 / [2.5, 5, 3] | #9fb4e8 / 0.5 | #ffe6c0 / 1.2 | #d9d2c4 / #5a4636 / 0.5 |
| day | #fff4e0 / 2.9 / [6, 9, 5] | #a9cfff / 0.6 | #ffffff / 0.9 | #bfe3ff / #c9b48a / 0.75 |
| sunset | #ffb46b / 2.6 / [-6, 3, 4] | #7f8fe0 / 0.55 | #ffd0a0 / 1.4 | #ffcf9e / #5a3c4a / 0.45 |
| night | #a8c4ff / 1.1 / [-3, 6, 4] | #3c4f9a / 0.45 | #9fd8ff / 1.3 | #28356b / #141020 / 0.35 |
| one bulb | 0, plus a warm #ffc985 spot from the bulb with a visible cone | #3a4670 / 0.18 | #ffd7a0 / 0.6 | #3a3530 / #141010 / 0.16 |
| neon | #c9b6ff / 0.6 / [2, 6, 4] | #3a2a7a / 0.4 | #ff5fc0 / 1.6 | #3b2a6a / #0c0818 / 0.3 |
| alarm | #ff5a4a / 2.2 / [2, 6, 3] | #6a1a2a / 0.5 | #ff8a7a / 1.2 | #5a1a22 / #200808 / 0.4 |

   The hero is lit by the scene, never by a private spotlight. Sky domes are gradient spheres: day #4a9be0 to #cfeaff, dusk #2c3a78 to #ff9e6b, night #060a1c to #1d2b58 with 600 stars. Shadow box half-width 6 m indoors, 14 to 20 m outdoors.
6. **Sets.** Room shell, then dress what this camera sees: 12+ rounded props, 2+ emissive practicals, about 6 real `PointLight`s at most, one ticking element as a pure function of t, a blurred foreground piece, a joke sign on a `CanvasTexture`. One set function shared by the shots that use it.
7. **Camera.** `PerspectiveCamera`, near 0.05, far 400. From the framing table: frame width at the subject = head diameter / head-width %, frame height = width x 16/9, distance = (height / 2) / tan(FOV / 2); shift the look-at so the head centre sits at the table's % from the top. Add creep, pushes, exit push and drift as functions of t.
8. **Transitions.** Render outgoing and incoming shots into two targets and mix in the final pass (dissolve 6 frames ending on the sentence's first word, both cameras moving); whip = both images slide one frame width with a horizontal smear over 12 frames; flash = white overlay 4 frames.
9. **Post chain, in order:**
   1. DOF: circle of confusion c = clamp(aperture x |z - focus| / z, 0, 1), aperture 0.12 (Clean x 0.45), focus = distance to the subject's eyes; gather at half size with about 40 golden-angle taps; blur radius = 64 x c px at 1920 tall. That gives about 15 px on a far background in a CU (1 to 1.5 % of the width) and heavy blur within 1 m of the lens. Wides: aperture 0.04 to 0.06. Rack focus 2 to 5 frames (10 for a slow pull).
   2. Bloom: bright pass `c * smoothstep(th, th + 0.3, max(r, g, b))`, th 0.82 (Clean 0.88); Gaussian blurs at 1/2 and 1/4 size; add (half x 0.65 + quarter x 0.55) x bloom (0.32 / 0.20).
   3. Sharpen: `c + 1.5 x 0.12 x (c - mean of 4 neighbours)`.
   4. Soft shoulder, then grade (saturation, tint, lift; alarm wash tint [1 + 0.35k, 1 - 0.25k, 1 - 0.25k], k ramping over 4 frames).
   5. Vignette: darken by vignette x smoothstep(0.1, 0.78, 1.7 r^2), r = aspect-corrected distance from the centre.
   6. sRGB, then grain: per-pixel hash noise centred on 0 x 0.006, seeded by frame number.
   Shortcut: `EffectComposer` with `BokehPass`, `UnrealBloomPass` (strength 0.35, radius 0.4, threshold 0.82 as untested starting values) and one `ShaderPass` for steps 3 to 6.
10. **Captions.** A 2D canvas exactly FILM.width x FILM.height over `#film`, cleared each frame, drawing the caption active at t from `captions.json` (snippet 3); split entries longer than 2 words.
11. **Check and render.** `node TOOLS/preview.mjs my-video --t 2.0`, then `--sheet 12` (K7). Stills per shot at start + 0.25 s, each stressed word + 2 frames, end - 0.1 s; six frames 1/30 s apart around every gesture, walk, swap and transition. Then `cues.json`, `node TOOLS/mix.mjs my-video --voice audio/voice.wav --cues cues.json`, `node TOOLS/render.mjs my-video --audio out/mix.m4a` (K5, K6).

Snippet 1: a painted face and its planar projection (illustrative).

```js
function drawFace(spec, lid = 0) {                    // 512x512, numbers from the face table
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d'); g.lineCap = g.lineJoin = 'round'; g.lineWidth = 11; g.strokeStyle = '#2a1d17';
  for (const [i, x] of [[0, 184], [1, 328]]) {
    const e = spec.eyes[i] || spec.eyes[0], y = e.y ?? 254;
    if (lid >= 1) { g.beginPath(); g.ellipse(x, y + 6, e.rx * .9, 10, 0, .15, Math.PI - .15); g.stroke(); continue; }
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, y, e.rx, e.ry, 0, 0, 7); g.fill();
    g.fillStyle = '#2a1d17'; g.beginPath(); g.arc(x, y, e.p, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x - e.p * .36, y - e.p * .36, e.p * .26, 0, 7); g.fill();
    if (lid > 0) { g.fillStyle = spec.skin; g.fillRect(x - e.rx - 6, y - e.ry - 6, 2 * e.rx + 12, (2 * e.ry + 6) * lid); }
    g.beginPath(); g.ellipse(x, y, e.rx, e.ry, 0, 0, 7); g.stroke();
  }
  spec.brows?.(g); spec.mouth?.(g);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function faceShell(R) {                               // front half only, UV = planar projection along +z
  const geo = new THREE.SphereGeometry(R * 1.004, 64, 48, 0, Math.PI);   // phi 0..pi = the +z half
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + p.getX(i) / (2 * R), .5 + p.getY(i) / (2 * R));
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ transparent: true, roughness: .78, depthWrite: false }));
}
```

In three.js the sphere's phi range 0 to pi is the +z half; check it on a test frame anyway. A swap at time T shows the half-lid texture at T - 2F, shut at T - F, the new face at T. Moving pupils: draw them as small ink discs parented to the head instead of baking them.

Snippet 2: the caption layer (illustrative). Acting keys follow the same pattern: compute each word time once from `words.json`, then key the gesture end at word - 4F and the face at word - 2F; between keys the pose is constant.

```js
function drawCaption(ctx, t, W, H) {
  ctx.clearRect(0, 0, W, H);
  const c = CAPS.find(c => t >= c.start - 3 / 30 && t < c.until); if (!c) return;
  const v = H > W, size = v ? 72 : 86, y = H * (v ? .705 : .80);
  ctx.font = `800 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = size * .18; ctx.shadowOffsetY = size * .06;
  ctx.strokeStyle = '#000000'; ctx.lineWidth = size * .2; ctx.strokeText(c.text, W / 2, y);
  ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = size * .055;
  ctx.strokeText(c.text, W / 2, y); ctx.fillStyle = '#ffffff'; ctx.fillText(c.text, W / 2, y);
}
```

### Route B: Blender MCP

S08 ("3D cartoon shorts (Blender)") is the full Blender recipe for this look; keep this chapter's Cast, Stages, Motion law, Words on screen and Sound unchanged (same metres, same face table, same frame timings at 30 fps). What differs from the three.js build:
1. EEVEE, 30 fps, view transform "Standard" (not AgX or Filmic: the palette must land on its hex values).
2. Outlines: Solidify modifier with flipped normals, thickness 0.017 m on head and torso (0.0045 limbs), an ink #2a1d17 material with backface culling; or Line Art at 2 to 4 px for props.
3. Faces: the same 512x512 drawings saved as PNGs, planar-mapped along the head's local +z, swapped by keyframing the image with constant interpolation.
4. DOF: camera DOF focused on an empty at the eyes, f-stop about 2.0 to 2.8 for CU/MCU, 8 to 11 for wides (Clean: double it).
5. Bloom: EEVEE Legacy Bloom (threshold 0.82) or, in newer versions, the compositor Glare node (Bloom or Fog Glow, threshold 0.82); check the name in your version. Vignette via Ellipse Mask + Blur + multiply in the compositor.
6. Keys: Bezier ease-out for the 2 to 6 frame moves, Constant for every hold.
7. Captions burnt afterwards with the overlay page (K4), then `node TOOLS/mix.mjs` with `--mux`.

### Which route when

three.js is better for this style: faces, word-keyed acting, the creep and the post chain are code that runs as a pure function of t, so a fix is one edit and one preview frame, and nothing beyond the tools must be installed. Pick Blender (S08) when the user already runs Blender with MCP, wants richer shadows and ambient occlusion, or owns assets to reuse.

### Shot cards

#### P28 Whole cartoon explainer short
- Makes: a complete 40 s vertical 3D cartoon explainer with a big-headed hero, dense sets, captions and sound effects
- Route: three.js
- Settings: 1080x1920, 30 fps, 40 s, full-size render, Cinema look (DOF aperture 0.12, bloom 0.32, vignette 0.28, grain 0.006)

~~~text
Make a 40 second vertical 3D cartoon explainer short about [TOPIC: why bread goes stale faster in the fridge], told to "you".
Look: 1080x1920, 30 fps. Big-headed cartoon characters built from primitives: head sphere radius 0.245 m sitting on a bean torso 0.6 m tall, no neck, stick limbs 0.023 m thick, mitten hands, tiny rounded shoes, 1.63 m tall. Faces are ink drawings (#2a1d17) painted on the head that swap instantly, never morph, never lip-sync. Warm ink outlines 4 to 14 px, saturated colours, the hero in a teal #2f9c95 hoodie against warm sets. Cinema look: background melting into bokeh in close-ups, bloom 0.32 on lamps, vignette 0.28, faint grain.
Scene / Shots: write a 140 to 155 word script at about 215 words a minute: a hook in the first sentence, one analogy built as a real place, 3 to 5 numbers each in its own clause, an ending that loops into the first shot. One sentence = one shot (10 to 13 shots), a beat every 1.1 to 1.5 s. Every interior: 12+ story props, three depth layers, 2 glowing practicals, one always-moving thing; one original deadpan joke sign of 4 words or fewer.
Motion: gestures land 4 frames before the stressed word, faces fully on 2 frames before it, holds dead still with no breathing. The camera never stops: creep 6 % a second, 10 % reaction pushes, accelerating into every 6-frame dissolve. Every spoken number changes an object on its word.
Words on screen: 1 to 2 white words, heavy sans 72 px, black stroke 14 px, centred at 70.5 % of the height; no face between 66 and 76 %.
Sound: 12 to 20 effects a minute on visible events (3 to 5 in the first 6 s), no music, mix about -14 LUFS.
Checks: show me the storyboard table and one test frame at 2.0 s before rendering, then a 12-frame contact sheet.
~~~

#### P29 Counter-top two-character dialogue
- Makes: a 7 s two-shot where a shop owner answers the hero across a counter with one quoted line
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 7 s, full-size render, Cinema look, 22 deg tele FOV over a blurred foreground

~~~text
Make a 7 second vertical 3D cartoon dialogue shot: the hero shows a broken umbrella to a repair-shop owner, who answers with one short quoted line.
Look: 1080x1920, 30 fps. Two big-headed cartoon characters (head radius 0.245 m, bean torso, no neck, stick limbs, mitten hands). Hero: teal #2f9c95 tee, navy #2b3a52 trousers. Owner: round body (hips 0.232 m, short 0.5 m legs), mustard #f6c945 apron over a cream #f6ecd9 shirt, round glasses. Faces are ink drawings on the heads (white eye ovals 41x45 px with 28 px pupils on a 512 px face). Interior light: warm key #ffd9a8 from the window, cool fill #9fb4e8, warm rim #ffe6c0. Cinema look: depth of field, bloom on the desk lamp, vignette 0.28.
Scene / Shots: an original shop, "Drip and Mend": a 0.92 m counter with the open umbrella on it, a tool wall, a glowing desk lamp, jars of springs, 12+ props. The two stand within 1.2 m, staggered in depth (owner nearer the lens), both three-quarters to the camera. 22 deg FOV from behind a blurred stack of umbrella handles; both pairs of eyes at 30 to 40 % of the height.
Motion: the hero points at the umbrella, the gesture landing 4 frames before "this"; at 2.4 s the owner swaps to skeptical; at 3.2 s he says "Wind wins, every time." (only his mouth moves, 3 mouth shapes); at 5.0 s the hero swaps to a deadpan held 30 frames, then a nod. Rack focus to the owner over 5 frames on his line; slow creep.
Words on screen: 1 to 2 white words, 72 px heavy sans, black stroke, centred at 70.5 %; both faces above 66 %.
Sound: a click as the umbrella opens, a small ding on the bell.
Checks: show me a test frame at 3.3 s and 6 consecutive frames around the point before rendering.
~~~

#### P30 Reaction close-up gag
- Makes: a 4 s close-up where the hero's deadpan snaps to ring eyes on the punchline with a gag punch-in
- Route: three.js
- Settings: 1080x1920, 30 fps, 4 s, full-size render, Cinema look, 34 deg FOV, DOF aperture 0.12

~~~text
Make a 4 second vertical 3D cartoon reaction close-up: the hero reads a parking ticket and the amount makes the face snap.
Look: 1080x1920, 30 fps. Big-headed hero (head sphere radius 0.245 m, no neck, light skin #f1d3b3, brown hair cap #5b3a24, orange #f08a2a raincoat). The face is an ink drawing on the head that swaps instantly: first a bored deadpan (half-lid eyes 43x29 px, flat low brows, flat 50 px mouth, on a 512 px face), then shocked rings (eye whites 44x63, pupils shrunk to 8 px, brows high, O mouth). Night street: moonlight key #a8c4ff, blue fill #3c4f9a, cyan rim #9fd8ff, a magenta shop sign glowing behind, wet ground reflecting it. Cinema look: background bokeh about 15 px, bloom 0.32 on the sign, vignette 0.28.
Scene / Shots: MCU (head 40 % of the frame width, head centre 36 % from the top), the ticket held up in both mitten hands at the bottom of the frame, its big printed amount original: "TOWN OF BRELL 380".
Motion: 0 to 1.6 s the deadpan holds dead still, one blink at 0.9 s (3 frames). From 1.6 s a gag punch-in MCU to CU (+15 %, 12 frames, ease in-out) that ENDS exactly on the swap at 2.0 s; the shocked face pops in at 85 % size for 1 frame, the head tips 6 deg; a sweat drop appears 10 frames later and holds 35. A 10 % reaction push starts 5 frames after the swap; the creep runs to the end. Eyes stay above 66 % of the height on the last frame.
Words on screen: 1 to 2 white words, 72 px, black stroke 14 px, centred at 70.5 %.
Sound: a pop on the swap frame, quiet rain underneath.
Checks: show me frames at 1.9, 2.0 and 2.1 s and the last frame before rendering.
~~~

#### P31 Number lands on word
- Makes: a 6 s shot where a wall counter rolls and lands exactly on a spoken number while the hero reacts
- Route: three.js
- Settings: 1920x1080, 30 fps, 6 s, full-size render, Clean look (DOF amount 0.45, bloom 0.20, vignette 0.12, no grain)

~~~text
Make a 6 second landscape 3D cartoon shot where a number becomes an object, on the line "a dripping tap wastes fifteen litres a day".
Look: 1920x1080, 30 fps, Clean look: bright and flat, light depth of field, bloom 0.20 only on screens and lamps, vignette 0.12, no grain. Big-headed hero (head radius 0.245 m on a bean torso, stick limbs, mitten hands) in a green #5fae4a cardigan. Morning kitchen: key #ffd9a8 from a window on the left, fill #9fb4e8, rim #ffe6c0, soft shadows, wood #a46a3c cabinets, cream #f6ecd9 tiles, ink outlines #2a1d17.
Scene / Shots: MS of the hero by the sink with a dripping tap; on the tiled wall a chunky original LED meter labelled "DRIP-O-METER" with red seven-segment digits. 12+ props (kettle, dish rack, mugs, spice jars, calendar, radio, fridge with notes). A blurred plant in the near foreground. Joke note on the fridge: "PLEASE STOP. LOVE, SINK".
Motion: the counter rolls from 0, starting 0.7 s before "fifteen", in accelerating per-frame steps with two 1-frame holds, and lands on 15 exactly at the start of "fifteen", flashing 8 frames. The hero's pupils go to it first, the head 2 frames later; surprised rings 2 frames before "fifteen", then annoyed with crossed arms on "day" (gesture landing 4 frames early). A 10 % push toward the meter starts within 3 frames of "fifteen", then a creep, then an accelerating exit into a dissolve.
Words on screen: 1 to 2 white words, 86 px heavy sans, black stroke, centred at 80 % of the height.
Sound: a tick under the roll, a ding on the landing, one soft drip per second.
Checks: show me the frame on "fifteen" and the one 2 frames before it, before rendering.
~~~

#### P32 Dive into the machine
- Makes: a 9 s travelling shot that pushes into a vending machine, flies through its opening panel and settles on the part that decides
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 9 s, full-size render, Cinema look, 40 deg then 60 deg FOV, 9-frame zoom transition

~~~text
Make a 9 second vertical 3D cartoon travelling shot for the line "Your coin drops in, rolls past a little gate, and the gate decides."
Look: 1080x1920, 30 fps. Big-headed hero (head radius 0.245 m, bean torso, stick limbs, mitten hands) in a purple #7a4fc4 jacket. An original chunky vending machine "SNAKKO", 1.85 m, glowing front, rounded edges, ink outlines #2a1d17. Night hallway: cool fill #3c4f9a, the machine as the warm key. Cinema look: depth of field, bloom 0.32 on the glow, vignette 0.28, faint grain.
Scene / Shots: 0 to 2.5 s, MS of the hero glaring at the machine (angry face: brows 25 deg down, tooth-grid mouth), coin in the right hand; it goes in on "drops". 2.5 to 3.3 s, the camera dives at the slot with an accelerating push (ease in-cubic) while the front panel swings open toward the lens in 4 frames; a 9-frame zoom-through at full speed. 3.3 to 9 s, inside, built as a tiny lit factory at 60 deg FOV: a brass ramp, turning gears, a gate with a small ink face, a sign "TOO LIGHT? BYE". The coin, with a worried face, rolls and spins down the ramp; the camera rides alongside and decelerates; the gate swaps to smug 2 frames before "decides" and its arm flips.
Motion: holds dead still, no camera stops.
Words on screen: 1 to 2 white words, 72 px heavy sans, black stroke 14 px, centred at 70.5 %; the gate's face above 66 % of the height.
Sound: a click as the coin goes in, a whoosh on the dive, a thud when the gate flips.
Checks: show me 6 consecutive frames around the panel opening and one frame at 7.0 s before rendering.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| A face slid into the caption band as the creep or push moved the head down | Eyes at 25 to 45 % of the height; check each shot's LAST frame; never move the captions |
| A 9:16 two-shot cut both characters at the edges (the frame is only about 2 m wide there) | Stand them within 1.2 m, staggered in depth, both three-quarters to the lens |
| Empty frames: ceiling, floor or sky filling the tall frame, or the camera facing the undressed side | Extend floor, walls, ceiling 6 m past the front; a far layer outdoors; dress what this camera sees |
| Small props (a 13 cm bulb, a 9 cm dish, a pill) vanished in medium shots | Frame them in CU, or scale them 3x on purpose as a gag |
| A close-up cut the brows and eyes at the top | A close-up may cut the skull, never the eyes: widen or lower the subject 10 % |
| A face hidden behind a cabinet or under a cap brim, with no automatic check catching it | Look at every still; move the camera, the prop or the face drawing (down about 6 % of the head radius) |
| Faces and gestures late, keyed to the word's end or the clause start | Face on 2 frames before the word start, gesture landed 4 frames before |
| Everyone frozen for a whole shot, or an idle sine bob added "for life" | A gesture or face change every 1.2 s; holds dead still, life from camera and face |
| A counter read 29,584 as the voice said "thirty thousand"; a pushed-in number lost its first digit | Land on the spoken value on its word; every digit in frame on its word, then push |
| Grinning characters right before a line about people dying | Effort, fear or grief in grave beats; keep the comedy in the objects |
| Steam or smoke drifted over a face | Put the pot or fire beside or behind the character as the camera sees it |
| About 80 effects a minute turned the mix to mush | 12 to 20 a minute, only on visible, important events |
| Black squares from zero-size geometry feeding NaN into the blurs | Never build zero-size pieces; clamp NaN before the DOF and bloom passes |
| A camera parked right before the dissolve | End every shot on an accelerating push peaking on the dissolve's middle frame |
| A red stamp, an X or a "warning box" slammed over the picture | Banned: show the limit inside the thing (a needle in its red zone, a marker highlight) |

### Ship check

- [ ] Storyboard: every clause has a literal picture, no stretch over 1.5 s without a change, the hook pays off by 2 to 3 s.
- [ ] Contact sheet (a frame every 1.2 s): no face or eyes inside 66 to 76 % of the height, including each shot's last frame.
- [ ] The subject's face is at least 8 % of the frame width when it carries an expression, lit, frontal or three-quarters.
- [ ] Interior stills: 12+ props, three depth layers, 2+ glowing practicals, no bare surface over a third of the frame.
- [ ] Ink #2a1d17 outlines on every solid; character lines 4 to 14 px at 1080 wide.
- [ ] Swaps instant (half-lid and shut frames, or the 85 % pop); no morph, no lip-sync to the narrator.
- [ ] Faces on 0 to 6 frames before their words (never more than 3 after); gestures landed 3 to 5 frames before.
- [ ] Every spoken number has its object event exactly on its word.
- [ ] Six frames around each gesture: 2 to 6 frames of move, then a dead hold; feet never slide, hands stay on held props, nothing floats or intersects.
- [ ] The camera moves in every shot; at most 2 planned stops, each under 1 s.
- [ ] Dissolves 4 to 8 frames with both shots moving; every hard cut is one of the five allowed.
- [ ] Cinema: CU background blur 1 to 1.5 % of the width, near-lens objects heavily blurred; Clean: wides mostly sharp, no grain.
- [ ] No blown whites except lamp glows; no surface flicker; grain invisible at phone size.
- [ ] Captions 1 to 2 words, 72 px (86 px in 16:9), centred at 70.5 % (80 %), on 3 frames before the word.
- [ ] 12 to 20 effects a minute, 3 to 5 in the first 6 s, each on a visible event; mix about -14 LUFS.
- [ ] The last shot loops into the first or bookends it; the last word ends about 0.25 s before the final frame.
- [ ] Every name, sign and character is original; no stamps, no verdict plaques, no synthetic-voice notice.

---

## S08. 3D cartoon shorts (Blender)

Big-headed cartoon people in fully dressed 3D sets, rendered in Blender EEVEE: white ball heads with drawn grey faces that change on the words, coloured bean torsos, black noodle limbs, ball hands, near-black ink outlines, soft cel light with a shape (window panes, lamp pools, blind stripes), soft contact shadows, creamy depth of field and real motion blur on camera flights. The camera rarely cuts: it flies from framing to framing inside one continuous set and creeps while it holds. Good for explainers, dark comedy, "true story" narrations and mini sitcoms. Typical length 30 to 60 s, 9:16 (1080x1920), or 16:9 (1920x1080) for the same scenes.
**Best route:** Blender MCP (jittered DOF, soft area-light shadows, vector motion blur and contact shading are what make the look, and three.js only fakes them).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 9:16 1080x1920; 16:9 1920x1080 (sensor fits height: same framing height, more width) |
| Frame rate | 30 fps, animated on ones; lip-sync mouths on twos; frame 1 = 0.0 s, frame of a word = round(t x 30) + 1 |
| Engine | EEVEE, 48 samples final, 12 for tests, GI off |
| Colour management | View transform Standard, look None, display sRGB |
| World | #2a2622 at 0.6 indoors; outdoors the sky's top colour; nights 0.6 to 0.9 |
| Skin / heads | #f4f3ef, kept near-white under every light; shade side a light grey, never beige |
| Limbs, hands | #14100c; shoe soles #1a1410; ink #140d0a (near-black, not pure black) |
| Shirt colours | one strong colour per hero, picked a step darker than wanted: e.g. #3a5a8c denim blue, #1e6a6a teal, #8c2f2a brick, #5a3f7a plum, #c08a1e mustard |
| Hair | dark bases only: #2e180b deep brown, #7a3f20 auburn, #1c1a1e black, #8a8478 grey (a warm key lifts hair about 3x) |
| Line weight | inverted-hull ink, about 7 px on screen at 1080 wide, kept constant per frame; heavier on the shadow side (lit side ~30 % of the shadow side) |
| Camera | sensor 24 mm VERTICAL (fits height). 9:16 hfov = 2 atan(6.75 / lens): 18 mm 41 deg, 24 mm 31.4 deg, 35 mm 21.8 deg |
| Lenses | wides 16 to 24 mm; MS / MCU 24 to 35 mm; CU 35 to 40 mm; long-lens CU 40 to 45 mm; top-down inserts 13 to 35 mm |
| Depth of field | focus on the subject's head every frame; f/2.2 (min f/1.9, f/2.4 dressed sets), f/5 to 7 wides, f/8 to 11 exteriors; jittered bokeh, overblur 5 |
| Motion blur | on, shutter 0.3, 1 step; shorter (0.08) keyed only on whip moves |
| Light rig | key AREA 900 W 4 m #fff0dc; rim AREA 320 W 3 m #e8f0ff; fill 40 % below the key in the complementary colour; practicals POINT 22 to 150 W #ffa24a to #ffb466; face kick POINT 16 W shadowless (see Route B) |
| Shadows | soft (big area lights), shadow rays 2, steps 8, shadow pool 1024 MB; decorative lights shadow off |
| Contact shading | AO inside every material: distance 0.35 m, strength 0.55 (darkens to 45 % in tight corners) |
| Post (grade) | bloom 0.5, midtone lift 0.5 -> 0.575, saturation x1.2, unsharp 0.9, vignette pi/5, grain 5; targets luminance ~131, saturation ~113, contrast ~55 (0 to 255) |
| Grammar | 4.5 to 5.5 framings per 10 s; hold median ~21 f (0.7 s); flights authored 16 to 20 f with in-out ease; creep 0.19 % of the distance per frame in holds |
| Cuts / transitions | cut only on a set change or a time jump; a push that accelerates into every set change; dissolves 8 to 12 f where the story jumps |

### Cast

Every character is an original design built from primitives. Total height about 1.3 m (all sizes in metres at scale 1):

- **Head:** UV sphere radius 0.24 (0.48 wide), 48 x 24 segments, centre ~1.05 m above the floor. The head pivot sits at 0.93 of the torso height; the sphere centre sits 0.86 x radius above the pivot. Outline 7 mm.
- **Torso:** capsule radius 0.165, height 0.46, depth x0.8 (x belly 1.0 to 1.3), shaped into a bean (fuller below the middle, narrower at the shoulders, belly forward). Bottom at the hips, 0.42 m. Outline 6 mm.
- **Limbs:** legs 0.42 long, radius 0.023, hips 0.075 off centre; arms 0.47 long, radius 0.021. Each a 3-point curve that bends like a hose, never stiff cylinders.
- **Hands:** black spheres radius 0.05; for a thumbs-up add a mitten (sphere 0.055 squashed 0.8 / 1.2 / 1.25) and a thumb cylinder 0.026 x 0.085.
- **Feet:** coloured shoe sphere 0.058 squashed (0.95, 1.55, 0.62) on a dark sole (1.0, 1.6, 0.3); black feet read as extra hands.
- **Hair:** a cut-sphere shell at radius x1.06, 3 cm thick, hairline at 31 deg elevation (43 deg when brows must read), an ink line along the hairline; buns and quiffs as spheres and tapered tubes.
- **Costume:** collars, tags, ties, lanyards, aprons, badges ON the bean's visual surface (compute it; the capsule radius puts them inside). Decals 1.2 mm off, no outline.
- **Face:** drawn, not modelled: soft grey features, lidded half-oval resting eyes, rings with pupils for surprise, closed arcs for joy, big rounded mouths, brows that ride up onto the hair. Face area 84 % of the head width, centred 3 % below the equator.
- **Smoothness:** spheres 48 x 24, or a Subdivision Surface (viewport 1, render 2) on low-poly parts, placed BEFORE the outline Solidify.

Acting: heads 15 to 20 deg yaw plus 3 to 6 deg roll; expressions land in 5 frames with overshoot, brows 2 frames ahead; a take squashes the head 10 % for 2 f, overshoots by f5, settles by f11; blinks 3 frames, every 45 to 120 frames plus one per beat; breath 0.8 % squash per 3.4 s is the only idle motion; gestures 3 to 5 frames before the stressed word, 3-frame anticipation on big ones.

Never: real people or likenesses, photo faces, a cast copied from any show, arms straight up (they read as antennae: use hands at x +-0.42, y -0.14, z 0.8 m from the hips), object scale on an outlined mesh (bake the scale into the mesh), more than 4 speaking characters in one set.

### Stages

- One continuous set per sequence: four walls, every corner closed, a ceiling only where a camera looks up, REAL holes behind doors and windows, a 360-degree sky cylinder (r ~26 m) outdoors; world colour = the sky's top colour.
- Scale: characters 1.3 m, so furniture is toy-sized: chairs with seats 0.30 to 0.36 m, tables 0.6 to 0.72 m, counters 0.84 to 0.93 m, room height 2.5 to 2.8 m, doors 0.9 x 2.0 m.
- Order: layout, light (test the widest framing), painted surfaces with wear (stains, scuffs, ghost rectangles, a worn path), props, then ONE foreground object per camera.
- Density: no flat untextured area bigger than a sheet of paper on camera; every shelf full; foreground, mid and background in every framing; 8 to 15 readable props in an MS, 25 to 40 in a wide (my working counts). Posters, calendars, wall cables, little lights, floor clutter read at phone size; switches and pens vanish below MCU.
- Layers: painted walls and floor, wall dressing, furniture, clutter, practicals, foreground. Decals 1.2 mm off surfaces, floor inserts 1 cm up.
- Colour script per set: one motivated key with a shape, a complementary fill, rims, glowing practicals. Nights blue-violet and BRIGHT, never realistic: sky #2a2c6e to #5a3f9a, moonlight #7ea6ff, warm practicals #ffb466. Interiors light.
- Shape over detail: pointed folded leaves, thin soft smoke without outline, dust lifted 15 to 35 cm; touching parts need a value step.

### Motion law

- Framings arrive 0 to 3 frames BEFORE their word and hold through it; a beat spoken during a flight is lost.
- Flights: 16 to 20 frames authored (reads as ~13), smoothstep / sine in-out so speed peaks in the middle. Keep at least 0.3 s (0.4 s for wides) of hold between the end of one flight and the start of the next.
- Creep in holds: dolly 0.19 % of the eye-to-target distance per frame, capped at 35 %; 0.04 % near a foreground head.
- Into a set change: a push of 22 to 32 % of the distance over 0.4 to 0.6 s, cubic-in (fastest ON the cut).
- A hit: one decaying jolt, amplitude 0.035 m, 8 frames. Nothing else ever wobbles.
- Lens changes in a hold or on a cut, never mid-flight.
- Walks: stride 0.34 m, bob 0.07 m, arms opposite legs, ease in over 25 %, out over 20 %, paths 0.45 m from furniture.
- Banned: idle wobble, handheld shake, orbiting for its own sake, the same framing twice in a row, a dead-frontal head, a walk into a closed door.

### Words on screen

- Font: a heavy open-licence sans (Archivo Black, Anton, or any similar open-licence font), white #ffffff, outline 6 px #1e1a14, soft drop shadow 2 px at 40 % black.
- Size 74 px at master resolution on the frame's short side (same pixels in 9:16 and 16:9). Centre-aligned at 70 % of the height in 9:16, 82 % in 16:9.
- 1 to 3 words: a group closes after a word over 3 letters or with punctuation; pops 82 % -> 104 % -> 100 % in 110 ms; on at its first word, off at the next group (max 0.6 s after its last word).
- In-world text (signs, screens, documents) carries facts; never a stamp or red verdict word slammed over the picture. Text held 1.5 s or longer after it settles; whole in frame or out of it.
- Burn captions after the render with the K4 overlay page; Blender text objects only when words must sit in 3D.

### Sound

- Voiceover leads: one warm, dry narrator, 150 to 170 words per minute (my own range). Quoted lines are lip-synced; the narrator is never on screen.
- SFX palette: soft whoosh on long flights (-18 dB), pop on a face take, thud on a jolt, tick for clocks, ding for a realisation, cloth rustle on sits, door creak. Keep SFX sparse: one per framing at most.
- Music: none unless asked; then a light bed ducked under the voice.
- Loudness about -14 LUFS for the final mix (K5).

### Route 0: the shipped engine

This style ships with its own engine: `toon-blender` (runtime in `engines/toon-blender/` of the engines folder, its own skill folder in `engine-skills/blender-toon-shorts/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in this file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

The Blender cartoon engine is the optional Blender pack (large). It runs in Blender, not in the page host: drive it with `node TOOLS/blender-engine.mjs` or through a Blender MCP connection.

**Status: written from the engine's code, not run yet.** Blender would not start on the machine this card was written on, so `blender-engine.mjs` and the sample were checked by reading the code and with `--dry` (it prints the Blender command lines). Do one test frame before you trust it.

**What it is.** 3D cartoon shorts drawn by Blender 5.x (EEVEE): big white heads with drawn faces that change on the words, noodle limbs, ink outlines, a 148-prop library, a flying camera. Each shot is a Python file that the engine's `engine/run.py` runs inside Blender. Engine: `<pack>/engines/toon-blender/`, guide: `<pack>/skills/blender-toon-shorts/` (SKILL.md, then references/engine_api.md). Needs Blender 5.x, a Python 3 with Pillow (the faces are drawn outside Blender) and ffmpeg.

**Headless (recommended).** Start from the sample with `node engine.mjs new toon-blender my-short`, then:
- `node blender-engine.mjs where` shows the Blender, the Pillow Python and the pack it found.
- `node blender-engine.mjs frame my-short --t 1.5` gives one still (half size, 16 samples) in `my-short/out/frame_1.50.png`.
- `node blender-engine.mjs check my-short` builds every shot and prints the contact report (limbs through furniture, nobody on their seat).
- `node blender-engine.mjs render my-short [--from 0 --to 2] [--scale 1 --samples 48] [--audio voice.m4a]` writes `out/final.mp4`.
- `--blender <path>` or `ABHYUDAY_BLENDER` picks Blender, `--python <path>` or `CZ_PY` picks the Pillow Python, and `--verbose` prints the whole log. Logs go to `out/.blender/`.
- Underneath, every run is `CZ_PY=<python> <blender> -b --factory-startup --python-exit-code 1 -P <engine>/engine/run.py -- <project>/s01.py --frames 1-30 --scale 0.5 --samples 16 --out <dir>`. That is one Blender per shot, in background mode, with no window.

**Through a Blender MCP connection** (a tool that runs Python in your open Blender). Save your work first, because block 2 empties the open file. Send small blocks. If your tool forgets variables between calls, send blocks 1 to 3 as one call.
1. Setup: `import sys, os, importlib, bpy`; set `ENG='<pack>/engines/toon-blender/engine'` and `PROJ='<project>'`; `os.environ['CZ_PY']='<python with Pillow>'`; `sys.path[:0]=[ENG, PROJ]`; `import cz, char, cam`; reload all three in that order (this clears the old cast list); `sys.modules.pop('cast', None); sys.modules.pop('common', None)`.
2. Clear the scene WITHOUT `cz.reset()`, because it calls `read_factory_settings`, which would also unload the MCP add-on. Use: `for b in (bpy.data.objects, bpy.data.meshes, bpy.data.materials, bpy.data.images, bpy.data.node_groups): [b.remove(x) for x in list(b)]`.
3. Build (what run.py does): make a `ctx` object with `cz, char, cam`, `args={}`, `lab=cz.LAB`; `ctx.dir = cz.use_scene(PROJ + '/s01.py')`; `ctx.words = cz.words`; load s01.py with `importlib.util.spec_from_file_location` and run `f0, f1 = mod.build(ctx)`. This bakes the faces (they need CZ_PY) and the camera.
4. One frame: `sc = bpy.context.scene`; `sc.eevee.taa_render_samples = 16`; `sc.render.resolution_percentage = 50`; `sc.frame_set(46)`; `sc.render.filepath = PROJ + '/out/mcp_0046.png'`; `bpy.ops.render.render(write_still=True)`.
5. Optional contact report: `import clipcheck; clipcheck.clip_check(char.ALL, f0, f1, step=4)`.
Rendering a frame range in the UI blocks Blender. Render ranges headless with the runner.

**Project files.** `project.json` (`"engine": "toon-blender"`, `"end"`, `"settings": {"format": "portrait"|"landscape"}`), `audio/timeline.json` (phrases with `words: [{w, s, e}]`, read by `cz.words()`), and the shot files at the project root, named letters + digits (`s01.py`). Each shot file has the literal line `F0, F1 = 1, 109` (global frames, 30 fps, frame 1 = 0 s) and `build(ctx)`. Helper modules sit next to them (`cast.py`, `common.py`). `assemble.json` gives the shot order and the dissolves. Optional: a `props/<kind>.py` folder overrides a library prop. The engine writes `faces/` and `.suite/btex/`.

**Settings that matter.** `--samples` = EEVEE TAA samples (engine default 48, 16 for stills, the guide tests at 12). `--scale` = share of 1080x1920 (1920x1080 when the format is landscape). The render engine is always EEVEE, set by `cz.setup()`. Env switches: `CZ_CLIPCHECK=0` skips the contact check, `CZ_AO=0`, `CZ_JITTER=0`, `CZ_SHUTTER`.

**Render times, as the skill's own docs give them** (measured on the original machine, not by us): "Test render: ~1-3 s a frame at 0.4x / 12 samples plus the build (4-8 s)". "Final: ~2.2 s a frame per Blender with 4 in parallel (day sets), ~6.3 s for dense night sets; a 60 s film 35-70 min". "48 -> 24 samples saves only 16-28 %". The guide also says "8-10 Blenders filled a 16 GB card and every frame took 90 s instead of 2", so run at most 4 at a time. The runner runs one at a time.

**Limits.**
- Untested here (see the top).
- The code uses Blender 5.x names (`BLENDER_EEVEE` and the 5.x shadow and raytracing options); older versions are likely to fail in `cz.setup`.
- Without a Pillow Python the log says `CZ FACES MISSING` and the heads have no faces.
- Dissolves need the Pillow Python too (the engine's `tools/assemble.py`); without it they become cuts.
- No grade, captions or sound in the runner: use `captions.mjs` and `mix.mjs`. The guide's `tools/post.py` is the original finish.
- The guide was written for the desktop app. Where it says render_frames, the preview or export, use `frame` and `render` here.

### Route A: three.js

Chapter S07 ("3D cartoon shorts (three.js)") builds the same cast, sets, grammar and faces with the shipped tools; follow it when Blender is not connected. It cannot match: jittered DOF with clean bokeh on foreground edges (bokeh passes ring), soft shadows from 4 m area lights (three.js area lights cast none), true vector motion blur, in-material contact AO. It is faster: frames preview in milliseconds instead of 2 to 6 s, nothing to install beyond Node, and a 40 s draft renders in minutes on any laptop.

### Route B: Blender MCP

K2 rules apply (small blocks, named objects, save early). Everything that moves is computed per frame in Python and baked to keyframes (no drivers, no simulations), so any frame renders the same in any process.

1. **Scene.** Standard, not AgX / Filmic: the cel materials end in Emission and the hex values must land as picked (AgX desaturates and compresses them). Even so, colours render 15 to 25 % lighter than the hex: pick every base a step darker.
   ```python
   import bpy
   sc = bpy.context.scene
   sc.render.engine = 'BLENDER_EEVEE'          # 4.2 to 4.4 call it 'BLENDER_EEVEE_NEXT': check the name in your version
   sc.render.resolution_x, sc.render.resolution_y = 1080, 1920   # 1920, 1080 for 16:9
   sc.render.resolution_percentage = 100; sc.render.fps = 30
   sc.frame_start, sc.frame_end = 1, 1350      # 45 s
   sc.display_settings.display_device = 'sRGB'
   sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
   ee = sc.eevee
   ee.taa_render_samples = 48; ee.use_shadows = True
   ee.shadow_ray_count = 2; ee.shadow_step_count = 8
   ee.shadow_pool_size = '1024'                # 512 overflows in dressed sets
   ee.use_raytracing = False
   ee.use_bokeh_jittered = True; ee.bokeh_overblur = 5.0
   w = bpy.data.worlds.new('w_world'); sc.world = w; w.use_nodes = True
   bg = w.node_tree.nodes['Background']
   bg.inputs[0].default_value = (0.023, 0.019, 0.016, 1); bg.inputs[1].default_value = 0.6   # #2a2622 in linear
   sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGB'
   ```

2. **The cel material.** Diffuse lighting converted to a colour, lifted with a gamma of 0.62 (soft cel, keeps the light's colour), multiplied by the base, darkened by AO, emitted. Helper used by every later step:
   ```python
   def srgb(h):
       c = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
       return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1,)
   def toon(name, hexcol, lift=0.62, ao=0.55):
       m = bpy.data.materials.get(name)
       if m: return m
       m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.clear()
       d = N.new('ShaderNodeBsdfDiffuse'); s = N.new('ShaderNodeShaderToRGB'); L.new(d.outputs[0], s.inputs[0])
       g = N.new('ShaderNodeGamma'); g.inputs[1].default_value = lift; L.new(s.outputs[0], g.inputs[0])
       mul = N.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1
       L.new(g.outputs[0], mul.inputs[6]); mul.inputs[7].default_value = srgb(hexcol)
       a = N.new('ShaderNodeAmbientOcclusion'); a.inputs['Distance'].default_value = 0.35; a.samples = 8
       r = N.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value = 1 - ao; L.new(a.outputs['AO'], r.inputs[0])
       k = N.new('ShaderNodeVectorMath'); k.operation = 'SCALE'; L.new(mul.outputs[2], k.inputs[0]); L.new(r.outputs[0], k.inputs['Scale'])
       e = N.new('ShaderNodeEmission'); L.new(k.outputs[0], e.inputs[0])
       o = N.new('ShaderNodeOutputMaterial'); L.new(e.outputs[0], o.inputs[0])
       return m
   ```
   Lift: 0.62 clothes and walls, 0.75 posters, 0.8 limbs and shoes, 0.45 flat paper. The lift compresses light power: change bases and the key, not fills. Glows are plain Emission: neon 1.3, screens 1.15 (1.6 clips), glow pools 1.0.

3. **Ink outlines.** Inverted hull: a Solidify modifier, offset +1, flipped normals, no rim, material offset pointing at an ink material (Emission #140d0a strength 1, backface culling ON for camera AND shadow, so the hull never shadows its own object). Design widths: 6 mm characters' bodies, 7 mm heads, 4 to 5 mm small props, 9 to 10 mm on parts bigger than 2 m. Then keep the line a constant ~7 px on screen by keying each hull's thickness per frame from its distance to the camera:
   ```python
   def glow(name, hexcol, strength=1.0):
       m = bpy.data.materials.new(name); m.use_nodes = True; N = m.node_tree.nodes
       N['Principled BSDF'] and N.remove(N['Principled BSDF']); e = N.new('ShaderNodeEmission')
       e.inputs[0].default_value = srgb(hexcol); e.inputs[1].default_value = strength
       m.node_tree.links.new(e.outputs[0], N['Material Output'].inputs[0]); return m
   def outline(o, t=0.006):
       ink = bpy.data.materials.get('m_ink') or glow('m_ink', '#140d0a')
       ink.use_backface_culling = True
       if hasattr(ink, 'use_backface_culling_shadow'): ink.use_backface_culling_shadow = True
       o.data.materials.append(ink)
       s = o.modifiers.new('ol', 'SOLIDIFY'); s.thickness = t; s.offset = 1
       s.use_flip_normals = True; s.use_rim = False; s.use_even_offset = False
       s.material_offset = len(o.data.materials) - 1; o['ol'] = t
   def bake_ink(cam, objs, f0, f1, px=7.0, H=1920):
       sh = cam.data.sensor_height
       for f in range(f0, f1 + 1):
           bpy.context.scene.frame_set(f)
           mpp = sh / (cam.data.lens * H)                      # metres per pixel per metre of distance
           for o in objs:
               d = (o.matrix_world.translation - cam.matrix_world.translation).length
               o.modifiers['ol'].thickness = px * min(1.6, max(0.5, o['ol'] / 0.006)) * d * mpp
               o.modifiers['ol'].keyframe_insert('thickness', frame=f)
   ```
   Run `bake_ink` after the camera bake. No outline on glass, glows, decals, thin strips. Apply scale into the mesh, never object scale; booleans and thickness modifiers go BEFORE the outline.

4. **Build a character** (one block per character, all parts parented to empties so the whole rig moves by keyframes on empties):
   ```python
   from mathutils import Matrix
   def char(n, shirt, shoe='#4a2c1c', s=1.0):
       root = bpy.data.objects.new(n, None); bpy.context.collection.objects.link(root)
       tor = bpy.data.objects.new(n + '_torsopv', None); bpy.context.collection.objects.link(tor); tor.parent = root
       tor.location = (0, 0, 0.42 * s)                                 # hips
       bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=0.165 * s)
       body = bpy.context.object; body.name = n + '_body'
       body.data.transform(Matrix.Diagonal((1, 0.8, 0.46 / 0.33, 1)) @ Matrix.Translation((0, 0, 0.165 * s)))
       body.parent = tor; body.data.materials.append(toon(n + '_shirt', shirt)); outline(body, 0.006)
       hp = bpy.data.objects.new(n + '_headpv', None); bpy.context.collection.objects.link(hp)
       hp.parent = tor; hp.location = (0, 0, 0.46 * 0.93 * s)
       bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=0.24 * s, location=(0, 0, 0.24 * 0.86 * s))
       head = bpy.context.object; head.name = n + '_head'; head.parent = hp; outline(head, 0.007)
       for o in (body, head): o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons))
       return root, tor, hp, head
   ```
   Bean: push the lower half out ~9 % and the front ~10 % in a vertex loop. Limbs: three empties per limb and a 3-point Bezier (bevel 0.021 arms, 0.023 legs) whose points copy the empties each baked frame. Render a cast lineup before any scene.

5. **Faces: an image sequence projected on the head.** Draw one face PNG per frame OUTSIDE Blender (its Python has no Pillow): a Pillow script draws soft grey features on a transparent 1024 x 1024 canvas (2x supersampled) from a per-frame list. Each expression is a set of numbers (brow height / tilt, eye openness, lower lid, eye mode oval / arc / ring+pupil / X, gaze, mouth width / open / smile / teeth / skew), so blends, overshoot and in-betweens are lerps. Lip-sync: visemes (rest, MBP, AI, E, O, U, FV, L, S) on twos, leading the sound by 2.5 frames. The head material shows frame N's PNG from the front in object space:
   ```python
   def face_mat(n, first_png, f_end, R=0.24, fs=0.84, fv=-0.03):
       m = toon(n + '_face', '#f4f3ef', lift=0.55).copy(); m.name = n + '_facem'
       N, L = m.node_tree.nodes, m.node_tree.links
       tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sp.inputs[0])
       mp = N.new('ShaderNodeMapping'); L.new(tc.outputs['Object'], mp.inputs[0])
       mp.inputs['Rotation'].default_value = (1.5708, 0, 0)                 # object X,Z -> image U,V
       mp.inputs['Scale'].default_value = (1 / (2 * R * fs),) * 3
       mp.inputs['Location'].default_value = (0.5, 0.5 + fv, 0)            # check the order of Location vs Scale on a test frame
       tx = N.new('ShaderNodeTexImage'); tx.extension = 'CLIP'; L.new(mp.outputs[0], tx.inputs[0])
       im = bpy.data.images.load(first_png); im.source = 'SEQUENCE'; tx.image = im
       iu = tx.image_user; iu.frame_start = 1; iu.frame_offset = 0; iu.frame_duration = f_end; iu.use_auto_refresh = True
       fr = N.new('ShaderNodeMath'); fr.operation = 'LESS_THAN'; L.new(sp.outputs['Y'], fr.inputs[0])   # front half only
       a = N.new('ShaderNodeMath'); a.operation = 'MULTIPLY'; L.new(tx.outputs['Alpha'], a.inputs[0]); L.new(fr.outputs[0], a.inputs[1])
       em = next(x for x in N if x.type == 'EMISSION'); src = em.inputs[0].links[0].from_socket
       mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; L.new(a.outputs[0], mx.inputs[0])
       L.new(src, mx.inputs[6]); L.new(tx.outputs['Color'], mx.inputs[7]); L.new(mx.outputs[2], em.inputs[0])
       return m
   ```
   Number the PNGs on GLOBAL frames (`face_0001.png`...) so any range renders right in any process; pad 24 frames past each shot (dissolves). Keep heads white: drain 65 % of the light colour, compress it (x0.74 + 0.30), multiply by a rim falloff 1 - 0.2 x facing^2.2, let features take only 45 % of the light. Cheaper: one atlas plus a keyed integer object property (CONSTANT) picking the cell. Fallback: a curved face card (sphere cap r 0.243) per expression with visibility keyed; it floats on turns past 30 deg.

6. **Light rig, day interior** (watts are EEVEE watts):
   ```python
   import math
   from mathutils import Vector
   def lamp(n, kind, loc, col, w, size=1.0, shadow=True, aim=None):
       ld = bpy.data.lights.new(n, kind); ld.energy = w; ld.color = srgb(col)[:3]; ld.use_shadow = shadow
       if kind == 'AREA': ld.size = size
       elif kind == 'SUN': ld.angle = math.radians(size)
       else: ld.shadow_soft_size = size
       o = bpy.data.objects.new(n, ld); bpy.context.collection.objects.link(o); o.location = loc
       if aim: o.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
       return o
   lamp('l_key',  'AREA',  (-2.0, -3.5, 3.6), '#fff0dc', 900, 4.0, aim=(0, 0.6, 1.0))   # big soft key, high front-left
   lamp('l_fill', 'AREA',  ( 3.0, -2.5, 2.2), '#c8d8ff', 360, 3.0, aim=(0, 0.6, 1.0))   # 40 % of the key, cool
   lamp('l_rim',  'AREA',  ( 2.4,  2.0, 3.0), '#e8f0ff', 320, 3.0, aim=(0, 0.6, 1.0))   # behind, separates heads
   lamp('l_sun',  'SUN',   (0, 0, 10), '#ffe2b0', 3.5, 2.0, aim=(-1.5, 2.0, 0))          # through a real window hole
   lamp('l_desk', 'POINT', (0.9, 0.8, 0.95), '#ffb466', 60, 0.15, shadow=False)          # practical
   ```
   Sun elevation: ~35 deg for panes on the floor, ~24 deg to stripe a desk, ~14 deg past desk rows. Blind stripes: thin slat boxes (invisible to camera) outside the window with a strong spot behind. Practicals: lantern / candle POINT 60 to 80 W #ffa24a at the flame; porch POINT ~140 W #ffb466; floor lamp 150 W; desk lamp 22 to 60 W; screen AREA 0.5 m #6ab8ff. Decorative lights shadow off. Night close-up face kick: shadowless POINT 16 W #b0b8ff parented to the head pivot at (-0.35, -0.55, 0.05).

   **Night interior:** world #1c1f4a at 0.6 to 0.9; moon = SUN 2.2 to 4.2 #7ea6ff through the window, or an AREA 110 W 1.8 m #7ea6ff just outside it; blue-violet fills 1600 to 5200 W total (big, low on the ceiling, far from the floor); warm practicals carry the key on faces (lamp SPOT 900 W #ffb466, cone 57 deg, blend 0.35, aimed at the sitter). Tint the room's wall pictures blue too, or warm bases under blue light go muddy purple-brown. Nights must measure bright: interior luminance ~92 of 255 or higher, saturation 148 to 181 after the grade.

7. **Camera, DOF, motion blur.**
   ```python
   cd = bpy.data.cameras.new('c_cam'); cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24
   cd.lens = 28; cd.clip_start = 0.02; cd.clip_end = 3000           # far skies and moons
   cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.4
   cam = bpy.data.objects.new('c_cam', cd); bpy.context.collection.objects.link(cam); sc.camera = cam
   cd.dof.focus_object = bpy.data.objects['hero_head']
   sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = 0.3
   sc.eevee.motion_blur_steps = 1
   ```
   Frame width in head widths (0.48 m) per size, with lens: ECU 0.78 (40 to 45 mm), CU 1.75 (35 to 40), MCU 2.5 (30 to 35), MS 3.7 (24 to 30), MWS 5.2 (20 to 24), WS 9 (16 to 20), XWS 14 (13 to 16); distance = width / 2 / tan(hfov / 2). f/2.2 close (f/2.4 dense sets), f/4 MS, f/5 to 7 wides, f/8 to 11 exteriors. Focus: the head the shot is about, a prop's centre for inserts. Pitch 3 to 8 deg down, +14 for sitters in big furniture. Bake per frame: smoothstep eye and target through each flight, log-lerp the lens, creep in holds, key location / rotation / lens / f-stop, then unwrap Z rotation across +-180 deg. Whip moves: key shutter 0.08 on those frames only.

8. **Sitting and contact.** The seat must exist first. Use seats 0.30 to 0.36 m high (0.42 m legs on a 0.45 m seat look standing). Place the root ~5 cm behind the seat centre, facing out; refresh the depsgraph; cast a ray straight down from hip height to find the seat top; put the hips ON it; lay the thighs flat to a knee 6 cm past the seat's front edge; bend down like an L; feet on the floor in front of the knees (seats over 0.75 m: feet dangle at seat top - 0.42).
   ```python
   def seat_top(x, y, ignore_prefix):
       bpy.context.view_layer.update()                    # stale matrices sank sitters 40 cm
       dg = bpy.context.evaluated_depsgraph_get(); o = Vector((x, y, 1.2)); dn = Vector((0, 0, -1))
       for _ in range(24):                                 # step through the character's own parts
           hit, loc, nrm, i, ob, M = bpy.context.scene.ray_cast(dg, o, dn)
           if not hit: return None, None
           if not ob.name.startswith(ignore_prefix) and ob.name != 'set_floor': return loc.z, ob.name
           o = loc + dn * 0.002
       return None, None
   z, name = seat_top(0.42, 0.45, 'hero_')
   print('SEAT', name, round(z, 3) if z else 'NONE: sitting on air')
   ```
   Then every 4th frame sample 12 points along each limb and ray-test against nearby solids: any point over 8 mm inside a mesh, or seated hips over 5 cm above / 3.5 cm into the seat, is a failure; print "CONTACT clean" or the list. Desks need open knee space; floor sitting needs a cushion box 0.46 x 0.46 x 0.11; a skirt cone is hidden and replaced by a lap drape; lap props at seat top + 0.05 to 0.11 m; hands on tables at top + 0.05 m. Sitter bounces are relative (+0.012 m). A driver rides with a position key, never parented to the car.

9. **Grade.** Raw EEVEE frames measure low in saturation and sharpness; the grade is part of the look: bloom 0.5 (values above 72 % blurred 26 px, screen-blended), curve 0/0 0.5/0.575 1/1, saturation 1.2, unsharp 0.9, vignette pi/5, grain 5 (ffmpeg, or compositor Glare threshold 0.72). Probe 2 to 4 variants on every 20th frame and LOOK: red rooms and violet nights want saturation 1.0 and curve 0/0 0.15/0.27 0.5/0.68 0.85/0.91 1/1. Grade per film.

10. **Render budget.** Time the SECOND frame (the first includes the shader compile). On a 16 GB desktop GPU: tests at 30 to 40 % size, 12 samples, 1 to 3 s a frame plus 4 to 8 s build; finals at 48 samples ~2.2 s (day set) to ~6.3 s (dense night) per frame per process; a 60 s film is 35 to 70 min with 4 processes. 48 to 24 samples saves only 16 to 28 % and looks identical (PSNR 44 to 48 dB): drop samples only when a frame passes ~10 s, after cutting decorative shadows and off-camera props. At most 4 Blender processes in total, counting the MCP one (8 to 10 on one card took frames from 2 s to 90 s).

11. **Long renders in the background (never through the MCP call).** `bpy.ops.render.render(animation=True)` inside the MCP session freezes the open Blender and the MCP call times out. Instead: bake everything, save the .blend from MCP, then start a SEPARATE headless Blender from the shell as a background job and poll its output folder:
   ```bash
   blender -b film.blend -o //frames/#### -F PNG -s 1 -e 1350 -a > render.log 2>&1
   # split ranges for 2 to 3 processes: -s 1 -e 450, -s 451 -e 900, -s 901 -e 1350
   ```
   Run it with the shell tool's background option, count PNGs to track progress, read the log for `Traceback` and `Shadow buffer full` (Blender exits 0 on script errors). After an interrupt, delete the last (partial) PNG and resume with `-s <next>`. Test frames: headless with `-f 300`, or inside MCP only when tiny (30 % size, 12 samples, under ~10 s). No tests while a final runs.

12. **Sound, captions, delivery.** Time the words first (`node TOOLS/captions.mjs my-video --audio audio/voice.wav --script script.txt --max-words 3`): they drive the shot plan (L4). After the render, encode the PNGs to mp4 (K6), then `node TOOLS/mix.mjs my-video --voice audio/voice.wav --cues cues.json --mux out/blender.mp4` writes `out/final.mp4`. Captions via the K4 overlay page.

### Which route when

Blender MCP wins for this style: soft area shadows, jittered DOF, vector motion blur and AO contact shading are the look, and they cost nothing extra in EEVEE. Use three.js (S07) when Blender is not installed, on a machine without a usable GPU, for a fast storyboard animatic before the Blender build, or when the user wants a 20 s draft in minutes rather than a finished short in two to three hours.

### Shot cards

#### P33 Whole cartoon short
- Makes: a complete 40 to 45 s vertical 3D cartoon short with narration, lip-synced quotes and captions
- Route: Blender MCP (three.js fallback: S07)
- Settings: 1080x1920, 30 fps, ~42 s, EEVEE 48 samples, Standard view, DOF on, motion blur 0.3

~~~text
Make a 42-second vertical 3D cartoon short in Blender about [TOPIC: why a small-town lighthouse keeper kept a second, secret lamp]. Write a narration of about 110 words with two short quoted lines, voice it, time every word.
Look: original big-headed toon characters from primitives: white ball heads 0.48 m wide (#f4f3ef) with drawn soft grey faces that change on the words, coloured bean torsos, black noodle limbs #14100c, ball hands, coloured shoes on dark soles, near-black ink outlines about 7 px. EEVEE, Standard colour management, soft cel shading (diffuse lifted with gamma 0.62, AO 0.35 m), soft area shadows, depth of field on the speaking head (f/2.2 to 2.4 close, f/5 to 7 wide), motion blur shutter 0.3. Grade: bloom 0.5, saturation 1.2, light grain.
Scene / Shots: two sets: a cluttered lamp room by day (warm sun panes on the floor, key 900 W #fff0dc) and the same room at night (bright blue-violet, moon #7ea6ff, one warm lantern #ffa24a). Shelves full, painted walls with wear, one foreground object per shot. Three characters, one strong shirt colour each (#1e6a6a, #8c2f2a, #c08a1e). About 20 framings: wides 18 to 24 mm, MCUs 30 to 35 mm, one top-down insert.
Motion: the camera flies between framings in 16 to 20 frames with an in-out ease, lands 0 to 3 frames before its word, creeps 0.19 % per frame in holds, pushes into the set change, 10-frame dissolve on the time jump. Faces change on the stressed word, gestures 3 to 5 frames earlier, heads turned 15 to 20 degrees.
Words on screen: 1 to 3 word captions, heavy white sans 74 px, dark outline, 70 % down the frame, small pop.
Sound: warm narrator about 160 words per minute, sparse soft SFX (whoosh on long flights, pop on face takes), no music, about -14 LUFS.
Checks: show me the cast lineup, then test frames at 2.0 s and in the night set before the full render; confirm no limb inside any object and no floating sitter.
~~~

#### P34 Two on a bench
- Makes: a 7 s seated two-character dialogue beat with lip-sync and one reaction take
- Route: Blender MCP
- Settings: 1080x1920, 30 fps, 7 s, 48 samples, 24 mm then 35 mm, f/4 then f/2.4, shutter 0.3

~~~text
Make a 7-second vertical 3D cartoon shot in Blender: two original toon characters sit side by side on a low wooden bus-stop bench at dusk; one says a line that surprises the other.
Look: white ball heads 0.48 m wide (#f4f3ef) with drawn grey faces, bean torsos (left: plum #5a3f7a cardigan, grey bun; right: mustard #c08a1e raincoat, dark brown hair #2e180b), black noodle limbs, ball hands, coloured shoes, ink outlines about 7 px. EEVEE, Standard view, soft cel light, AO contact shading. Dusk: low warm sun #ffc890 from screen left at 14 degrees, cool fill #8aa0e0 at 40 % of it, a rim from behind, the shelter's tube light 60 W #e6f4ff overhead. Background: a timetable board, a bin, a lamp post, soft out-of-focus shopfronts with invented signs.
Scene / Shots: bench seat 0.34 m high, 0.4 m deep (these characters have 0.42 m legs). Each root 5 cm behind its seat spot, hips exactly on the seat top, thighs flat, knees 6 cm past the front edge, shins down, feet flat on the pavement. Framing 1 (0.0 s): two-shot MS at 24 mm, f/4, 15 degrees right of centre, both faces visible. Framing 2 (4.2 s): MCU on the listener, 35 mm, f/2.4, 18-frame flight.
Motion: she turns her head 20 degrees to him and says [LINE: "I sold the house. Yesterday."], lip-synced on twos with a small nod on the stressed word. On "Yesterday" he blinks, then does a surprised take (head squash 10 % for 2 frames, stretch, settle by frame 11), ring eyes. Hands rest on laps, never inside the thighs. Camera creeps 0.19 % per frame in holds.
Words on screen: the quoted line in 1 to 3 word captions, white heavy sans 74 px, dark outline, 70 % height.
Sound: her voice warm and dry, distant bus hiss, a soft pop on the take.
Checks: render 1.0 s and 4.8 s first; run a contact check for legs inside the bench and hips floating over 5 cm; show me before the full shot.
~~~

#### P35 Night laundromat interior
- Makes: a 9 s lit night interior with a slow truck, practical lights and a lonely character
- Route: Blender MCP
- Settings: 1080x1920, 30 fps, 9 s, 48 samples, 20 mm then 40 mm, f/5 then f/2.4, world #1c1f4a 0.8

~~~text
Make a 9-second vertical 3D cartoon shot in Blender: a 24-hour laundromat at 2 a.m., one original toon character waits alone on a plastic chair while a single dryer spins.
Look: white ball head 0.48 m wide (#f4f3ef) with a drawn grey face, teal #1e6a6a hoodie, black noodle limbs, ball hands, grey slippers on dark soles, near-black ink outlines about 7 px. EEVEE, Standard colour management, soft cel shading, AO, soft shadows, motion blur 0.3. The night is blue-violet and BRIGHT, not realistic: world #1c1f4a at 0.8, blue ceiling fills totalling about 3000 W (#6a78e0). Practicals carry the key: tube panels (two of three on, AREA 1.6 m #e6f4ff, 400 W each), the dryer window glowing #ffb466 with an 80 W point inside, a vending machine glowing #5ee0ff, a neon OPEN sign at emission 1.3. A big street window with a real hole: wet street, one passing car light.
Scene / Shots: a 6 x 4 x 2.7 m room, all four walls: 8 washers, 4 dryers, a folding table with a basket and a lost sock, a notice board with invented flyers, a coin changer, a mop bucket as foreground object. Plastic chairs with 0.34 m seats, hips on the seat top. Framing 1 (0.0 s): wide at 20 mm, f/5, eye 1.4 m high, trucking 1.2 m right over 4 s. Framing 2 (5.0 s): long-lens CU at 40 mm, f/2.4, the dryer window a soft orange disc behind the head.
Motion: the drum turns once per 1.5 s; the character's eyes follow it, one slow blink at 3.0 s, a sleepy face at 6.5 s; breathing only, no idle wobble.
Words on screen: none, or [CAPTION: "Two a.m. Again."] in heavy white sans 74 px with dark outline at 70 % height.
Sound: dryer hum, a coin drop at 2.2 s, distant rain, no music.
Checks: render 1.0 s and 6.0 s at 40 % size first; the wide must read bright at phone size; no shadow warnings in the log.
~~~

#### P36 Doorway entrance reveal
- Makes: a 6 s entrance: a character walks in through a real door, the camera flies from a wide to an MCU on the word
- Route: Blender MCP
- Settings: 1080x1920 or 1920x1080, 30 fps, 6 s, 48 samples, 18 mm then 32 mm, f/5 then f/2.2

~~~text
Make a 6-second 3D cartoon shot in Blender, [FORMAT: vertical 1080x1920], of an original toon baker bursting into a small bakery kitchen with big news, landing on the word [WORD: "gone"] at 4.0 s.
Look: white ball head 0.48 m wide (#f4f3ef) with a drawn soft grey face, brick red #8c2f2a apron over a cream shirt, a chef cap (cylinder plus puffed sphere), black noodle limbs, ball hands, dark shoes, near-black ink outlines about 7 px. EEVEE, Standard view, soft cel shading (gamma 0.62), AO 0.35 m. Morning: sun 3.5 #ffe2b0 through a real window hole at 35 degrees making pane shapes on the floury floor; fill 360 W #c8d8ff; rim 320 W #e8f0ff; oven glow 80 W #ffa24a. Dense dressing: loaf racks, flour sacks, a scale, hanging pans, a chalkboard with invented prices, a calendar, a blurred foreground rolling pin.
Scene / Shots: a real 0.9 x 2.0 m door opening; the leaf swings open over 8 frames as he enters, starting 0.12 m behind it on frame 1. Framing 1 (0.0 s): wide 18 mm, f/5, eye 1.3 m high, door on the left third. He walks 1.6 m to the counter in 1.3 s (stride 0.34 m, bob 0.07 m, arms opposite legs, 0.45 m from furniture). Framing 2 lands at 3.95 s: MCU 32 mm, f/2.2, focus on his head, 18-frame in-out flight; the lens changes in the hold, not mid-flight.
Motion: hands up and wide (0.42 m out, 0.14 m forward, 0.8 m above the hips) with a 3-frame anticipation 4 frames before the word; a shocked take ON the word, brows over the hairline; creep 0.19 % per frame.
Words on screen: 1 to 3 word captions, heavy white sans 74 px, dark outline, 70 % height (82 % if wide).
Sound: door bang, quick footsteps, a soft whoosh under the flight, his shout lip-synced.
Checks: show 0.3 s, 2.0 s and 4.1 s first; the camera never ends inside the door leaf, arms never pass through the counter.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| Legs through chair seats in most seated shots; bodies "sunk" by hand offsets | Ray-find the seat top, hips ON it, knees 6 cm past the edge; contact check every render |
| Seated characters as tall as standing ones | Seats 0.30 to 0.36 m for 0.42 m legs (0.45 m lifts hips to standing height) |
| Sitter sank 40 cm into a cushion | `view_layer.update()` before rays or bounds in the script that built the seat |
| Faces read stamped and dead | 15 to 20 deg head yaw plus 3 to 6 deg roll in every shot |
| Faces grey under night light | 16 W shadowless cool point riding the head pivot, window side |
| Hair rendered salmon under a warm key | Darker bases: #2e180b, not #5c2c0f; #7a3f20, not #c4642a |
| Ink 0.4 to 6 mm thick on one squashed sphere | No object scale on outlined meshes: apply scale into the mesh |
| Outlines vanished on big objects, spiked on thin ones | 9 to 10 mm on parts over 2 m, ~2 % of width on props, none on thin strips, glass, glows |
| Light-power tweaks changed nothing | The cel lift compresses light: change bases and the key; fills down ~40 % so shapes survive |
| Shadows silently missing at full size | Shadow pool 1024 MB, decorative lights shadow off, search logs for "Shadow buffer full" |
| GI switched on for richer light did nothing | Materials end in Emission: GI off, AO inside the material |
| Nights unreadable on a phone | Blue-violet and bright: moon 2.2 to 4.2, fills 1600 to 5200 W, world 0.6 to 0.9 |
| Camera ended inside a door leaf, cabinet or head | Check camera spots against furniture and cast, not only walls; bend flights through a waypoint |
| A 358-degree spin smear mid-pan | Unwrap rotation keys across +-180 deg |
| Fast flights smeared to pure blur at shutter 0.5 | Shutter 0.3; 0.08 keyed only on whip frames |
| "The camera passes through him" | No long-to-wide lens blend during a blurred flight: change lens in a hold |
| Lines spoken during flights were lost | Land 0 to 3 frames before the word; 0.3 s hold minimum between flights |
| f/1.4 close-ups turned dense sets to mush | Never under f/1.9; f/2.4 in dressed sets |
| Framing maths from a 36 mm habit missed | Sensor is 24 mm VERTICAL; render, measure the head, correct aims 0.1 to 0.16 m |
| 8 to 10 Blenders on one 16 GB card: 90 s a frame | At most 4 Blender processes, including the MCP one |

### Ship check

- [ ] Cast lineup render looked at: every head near-white, brows above the hairline, glasses as open rings, no costume part inside a body.
- [ ] Each set's widest framing: no hole, no bare world colour, key light with a shape, no flat untextured area bigger than a sheet of paper.
- [ ] Contact check prints clean on every shot: no limb point more than 8 mm inside a solid, no sitter more than 5 cm above or 3.5 cm into a seat.
- [ ] Every framing arrives 0 to 3 frames before its word; no spoken beat during a flight; hold of at least 0.3 s between flights.
- [ ] Framings per 10 s between 4.5 and 5.5 (count / seconds x 10); median flight 16 to 20 authored frames.
- [ ] Every face the shot is about is readable, lit, turned 15 to 20 deg, and changes on its word.
- [ ] Quoted lines lip-synced from first word start to last word end; the mouth never shut mid-line.
- [ ] 4 to 6 consecutive frames checked at every walk, sit, gesture and flight: no smear, no spin, nothing through the lens.
- [ ] Log of every final render contains no "Traceback" and no "Shadow buffer full".
- [ ] Graded frames sampled every 20 frames: luminance ~111 to 151, saturation ~90 to 136, contrast ~44 to 66 (0 to 255), nights bright, colours not washed.
- [ ] Every shot boundary of the assembled film stepped frame by frame: dissolves 8 to 12 frames, no magenta or frozen pad frames.
- [ ] Captions: 1 to 3 words, 74 px, at 70 % (9:16) or 82 % (16:9) height, every caption on screen while its words are spoken.
- [ ] Mix about -14 LUFS, voice clear over SFX; final file 1080x1920 (or 1920x1080), 30 fps, length = last word + ~1.2 s.
- [ ] All names, signs and characters original; no logos, real people, stamp overlays or AI-voice notice; watched once at full speed.

---

## S09. Stick stories ("What if you..." silhouette stories)

Second-person "What if you..." stories: one extreme, numbered condition (a memory of every face, ninety extra minutes a day, nine lives) dropped into an ordinary life and told to "you" by a calm narrator, with side characters speaking their own lines. Every clause gets its own literal picture: black silhouette stick people with cream face shapes, coloured clothes and a crisp rim light, acting in flat-vector sets layered at real depths, plus hand close-ups, phone screens, maps, counters and statement pills, all inside a 2.0:1 letterbox with film grain. Good for explainers that need a story spine and for long-form (8 to 12 min) or shorts (45 to 90 s). Main aspect 16:9 letterboxed; 9:16 works with no bars. Two looks: **Story** (depth of field, grain, warm glows) and **Clean** (half the blur, no grain).

**Best route:** three.js (the style is a 2.5D cut-out theatre of flat cards under a long lens; three.js gives exact flat colours, real parallax and per-frame control of every face swap for free).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 16:9 frame with a 2.0:1 picture (black bars 60 px top and bottom at 1080); "scope" stretches 2.33:1 (bars 128 px, eased in over 4 frames, out over 5); 9:16 = no bars, faces and text kept in the centre 60 % column |
| Master resolution | 1920x1080 (picture 1920x960) or 1080x1920 |
| Frame rate | Animated on 1s at a 24 fps clock (all frame counts in this chapter are 24 fps frames, F = 1/24 s); delivered at 30 fps by sampling the 24 fps pose clock |
| Body | Flat black #0b080e, no outline; far-side limbs #2f2333 |
| Face features | Cream #fdefdb, no outline; tears #add9fb; tired under-eye arcs #68657f |
| Signature tops | Hero hoodie #2c64c9 (never changes); second hero #dd4336; teal accent #26c8be; scrubs #4fa6a0; shirt #e6e5ee; uniform #2f4f86 |
| Extras | Faceless silhouettes: day #2a263c, warm #332430, grey memory #6d6a74, night #1d1a2a |
| Rim light colours (one per place + mood) | warm #f8ba74, sunset #f5a85f, amber #e1995b, peach #e09a85, evening #de977c, salmon #dfa093, night #8dc6f2, cool #97cbf8, white #dfe6f5, grey #c9c6cf, pink #f0a0b8, green #9fe0b0 |
| UI palette | cream #fbefdd, cream2 #f4e2c3, amber #fad586, gold #d7a14d, gold line #d2a052, red #d83c34, mint #b4e3c4, steel #bfc7e1, ink #2f366b, paper #f7f2e7, label outline #4a2f2f, chosen fill #f7ac4f with text #391707 |
| Pill themes (border / text / fill) | fact #d2a052 / #f4e2c3 / rgba(28,21,21,.9); danger #c64746 / #f0ceca; success #66d48c / #d0f0dc; gadget #798ed5 / #d8dae9; predict #915877 / #dfd5df; neutral #eadfcd; navy fill rgba(51,57,81,.94) |
| Line weights | Bodies and props: no black outlines; clothes get a darker outline 0.022 head diameters (about 2 px in a medium shot); edges of props are darker tints of their own colour |
| Fonts | Open Sans ExtraBold (800) caps for every label, pill, counter and title; JetBrains Mono for terminals and CCTV; Kalam for handwriting (all open licence; any similar open-licence font) |
| Camera | Perspective "long lens" looking down -z at layered cards; vertical FOV over the picture by framing: ecu 52 deg, cu 46, mcu 38, ms 31, mls 26, ls 24, ws 22 (full-frame equivalents 25, 28, 35, 43, 52, 56, 62 mm); camera at the subject's head height, distance = picture height / 2 / tan(FOV/2); roll always 0 |
| Light | No 3D lighting: colour is painted. Each place has one key direction (default up-right, vector [0.35, 0.94]) that sets the rim offset and the clothes shade side; practicals (lamps, monitors, windows) are additive radial glows |
| Shadows | None indoors; soft dark ellipses under feet outdoors |
| Fog / depth | Depth of field instead of fog: background blur sigma at 1080 about 1 px in wides, 3 to 5 px in mediums, about 11 px behind close-ups; foreground cards 7 to 10 px |
| Post (Story / Clean) | bloom 0.18 at threshold 0.90 / 0.10 at 0.92; DOF amount 1.0 / 0.5; vignette 0.36 / 0.18 (multiply by 1 - v * (d/960)^1.6, d = px from centre at 1920 wide: 0.64 at the side edges, about 0.55 in the corners); grain 0.035 / 0 (mono, per pixel, new every frame, sd about 2.5/255); sharpen 0.05; chroma fringe 0 |
| Banned post | Lens flares, chromatic aberration, RGB glitch, VHS lines, motion blur, camera shake, Dutch angles |
| Shot length | About 25 pictures a minute (23 to 28); median 1.7 to 2.1 s, mean 2.2 to 2.6 s; 10 % under 1 s; nothing over about 5 s unless the camera travels or a graphic keeps building |
| Cuts | 93 % hard cuts; dissolve 12 frames for time or place jumps (3 to 6 a video); quick 4 frames for rapid inserts; flash for an impact or realisation; whiteout for a reset; black 16 frames for an act break and into the end card. No whips, no zoom transitions |

### Cast

**Figure build (unit D = head diameter; adult D = 0.318 m, adult height 5.35 D = 1.70 m).**

| Part | Adult (D) | Kid (D x 0.96) | Small, about 5 yrs (D x 0.94) |
|---|---|---|---|
| Head | perfect circle, 1.0 | 1.0 | 1.0 |
| Neck | 0.22 | 0.18 | 0.14 |
| Torso length | 1.72 | 1.23 | 1.12 |
| Torso width front / side | 0.52 / 0.30 | 0.44 / 0.27 | 0.40 / 0.26 |
| Thigh / shin / ankle | 0.85 / 1.46 / 0.10 | 0.67 / 1.00 / 0.08 | 0.50 / 0.72 / 0.06 |
| Upper arm / forearm | 0.92 / 0.87 | 0.70 / 0.66 | 0.56 / 0.52 |
| Limb thickness | 0.25 | 0.16 | 0.13 |
| Foot length / height | 0.58 / 0.20 | 0.42 / 0.16 | 0.36 / 0.14 |
| Sleeve width | 0.29 | 0.21 | 0.18 |

- Teen: the adult build at D x 0.9 (torso 1.67, neck 0.26). Elder: the adult body plus props (hat, glasses, moustache, coat).
- Derived heights (adult): hip pivot at 2.41 D (0.45 of the height), neck base 4.13 D, head centre 4.85 D. Seated: thighs level, shins vertical, feet flat; the seat height for that is about 0.456 m.
- Limbs are straight two-segment capsules hinged at elbow and knee; arms and forearms always at one clean angle; hands in wides and mediums are a black nub 1.08 x limb thickness, drawn over what they grip. Hand inserts (close-ups of hands) use a separate five-finger glove shape (#120d12 fill, #2e2432 inner lines, rim #e1b78d) framed so the hand fills 55 to 60 % of the picture.
- **Close-ups draw the head 1.3x** and sink it into the collar. Framings are measured on the drawn head (see Motion law).
- **Rim light**: a one-colour copy of the whole silhouette (body, clothes, hair, held prop) drawn directly behind the figure, shifted 0.06 D toward the key light, crisp, no blur. The place sets the colour; never change it without a visible light that motivates it.
- **Clothes**: flat fill + a shade tone (fill darkened about 25 %) on the side away from the light + the 0.022 D darker outline; long garments get 2 to 3 fold stripes. Identity rule: one saturated signature colour on the top plus at most 1 to 2 accessories (round glasses, a hair clip, a scarf, a cap). Same look in every shot.
- **Face** (front view, D units from head centre, +y up): eyes at x +-0.16, y -0.05; brows 0.18 above the eyes; mouth at y -0.30. In 3/4 view the features slide across the disc as decals on a sphere (x = 0.5 sin(yaw + phi)), the far eye narrows. Parts swap independently:
  - eyes: half-lid (the default, a cream half-disc 0.10 wide), dot (0.07 disc), big, ring (cream ring 0.12 outer), happy arcs (^ ^), closed, squeeze (> <), bars (| |)
  - brows: flat, raised, sad (inner ends up 15 deg), angry (inner ends down 20 deg), worried
  - mouths: line (0.14 wide, 0.025 thick), short, smile, big smile, smirk, grin, o (0.06), O (0.10 x 0.16 tall), frown, wavy, grimace
  - extras: tear drops and streams, two under-eye arcs (tired), sweat drop, glint, hearts
- Core expressions: neutral (half-lid + flat line, the default), bored, smile, happy (^ ^ + smile), laugh (^ ^ + O), smug, surprised (dot + small o), shock (ring eyes + tall O), scared (ring + worried brows + wavy), worried, nervous (+ sweat), sad (sad brows + frown), cry (grimace + tear stream), angry, determined, thinking (eyes up-side, one brow raised), tired (raised brows + under-eye arcs: only for real exhaustion, about 5 times in 30 minutes).
- Mouths move only on in-story dialogue lines; the narrated "you" keeps a closed mouth and acts with the face.
- How many: 4 to 7 named characters for an 8-minute story (each with one trait and one prop), 2 to 4 for a short; background people are faceless silhouettes, up to about 20 animated, dense frozen rows behind.
- Never: photos of real people, real faces, outlines on the black body, a second signature colour, a tired face as anyone's default, a lip-synced narrator.

### Stages

Every set is a stack of flat cards standing at depths (metres, +z toward camera, people at z = 0):

| Layer | z (m) | What |
|---|---|---|
| Sky card (exteriors) | -30 to -40 | gradient sky, moon, stars |
| Far layer | -12 to -25 | hills, tree line, skyline dots, tower with a lit window grid |
| View through windows | -5 to -8 | street, skyline, garden, painted and dimmer |
| Back wall | -3.5 | wall colour, wainscot band, ceiling band (14 to 25 % of the picture) |
| Wall-hung items | -3.45 | frames, clock, shelves, calendar |
| Furniture against the wall | -3.0 to -2.5 | counter, wardrobe, bed head, fridge |
| Mid floor | -1.5 to -0.5 | table, sofa, desk |
| People | 0 | the cast (feet on y = 0) |
| Foreground occluder (optional) | +1 to +3 | table edge, chair back, blurred shoulder of another person (over-the-shoulder head 0.4 to 0.6 of the picture height) |

- Parallax in a truck: the back wall moves 1.0x, mid props 1.2x, front props 1.35 to 1.4x the camera move. With a perspective camera at the framing distances above this happens by itself; do not fake it with per-layer offsets.
- **Two set families.** Room (about 70 % of story shots): a frontal box room seen from neck height, back wall filling the frame, floor line at about 70 % of the picture, a plank floor fanning to a vanishing point above the frame, thin side walls, 10 to 25 small props, muted palette (mean saturation 24 to 29 %), strong vignette, motivated light. Stage (the storybook variant): flat side-on rooms, no ceiling or side walls, one dominant hue per set (orange nap room, blue study), a wainscot band, a flat floor band with an elliptical sheen under the action, near-black silhouette furniture, spotlight cones, floating dust motes, saturation about 44 %.
- Moods of the same set (multiply wall and prop colours): day 1.0 (warm walls, cool sky in the window); dusk 0.7 (practicals on, violet to peach window); night 0.35 (grey-violet blue, all colour from practicals: lit doorway, monitor, lamp, moon); candle 0.2 (one warm pool); memory = grey-blue flashback; alarm = red wash. Every custom card takes the mood multiplier too, except lit things (signs, lit windows, screens) which stay full bright.
- Every outdoor place needs a horizon at the framing you use: a sky card plus a far layer. A medium in front of a wall with no sky reads as a flat green or grey slab.
- A story uses 3 to 4 recurring "home" places for about half its time, plus 20 to 35 one-shot places for 1 to 3 s montage beats. The same place looks identical in every shot (build it once as a function).
- Scale: a door opening 1.85 m, a dining chair seat 0.45 m, a desk top 0.75 m, a mug 0.10 m tall, a room back wall 7 to 9 m wide in a full wide.
- Close-ups show the same room behind, blurred, often with a sharp foreground strip at the bottom. A plain soft-gradient backdrop is allowed only for deliberate close-ups.

**HUD, maps and graphics rules**

- Corner HUD, one element per corner: top-left = chapter or time label OR the "+" icon; top-right = checklist OR countdown (timer or ring) OR the "-" icon; bottom-right = the running counter OR a clock; bottom-left = the "later" caption OR a stat box. Pills go top-centre or bottom-centre, never over a face; everything stays inside the picture (never on the bars).
- One look per running device: the counter that runs the whole video (lives, seconds left, money) is ONE kind with one position, decided before any shot is built. Full-frame graphics hide it.
- Sizes (design px of 1920x1080): pill height 100 with cap height 47 (small pill 60 / 28); rows stack at 1.35 x pill height; corner label caps 43 px; "later" caption 28 px, tracking 0.25, colour #d2c7bc, 110 px from the side edge; stat box value 53 px; running counter 26 px caps, 89 px in from the side and 57 px in from the bar, cream #f9eadd with a soft dark halo; big centred count 109 px; countdown ring stroke 0.13 x radius, arc #5aa9ff, red #ff5a4e from 5 down, number 0.5 x radius; typed text 40 px at 24 characters a second.
- Entrances: pop (opacity 0.35 to 1, scale 1.08 to 1 over 3 frames); labels and titles fade in 4 frames; list items 5 frames; lines and routes draw on in 8 to 12 frames; counts ease to their value (money 20 frames ease-out, counters 37 frames). An element tied to a word starts 0 to 3 frames before it; exits are hard cuts; text holds at least 1.5 s after it settles.
- Counts start on their trigger, so start them their length BEFORE the spoken number ends if they must land on it.
- Maps (full-frame graphics, held 4 to 10 s across 1 to 3 sentences): world map from a public-domain Natural Earth outline, one-colour line art on a near-black navy (#0f1220 board, gold #d7a14d lines, or steel #bfc7e1, or a dot grid); pins pop on their words; leader lines draw to a place in 12 frames; routes draw in 9 frames with a slight bend; push into a region x2.6 in 8 frames. City grid: red lines on black, 72 px cells, dots at crossings, small square icons, a route drawn dashed. Floor plan: amber line art on black, exits marked with a red X, a path drawn on. Diagram: blueprint line drawings drawing on in about 13 frames on navy. Terminal: navy board, JetBrains Mono caps 88 px, one character a frame, block cursor blinking 9 frames off / 14 on. Over a long graphic the camera tours: 0.5 to 2.5 s pans or zooms with 0.5 to 1.5 s holds.
- Statement pills: dark capsule, thin coloured border, cream caps; gold = fact, red = danger, green = success, blue = gadget, violet = prediction, amber fill = the chosen option. Prediction tags pin to the thing ("UMBRELLA 97%").
- No rubber stamps, verdict plaques or boxed red words slammed onto the picture; show the fact as an object, a pill, a counter or a marker ring. Every name, brand, sign and logo is invented.

### Motion law

- Pose to pose on 1s: 75 to 87 % of frames are near-still. Moves are short (arm gestures 2 to 6 frames, a stand-up 11, a hug wrap 4 to 5, a body turn 1), quad or cubic in-out, no overshoot, no smears, almost no anticipation; only hair follows through.
- Gestures (in / hold / out, frames): point 5 / 28 / 5 (accelerating in, hard stop); cheer 6 / 28 / 5; hands on head 2 / 18 / 7 (a snap); arms crossed 8 in; wave 5 / 24 / 5 with the forearm swinging every 2 to 3 frames; clap one every 3 frames; laugh snaps 30 to 40 deg forward in 2 to 3 frames then a 6-frame bob; drink 13 up / 16 to 20 hold / 4 to 10 down with eyes closed; fist pump 3 down / 3 up.
- Land every gesture 2 to 5 frames BEFORE its stressed word; swap the face ON the word (or 1 to 2 frames before). Never start a release in the last 6 frames of a shot: end it 7+ frames before the cut or hold it through.
- Face swaps inside a shot crossfade only the changing parts over 3 frames (brows, arcs and tears never pop); at a cut they are instant; a slow mood shift blends over 3 to 8 frames. Blinks every 3.5 to 4 s (+-1 s), 3 frames closed, never on a stressed word. Reactions come 12 to 24 frames after the other person's line. Dialogue lip-sync: an O ring that peaks once per syllable (5 to 8 frames), opens 1 to 2 frames before the word.
- Body turns are one-frame swaps between front, 3/4, profile, 3/4 back, back. Never tween a turn. Surprise is a face swap, never a jolt.
- Idles, never in sync: still (frozen plus blinks, the most common and every listener), sway (60 to 80 frame period, 1 to 2 % of height), breathe (36 to 40 frames, about 10 % of a head, for emotional close-ups). While one person gestures, everyone else freezes.
- Walks (frames per step): brisk 5 (arms +35 / -23 deg), medium 7.5, normal 8.7 (stride 0.27 of the height, arms +-12 deg), slow and sad 10, kid 5.8, kid run 4.2, jog 4.5, run 3.5 (lean 15 to 20 deg, elbows 90 deg). Feet planted with 0 px slide; body lowest at contact; start eases in over 5 to 6 frames, stop over 4 to 7 with a small dip. Two walkers never share a step period (x0.92 / x1.08).
- People start seated or lying when the shot is about sitting or lying; only show the sit when the clause's action IS the sit (a 6-frame drop and bounce). Contact is exact (0 gap); a gesture toward a person stops 0.3 heads short; a hand-off jumps hands in 2 frames.
- Camera (24 fps frames): close-ups and inserts never move. Wides and mediums get the nudge: wait 4 frames after the cut, zoom 1.00 to 1.03 over 40 frames quad in-out, full stop at least 8 frames before the cut. Others: nudge-out 1.00 to 0.975 over 12 to 20 frames; big push +15 to 20 % over about 3 s sine (emotional holds); threat +35 to 50 % over 2 to 4 s; step push +4.5 % in 34 frames at each new dialogue line; truck or pan 26 to 46 frames quad in-out, locked on a walker; punch +32 % over 18 frames on a word (about 2 a video); crash x1.5 in 10 frames from the cut (1 to 2 a video); pull reveal x0.37 over 11 frames quad-out; push into a window or screen x4 over 85 frames then cut to inside.
- Framings by drawn head size: ecu head 0.80 to 0.85 of the picture height; cu head 0.37 (top of head at 26 %, centred at x 0.42 to 0.58, eyes just above the middle, chest cut by the bottom bar); ms head 0.21 (top at 31 %); ws head 0.10 (top at 43 %). Close-ups are centred, not on thirds. Two-shot: heads at x 0.41 and 0.60, same size, facing each other. Staggered two-shot: far head at x 0.28, near head at 0.79 and 1.3 to 1.5x bigger. In a room wide, standing feet sit at about 82 % of the frame height, the floor line at about 73 %.
- Banned: rack focus (rare at most), camera shake, roll, whips, zoom transitions, everyone moving at once, a camera creep on a close-up.

### Words on screen

- Burned captions are OFF by default in this style (the pictures carry the words: pills, labels, counters). If the user wants them: Open Sans 800, 46 px at 1920x1080 (64 px on 9:16, my own scaling), cream #fbefdd fill, outline #1a1210 at 0.16 x size, centred at 86 % of the frame height (inside the bottom bar edge it sits just above the picture's bottom), 4 words per caption, no highlight word. On 9:16 move them to 72 % so they clear the lower UI.
- Every spoken number appears on screen in its shot, in digits, landing on its word ("seventy" -> 70).
- Title: "WHAT IF YOU ..." in two lines of Open Sans 800 caps, cream with an amber second line or a soft glow, centred over a striking frozen wide, a boom under it; lands by 12 to 30 s.
- Time and place labels in a corner (never full screen): "TUESDAY - 8:14 A.M." (write a plain hyphen or a middle dot).
- End card (8 to 11 s): the cast in a ring of light on a night background, the question in cream + amber caps.
- Graphics text: caps, wide tracking on small labels, spelled right, invented names only.

### Sound

- Narrator: calm, low, close, deadpan on jokes, slower and quieter on emotional beats; fast inside a sentence (185 to 200 wpm) with about 0.75 s between sentences and real silences, so the whole video runs at about 100 wpm. Voice only 30 to 40 % of the runtime. Character voices are level-matched to the narrator.
- Effects on VISIBLE events only, 15 to 25 a minute (35+ in action runs), at least 0.4 s apart: a high tick (2.3 to 3.3 kHz, 30 to 60 ms) on every pill, tag, label, counter step and HUD pop (use the tools' `blip` or `tick`); `whoosh` on scene-changing cuts that fall in a pause; `click`, `pop`, `thud` on hand actions in inserts; footsteps on walks; a deep boom with a 1.2 to 1.8 s `riser` before it on reveals, the title and act changes (10 to 20 a video); `ding` for notifications. Other sounds (doors, rain, crowd, heart monitor) from CC0 files in the project's assets.
- Music: soft, melodic, mid-tempo, no strong beat, mellow (little above 6 kHz), near-mono; one cue per story section (playful, warm, tense, mystery); the bare music sits about 19 dB under the voice, music plus effects about 15 dB under it, never closer than 14 dB. Almost no ducking (under 1 dB). Drop to silence 1 to 3 times (5 to 20 s) at the darkest or most shocking moment; swell into montages, the reunion and the sequel hook. A room tone runs under everything about 30 dB below the voice; pauses are never dead silent.
- Loudness: the reference mixes measured -15 LUFS integrated, true peak -1.5 to -1.8 dBTP; the shared mix (K5) lands about -14 LUFS, which is fine.

**The script ("What if you..." structure).** Premise: "What if you..." + ONE extreme, quantified condition applied to an ordinary life. Spine: the power isolates you, a loved one is hurt by something the power could not foresee, you use the power for someone else, the missing spark returns; then a twist or sequel hook and one question to the viewer.

| # | Beat | 8:00 version | Words | 90 s version (my scaling) |
|---|---|---|---|---|
| 1 | Hook: 6 to 8 concrete fragments of the condition in daily life, deadpan punchline | 0:00-0:20 | 40 | 0:00-0:08 |
| 2 | Fact frame + premise: a real number, then the extreme number; title | 0:20-0:35 | 25 | 0:08-0:14 |
| 3 | Rules + world; 2 tiny dialogue exchanges; the HUD counter appears | 0:35-1:15 | 85 | 0:14-0:24 |
| 4 | "Plus," montage of fun consequences, + icon, prediction tags | 1:15-2:20 | 140 | 0:24-0:36 |
| 5 | "Minus," / "The catch?": one real science fact, an analogy, - icon | 2:20-3:20 | 120 | 0:36-0:46 |
| 6 | Heart: the loved one's small sacrifices | 3:20-3:55 | 60 | 0:46-0:52 |
| 7 | Inciting hit on the loved one, mostly dialogue; music drops | 3:55-4:35 | 80 | 0:52-1:00 |
| 8 | Low point + moral choice (two option pills) | 4:35-5:05 | 50 | 1:00-1:05 |
| 9 | Action: the power used outward; maps, timer, scope bars | 5:05-6:15 | 110 | 1:05-1:17 |
| 10 | Payoff + twist; news chyron, counter montage | 6:15-6:55 | 60 | 1:17-1:23 |
| 11 | Resolution: warm wide, a callback paid | 6:55-7:30 | 70 | 1:23-1:27 |
| 12 | Sequel hook + the question + comment ask over the end card | 7:30-8:00 | 40 | 1:27-1:30 |

- Words: 850 (+-50) for 8:00 (about 600 narrator + 250 dialogue) plus about 115 s of written silences; a 90 s short is about 150 to 170 words. Mean sentence 5.3 words, 30 % are 1 to 3 words, hard cap 17. 10 to 15 questions, most answered at once ("Your test scores? Always 100."). 2 to 4 concrete, oddly specific numbers a minute.
- Second person, present tense ("You close your fist. Everything stops."). The hero has a short name only other characters say. Side characters: 1 to 2 syllable invented names, each with one trait and one prop.
- File format: one sentence per line; `[Name] line` = a character speaks (tag never spoken); `(beat 2s)` = a real silence of that length (31 to 33 short beats of 2 to 4 s per 8 minutes, 2 to 3 long ones of 8 to 14 s at climaxes, a 3 s tail on the end card). Numbers are written as words for the voice and shown as digits on screen.
- Devices: one running counter; prediction tags with percentages; corner time and place labels; Plus / Minus / The catch? / The price? sections; plant and payoff callbacks (at least 3, the strongest in the last 20 %); one news chyron; phone UI for every message; one real fact per section; one side character with a catchphrase; the end question (12 to 21 words, starting 8 to 11 s before the end).
- Storyboard before code: one row per shot with the spoken words, type, literal picture, place + framing, who does what on which word, faces, graphic and its word, camera, transition, sound. Picture mix per 100 shots: 32 inserts (hands, props, screens), 23 face close-ups, 15 one-person acting, 8 two-person, 8 wides, 8 full-frame graphics, 3 title cards, 2 split screens. Word-free shots are 22 to 45 % of all shots. Hook: 7 to 11 shots in the first 15 s.
- Never: self-harm, real people, real brands or channels, any notice that the voice is synthetic.

### Route 0: the shipped engine

This style ships with its own engine: `stickstory` (runtime in `engines/stickstory/` of the engines folder, its own skill folder in `engine-skills/stickstory-videos/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in this file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new stickstory my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `stickstory` (runs on the host page: `engine.mjs frame / sheet / check / render` all work). Sample:
`samples/stickstory` (a kitchen wide with a time label and a pill, a walk in, a close-up with a face change).

**project.json settings that matter**
- `format`: `landscape` (default, 1920 x 1080, letterboxed to 2.0:1) or `vertical` (1080 x 1920, no letterbox).
  Only the exact word `vertical` gives 9:16: `portrait` comes out landscape.
- `look`: `story` (default: soft depth of field, warm practical glows, film grain, vignette) or `clean` (flatter, no grain).
- Optional: `letterbox: false` (never, in this style), `captions` (off by default; on, size, y, words), `post` (bloom,
  threshold, dof, vignette, grain, sharpen), `camera.drift`, `transitions.duration`, `quality`, `brand.color`,
  `hud.items` (the persistent counter), `characters.main` / `characters.custom` (own looks).
- The engine animates on 1s at 24 fps (`const F = 1 / 24` in scenes) and exports at 30 fps.

**Read first (paths in the pack)**
1. `engine-skills/stickstory-videos/references/engine_api.md` (shot, S.place, S.char + the Actor timeline, camera framings,
   overlays: S.label, S.pill, S.counter, S.tag; S.info, S.fx, hand inserts; section 17 lists the examples that ran)
2. `engine-skills/stickstory-videos/references/catalog.md` (44 places with their spots and cams, cast, poses, faces, props)
3. `engine-skills/stickstory-videos/PITFALLS.md`, then `references/storyboard.md`, `references/motion.md`, `references/style.md`

**Scene shape:** `shot({ say: 'first words', build(S) {...; return st} })`; the cut lands 2 frames before the words.
Places hand out named spots (`'door'`, `'chair1'`) and cameras (`P.cam.wide`, `P.cam.full`).

**App-only steps in the skill docs, and what to use instead**
- `check_preview`, `render_frames`, motion frames: `engine.mjs frame <dir> --t <s> --scale 0.5` and `sheet`;
  frames 1/24 s apart for a strip. `list_shots`: `engine.mjs info <dir>`.
- The "narration tool" (every word with its time): read `audio/timeline.json` (from `captions.mjs` + `engine.mjs timeline`).
- `check_layout`: `node TOOLS/engine.mjs check <dir> --layout` runs the engine's own layout pass and prints its findings
  (cut-off text, overlaps, hidden faces and so on). Still look at a still of every shot.
- Sound events: `node TOOLS/engine.mjs events <dir>` writes what the scenes scheduled to `out/events.json` and a draft
  `cues.engine.json` already mapped to the built-in sounds of `mix.mjs`; review it, then use it as `cues.json`.
- Sound (`S.sfx`, `audio/beds.json`, `scripts/sound_design.py`): the app runs that pass. Use `window.suite.events()` for
  the scheduled sfx, write a `cues.json` for `mix.mjs` (built-in pop click tick blip ding thud whoosh riser; map door to
  thud, swish to whoosh) and add a quiet `--music` bed if wanted.
- Crew parts and Ultraedit: not needed for one person; one scene file per chapter.

**Limits hit**
- `a.walk('entry')` in the kitchen walked the hero out of the frame; walking to another person (`you.walk(pip, t)`)
  stops 2.4 heads short and stays in the wide.
- `S.stamp` and stamp options exist in the engine but are banned by the style.
- `--verbose` lists `fonts/orbitron.woff2` and `fonts/share-tech-mono.woff2` as missing: the host only probes them. Harmless.

### Route A: three.js

1. `node TOOLS/new.mjs what-if-faces --size 1920x1080 --fps 30 --dur 90` (9:16: `--size 1080x1920`). Write the script, record or generate the voice into `audio/voice.wav`, then `node TOOLS/captions.mjs what-if-faces --audio audio/voice.wav --script script.txt --max-words 4` to get `words.json` (word times drive every cut and gesture; you need it even with captions off).
2. Write the storyboard as a JS array in `shots.js`: `{ from: 'first words', t0, t1, place, framing, build }`. Resolve each `from` to a time with `words.json` (search after the previous shot's words so repeated phrases do not land early). Cut 2 to 6 frames (24 fps) before the first word.
3. Renderer: `WebGLRenderer({ canvas: film, antialias: true })`, `setPixelRatio(1)`, size = FILM size, `outputColorSpace = SRGBColorSpace`, `toneMapping = NoToneMapping` (flat hex colours must come out exact). Render the scene into a `WebGLRenderTarget` with `samples: 4`, then one full-screen post pass (bloom, vignette, grain), then a 2D overlay canvas on top for letterbox, HUD and text.
4. Materials: `MeshBasicMaterial` everywhere (no lights in the scene), `depthWrite: true` for opaque cards; each figure's parts get z steps of 0.0005 m inside the figure (back hair, far arm, legs, torso, garment, neck, head, face, front hair, hat, near arm) so they never z-fight. Practical glows: a `CanvasTexture` radial gradient on a plane with `AdditiveBlending`.
5. Time: `const tq = Math.floor(t * 24 + 1e-6) / 24;` drives every pose, face, gesture and count (on 1s at 24). Camera nudges may use continuous `t`. All randomness from a seeded PRNG keyed by shot and frame.
6. Camera: `PerspectiveCamera`, FOV from the framing table, but widen it to cover the full 1080 frame including bars: `fovFull = 2 * atan(tan(fov/2) * 1080/960)`. Place it at the subject's head height (y), at z = subject z + picture height / 2 / tan(fov/2); look straight down -z. Nudge = dolly toward the subject by 3 % of that distance.
7. Sets: build each place as a function returning a `Group` of cards at the z table depths. Paint wall, floor, window views and big props into `CanvasTexture`s at build time; the DOF is baked per shot: when a shot starts, repaint each layer texture with `ctx.filter = 'blur(Npx)'` where N comes from the framing and the layer's distance (snippet 3). Exteriors always include a sky card at z -35 and a far layer.
8. Cast: build the figure from the table (snippet 1): flattened `CapsuleGeometry` limbs, `CircleGeometry` head, rounded-rect torso, clothes as shapes with an outline copy 0.022 D larger behind. Build the rim twin from the same function in the rim colour, offset 0.06 D toward the light and 0.002 m behind; pose both with the same pose call every frame.
9. Faces: draw the face parts on a 256x256 `CanvasTexture` per character per frame where the face changes (cache by expression + blink + mouth-open); the face plane sits 0.001 m in front of the head disc; scale 1.3x in close-ups.
10. Post pass (snippet 2) order: bloom (threshold 0.90, add 0.18 of a 1/4-size blurred bright pass) -> vignette multiply -> grain -> composite overlay canvas. Clean look: bloom 0.10 at 0.92, DOF halved, vignette 0.18, grain 0.
11. Overlay canvas (2D, same size, absolutely positioned over `#film`): letterbox bars (60 px, or 128 px in scope stretches, eased 4 in / 5 out), pills, tags, labels, counters, ring, maps and the optional captions, all drawn from `t`. Load fonts with `FontFace` into `window.FILM.ready`.
12. Check: `node TOOLS/preview.mjs what-if-faces --t 2.0` on the first shot, then `--sheet 12`. Fix, then mix (`node TOOLS/mix.mjs what-if-faces --voice audio/voice.wav --music audio/music.mp3 --cues cues.json`, with `blip`, `whoosh`, `pop`, `click`, `thud`, `riser`, `ding` cues on visible events) and `node TOOLS/render.mjs what-if-faces --audio out/mix.m4a`. Draft first with `--scale 0.5`.

Snippet 1, a stick figure with its rim twin (my own code):

```js
import * as THREE from 'three';
const D = 1.70 / 5.35, u = k => k * D;                     // head diameter in metres
const flat = c => new THREE.MeshBasicMaterial({ color: c });
function limb(len, w, mat, z) {                           // capsule hanging down from its pivot
  const g = new THREE.CapsuleGeometry(w / 2, Math.max(0.001, len - w), 4, 12);
  g.translate(0, -len / 2 + w / 2, 0);
  const m = new THREE.Mesh(g, mat); m.scale.z = 0.01; m.position.z = z; return m;
}
export function stick(color) {                             // color: '#0b080e' or a rim colour
  const m = flat(color), far = color === '#0b080e' ? flat('#2f2333') : m;
  const root = new THREE.Group(), hip = new THREE.Group(); hip.position.y = u(2.41); root.add(hip);
  const J = { hip };
  for (const [s, mat, z] of [[1, far, 0.003], [-1, m, 0.007]]) {   // far leg, near leg
    const th = new THREE.Group(); th.position.x = s * u(0.13); hip.add(th); th.add(limb(u(0.85), u(0.25), mat, z));
    const sh = new THREE.Group(); sh.position.y = -u(0.85); th.add(sh); sh.add(limb(u(1.56), u(0.25), mat, z));
    J[s > 0 ? 'thighF' : 'thighN'] = th; J[s > 0 ? 'shinF' : 'shinN'] = sh;
  }
  const torso = new THREE.Mesh(new THREE.PlaneGeometry(u(0.52), u(1.80)), m);
  torso.position.set(0, u(0.86), 0.010); hip.add(torso);
  const head = new THREE.Mesh(new THREE.CircleGeometry(D / 2, 48), m);
  head.position.set(0, u(1.72 + 0.22 + 0.5), 0.016); hip.add(head); J.head = head;
  // arms: shoulder pivots at y = u(1.62), x = +-u(0.26); upper u(0.92), fore u(0.87), same limb() calls
  return { root, J };
}
// rim twin: const rim = stick('#f8ba74'); rim.root.position.set(dx * u(0.06), dy * u(0.06), -0.002)
// relative to the black figure, with [dx, dy] = the place's light direction; pose(fig.J, p) and pose(rim.J, p) every frame.
```

Snippet 2, the final pass (vignette formula and grain from the Fingerprint):

```js
const post = new THREE.ShaderMaterial({
  uniforms: { tScene: { value: null }, tBloom: { value: null }, bloom: { value: 0.18 },
              vig: { value: 0.36 }, grain: { value: 0.035 }, frame: { value: 0 }, aspect: { value: 16 / 9 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  fragmentShader: `uniform sampler2D tScene, tBloom; uniform float bloom, vig, grain, frame, aspect; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + frame * 13.7) * 43758.5453); }
    void main(){
      vec3 c = texture2D(tScene, vUv).rgb + texture2D(tBloom, vUv).rgb * bloom;
      vec2 d = (vUv - .5) * vec2(1920., 1920. / aspect);
      c *= max(0., 1. - vig * pow(length(d) / 960., 1.6));
      float l = dot(c, vec3(.299, .587, .114));
      c += (h(gl_FragCoord.xy) - .5) * grain * (1. - l * .5);
      gl_FragColor = vec4(c, 1.); }` });
// frame = Math.floor(t * 30): new grain every delivered frame, same grain for the same t.
```

Snippet 3, per-shot depth blur baked into layer textures:

```js
// sigma at 1080 px: background 1 (ws), 3-5 (ms), 11 (cu); foreground cards 7-10. Clean look: half.
function sigmaFor(framing, layerZ, look) {
  const base = { ecu: 14, cu: 11, mcu: 7, ms: 4, mls: 2, ls: 1.5, ws: 1 }[framing] ?? 1;
  const k = layerZ > 0.5 ? Math.min(10, base * 0.9 + 3) : base * Math.min(1, Math.abs(layerZ) / 3.5);
  return k * (look === 'clean' ? 0.5 : 1) * (FILM.height / 1080);
}
function paintLayer(layer, sigma) {               // layer = { canvas, tex, draw(ctx) }
  const ctx = layer.canvas.getContext('2d');
  ctx.clearRect(0, 0, layer.canvas.width, layer.canvas.height);
  ctx.filter = sigma > 0.3 ? `blur(${sigma.toFixed(1)}px)` : 'none';
  layer.draw(ctx); ctx.filter = 'none'; layer.tex.needsUpdate = true;
}
// call paintLayer for each layer only when the shot index changes (cache the last index), never per frame.
```

### Route B: Blender MCP

Blender can do this look, but it fights it: every card, face swap and pill must be scripted, flat colours need the Standard transform, and the HUD layer is easier outside Blender. Shortest workable recipe:

1. Scene: `scene.render.engine = 'BLENDER_EEVEE_NEXT'` (named `BLENDER_EEVEE` in some versions: check the name in your version), resolution 1920x1080 (or 1080x1920), fps 24 for animation, `film_transparent = False`. Colour management: view transform **Standard**, look None, exposure 0, gamma 1 (AgX or Filmic would shift the exact hex colours). World colour #000000, strength 0.
2. Units: 1 Blender unit = 1 m; people at y = 0 plane in Blender's terms means: put every card on the XZ plane facing -Y, depth along Y (Blender's camera looks down its -Z; rotate it 90 deg on X so it looks along +Y). Back wall at Y = +3.5, foreground at Y = -1 to -3.
3. Materials: one Emission shader per colour (strength 1.0) through a Mix with Transparent BSDF for alpha images, or simply Emission into the output; no lamps needed. Image layers (set paintings) as planes: `Import Images as Planes` add-on or a plane with an Image Texture node, Interpolation Closest for small art, Linear otherwise.
4. Figures: build from bevelled boxes scaled flat (Y thickness 0.003) or 2D curves with fill mode Both: head = Bezier circle radius 0.159, limbs = rounded rectangles 0.0795 wide (0.25 D) at the lengths in the Cast table, parented to empties at hip, knee, shoulder, elbow. Rim twin: duplicate the hierarchy with a rim-colour emission material, offset 0.019 m (0.06 D) toward the light and 0.002 m behind. Faces: an image texture per expression on a plane in front of the head, swapped with keyframed node mute or by keying the Image Texture's image via drivers; simpler: one plane per expression, keyframe `hide_render` with CONSTANT interpolation.
5. Animate on 1s: set every keyframe's interpolation to CONSTANT for face swaps and turns, BEZIER with auto-clamped handles for 2 to 6 frame moves; no overshoot.
6. Camera: `cam.data.sensor_fit = 'VERTICAL'`, `sensor_height = 24`, and lens by framing for a full 1080 frame: ws 55 mm, ls 50, mls 46, ms 38, mcu 31, cu 25, ecu 22 (the picture-only values in the Fingerprint divided by 1.125). Clip start 0.05, end 300. Depth of field on, focus object = the subject's head empty; starting f-stops: ws 16, ms 5.6, cu 1.4 (scale-dependent; tune on a test frame until the back wall blur matches sigma about 11 px in a close-up).
7. Bloom: EEVEE Legacy has a Bloom checkbox (threshold 0.9, intensity 0.05); EEVEE Next removed it, use the compositor Glare node (type Bloom or Fog Glow, threshold 0.9, mix -0.8). Vignette: compositor Ellipse Mask (width 1.1, height 1.1) -> Blur 200 px -> Mix Multiply factor 0.36 over the image. Letterbox: a Box Mask 1920x960 centred, Mix to black.
8. Grain: easier at encode time (K6) with ffmpeg `noise=alls=4:allf=t` (about sd 2.5/255) on the Story look; none on Clean.
9. Render a PNG sequence at 24 fps, convert to 30 fps at encode (K6), build the HUD, pills and maps as an overlay page (K4 overlay method) and composite, then `node TOOLS/mix.mjs <project> --voice audio/voice.wav --music audio/music.mp3 --cues cues.json --mux out/blender.mp4`.

```python
import bpy
s = bpy.context.scene
s.render.resolution_x, s.render.resolution_y, s.render.fps = 1920, 1080, 24
s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'
def flat_mat(name, hexcol):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    e = nt.nodes.new('ShaderNodeEmission'); o = nt.nodes.new('ShaderNodeOutputMaterial')
    r, g, b = (int(hexcol[i:i+2], 16) / 255 for i in (1, 3, 5))
    e.inputs['Color'].default_value = (r ** 2.2, g ** 2.2, b ** 2.2, 1)   # sRGB hex to linear (approx.)
    nt.links.new(e.outputs['Emission'], o.inputs['Surface']); return m
BODY, RIM = flat_mat('body', '#0b080e'), flat_mat('rim_warm', '#f8ba74')
cam = bpy.data.objects['Camera']; cam.name = 'CAM_main'
cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 24; cam.data.lens = 38   # ms
cam.data.dof.use_dof = True; cam.data.dof.aperture_fstop = 5.6
```

### Which route when

three.js is the better route for this style: flat exact colours with no lighting, hundreds of short shots driven from word times, per-frame face part swaps, the HUD and maps drawn in the same page, and one command to render. Pick Blender only if you already have the sets as Blender scenes or want true 3D props (a vehicle, a building) inside the cut-out world; even then keep the HUD, pills and maps in the overlay page.

### Shot cards

#### P37 What-if face memory film
- Makes: a complete 90 s letterboxed "What if you..." story with stick silhouettes, a running counter, a map and an end card
- Route: three.js
- Settings: 1920x1080, 30 fps (poses on a 24 fps clock), 90 s, picture 2.0:1, Story look, grain 0.035, vignette 0.36

~~~text
Make a 90 second "What if you..." stick story about [PREMISE: you remember every face you have ever seen, 41,000 of them].
Look: 1920x1080 with black letterbox bars of 60 px (picture 2.0:1). Black silhouette stick people (#0b080e, round head, capsule limbs 0.25 head-diameters thick, adults 5.35 heads tall), cream face shapes (#fdefdb), one signature colour each (hero in a #2c64c9 hoodie, sister Nell in a #dd4336 jacket with a #26c8be hair clip). Every person has a crisp rim light copy offset 0.06 head-diameters toward the light, colour from the place (warm #f8ba74 indoors, #8dc6f2 at night). Flat-vector rooms at real depths: back wall at z -3.5 m, furniture, people at z 0, blurred foreground strips at z +1 to +3. Story look: bloom 0.18, vignette 0.36, mono grain 0.035, background blur about 11 px behind close-ups, 1 px in wides. No outlines on bodies, no flares, no shake.
Scene / Shots: follow the 12-beat "What if" sheet squeezed into 90 s: hook fragments by 8 s, the title "WHAT IF YOU REMEMBERED / EVERY FACE?" by 14 s, a running counter bottom-right "FACES: 41,000" that ticks on its words, a "Plus," montage, a "The catch?" section with a - icon, the sister's problem, a full-frame world map (gold #d7a14d lines on #0f1220) with a route drawing on in 9 frames, the payoff, an 8 s end card asking the viewer a question. About 25 pictures a minute, median shot 1.9 s, one picture per clause, every spoken number shown in digits.
Motion: pose to pose, gestures 2 to 6 frames then dead holds, landing 3 frames before the stressed word; faces swap on the word; turns in one frame; close-ups never move; wides get a 3 % nudge over 40 frames.
Words on screen: Open Sans ExtraBold caps pills (100 px tall, gold border #d2a052), corner time labels, no burned captions.
Sound: calm low narrator, 15 to 25 effects a minute on visible events (blips on pills, whooshes on place cuts, a riser into a boom on the title), soft music about 19 dB under the voice, one silence at the low point.
Checks: show me one test frame at 2.0 s and a 12-frame sheet before the full render.
~~~

#### P38 Breakfast inserts with counter
- Makes: a 6 s run of three hand inserts and one reaction close-up, with a counter landing on a spoken number
- Route: three.js
- Settings: 1920x1080, 30 fps, 6 s, picture 2.0:1, Story look, kitchen in day mood, counter bottom-right

~~~text
Make a 6 second stick-story sequence in a kitchen for the line [LINE: "Your toast lands butter side up. Every time. Ninety-one days in a row."].
Look: 1920x1080, black letterbox bars 60 px. Flat-vector kitchen in day mood: green cabinets #6f8f7a, cream wall #e9dcc4, a window with a cool sky, a pendant lamp glow (additive, warm #f8ba74). Hand inserts use a black five-finger glove hand (#120d12 with #2e2432 inner lines and a #e1b78d rim) in a #2c64c9 hoodie sleeve, filling 55 to 60 % of the picture, the room behind blurred about 11 px. Grain 0.035, vignette 0.36.
Scene / Shots: (1) 0.0-1.6 s top-down insert on a wooden table: a slice of toast drops into frame and lands butter up, a tiny bounce of 3 frames. (2) 1.6-3.0 s insert: the glove hand picks the toast up, reach 5 frames ease-out, contact on the word "Every". (3) 3.0-4.6 s insert: a wall calendar page with 91 small squares, a red marker ring #c02a2a drawing on around the last one in 10 frames. (4) 4.6-6.0 s centred close-up of the hero (head 0.37 of the picture height, drawn 1.3x), face swapping from neutral to a deadpan half-lid stare on "row".
Motion: hard cuts 2 frames before each phrase, inserts and close-ups completely still camera, the toast drop on constant acceleration.
Words on screen: a counter bottom-right "BUTTER UP: 91" in cream #f9eadd caps 26 px with a soft dark halo, counting from 0 so it LANDS on the word "Ninety-one" (start it 20 frames earlier, ease-out); a small gold-bordered pill "100%" pops (3 frames, scale 1.08 to 1) on "Every time".
Sound: a soft thud on the landing, a tick on the counter's last step, a blip on the pill, room tone under it.
Checks: show me frames at 0.8 s, 3.9 s and 5.5 s before rendering.
~~~

#### P39 Route across the map
- Makes: an 8 s full-frame world-map graphic with pins, a drawn route, a distance pill and a cut to the hero's face
- Route: three.js
- Settings: 1920x1080, 30 fps, 8 s, picture 2.0:1, Clean look on the map, Story look on the close-up

~~~text
Make an 8 second stick-story map sequence for the line [LINE: "Your aunt Tova is stuck in a port town eleven hundred kilometres away, and the last ferry leaves in forty minutes."].
Look: 1920x1080 with 60 px letterbox bars. Full-frame map board: a public-domain world coastline outline drawn as thin gold lines (#d7a14d, 2 px) on a near-black navy board (#0f1220), a faint dot grid, a soft vignette 0.18, no grain on the board. Text in Open Sans ExtraBold caps, cream #fbefdd.
Scene / Shots: (1) 0.0-5.8 s the map. On "aunt Tova" a pin pops at the hero's home city (3-frame pop); on "port town" a second pin pops and a label "HARWICK BAY" draws its leader line in 12 frames; the route draws between them in 9 frames with a gentle bend; the camera tours: hold 0.8 s wide, then push x2.6 into the route over 8 frames and hold. On "eleven hundred" a pill "1,100 KM" pops (gold border #d2a052, 100 px tall); on "forty minutes" a countdown ring top-right appears (#5aa9ff arc, stroke 0.13 of its radius, number "40" in the middle). (2) 5.8-8.0 s centred close-up of the hero (black silhouette, cream face, #2c64c9 hoodie, warm rim #f8ba74), a dusk kitchen blurred behind, face changes from neutral to worried on "leaves".
Motion: map elements land 0 to 3 frames before their words; ring pulses once on appearing; hard cut to the face; the close-up camera does not move.
Words on screen: only the pill, the label and the ring; nothing over the face; all names invented.
Sound: a blip on each pin and the pill, a soft whoosh under the push-in, a low tick from the ring, music at about -34 dB.
Checks: show me frames at 1.0 s, 4.5 s and 7.0 s before rendering.
~~~

#### P40 Night street walk vertical
- Makes: a 7 s vertical walk with a trucking camera, layered parallax and a corner label
- Route: three.js
- Settings: 1080x1920, 30 fps, 7 s, no letterbox, Clean look (DOF 0.5, no grain, vignette 0.18)

~~~text
Make a 7 second vertical stick-story shot for the line [LINE: "At 2:13 a.m. you walk home past the bakery that never closes."].
Look: 1080x1920, no letterbox bars, Clean look: vignette 0.18, no grain, bloom 0.10, half-strength depth blur. Night mood: everything multiplied to about 0.35 brightness except lit things. Layers at real depths: navy sky card #141a33 at z -35 with a moon and a few stars, a far skyline of dark blocks with lit window dots at z -20, a row of shop facades at z -3.5 (one lit bakery window "OVEN & ROSE" glowing warm #fad586, a dark book shop, a dark laundry), a street lamp with a soft cone at z -1, the hero walking at z 0, a blurred bollard and hedge passing at z +2.
Cast: the hero as a black stick silhouette (#0b080e) in a #2c64c9 hoodie with hands in the pocket, cream face, night rim light #8dc6f2 offset 0.06 head-diameters up-right.
Scene / Shots: one shot. A side-on walk left to right, normal style: 8.7 frames a step, stride 0.27 of the height, arms still in the pocket, feet planted with zero slide, body lowest at contact. The camera trucks locked on the hero at a medium-long framing (body about 55 % of the frame height, centred in the middle column), so the back wall slides at 1.0x, the lamp at 1.2x and the foreground at 1.4x.
Motion: the face is neutral, then on "never closes" the head turns to the window in one frame and the face swaps to a small smile.
Words on screen: a top-left time label "2:13 A.M." in cream Open Sans ExtraBold caps 43 px, fading in over 4 frames on "2:13"; keep it inside the safe top 15 %.
Sound: soft footsteps every second step, a distant hum from the bakery, room tone, no music.
Checks: show me frames at 2.0 s and 5.5 s, plus four consecutive frames around a footstep to check the feet do not slide.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| An 880-word script voiced to 5:17, not 8:00 | Real stories leave 25 to 40 word-free beats; write `(beat Ns)` silences into the script (850 words + about 115 s of beats for 8 min) and fill each with action or reaction shots |
| With beats added it ran 8:40 | Natural sentence pauses add up; make the written beats about 1 s shorter than your first guess and re-time from `words.json` |
| A shot whose phrase repeats earlier landed on the wrong occurrence | Search for each shot's words only after the previous shot's words, or give that shot an explicit time |
| A count-up "landed" 0.6 s after its spoken number | Counts start on their trigger; start them their length earlier (20 frames for money, 37 for counters) so they finish on the word |
| A tired face (under-eye arcs) on 14 people, then it vanished in one frame and read as a glitch | Neutral or bored as the default face; tired only for real exhaustion; crossfade changing face parts over 3 frames inside a shot |
| A sip never showed: the mug stayed at the chest | Later-starting arm actions win; start every action at or after the shot's first frame, never before the cut |
| A sit-down animated on screen looked wrong | Cut in on people already seated or lying; show the sit only when the clause's action is the sit (a 6-frame drop) |
| Turns animated as a slow spin | Swap views in one frame (or 2 frames through 3/4) |
| Everyone moved at once in a group shot | Act one person at a time; listeners frozen with blinks; different idle periods |
| Poses looked different in stills than in playback | Every pose must be a pure function of t; keep no state between frames |
| The narrator's lines moved the hero's mouth | Lip-sync only `[Name]` dialogue lines |
| A seated person hovered with sloping thighs | Seat height about 0.456 m for an adult; thighs level, shins vertical, feet flat; look at every seated still |
| A carried adult shot up above the carrier's head, legs over his face | Adults go over the shoulder (drawn behind the carrier), children at the chest; never move a carried person's root by hand |
| Hug close-ups were one black blob with four eyes | Keep the two heads side by side, overlapping by at most a rim (12 % of a head) at the shot's own head size |
| A raised sleeve hid the speaker's face in a 3/4 close-up | Give raised-arm gestures (cheer, fist, hands on head) to front views or frame them medium |
| Two glove hand cards stacked for a handshake: thumbs stood up in a V, or "10 fingers" | Build each two-hand close-up as one drawing (fingers curled over the other hand, thumbs along the top), never two hand cards on one spot |
| A bus "off the bridge" read as a wheelie on the road | Stage any edge (bridge, cliff, ledge) with the edge and the drop IN the picture, from the end of the bridge or from below |
| 16 shots of an ending in front of one facade, three identical inserts in a row | Neighbouring shots must differ in place, framing or subject; change angle (high, low, reverse) on long stretches |
| A pill pinned to a person covered the face in a close-up; a corner label and an icon overlapped | Close-ups take pills top or bottom centre; one HUD element per corner |
| The running countdown changed its look between parts | Decide one counter kind and position before building; draw it from one shared function |
| A custom set stayed day-bright at "midnight" | Multiply every custom card by the place's mood factor; only lit things stay bright |
| A town field medium was a flat green wall | Every exterior needs a sky card and a far layer visible at the framing used |
| Music beds at -32 dB tripped the voice-to-bed check | Bare music about 19 dB under the voice (about -34 dB bed level); if it still crowds, thin the effects to about 25 a minute |

### Ship check

- [ ] Picture is 2.0:1 inside 1920x1080 (bars exactly 60 px, 128 px only in scope stretches); 9:16 has no bars
- [ ] About 25 pictures a minute (count cuts: 23 to 28 per 60 s); no shot over 5 s without a camera move or a building graphic
- [ ] Test frame at 2.0 s: body pixels read #0b080e (+-3), face features #fdefdb, the hero's top #2c64c9
- [ ] Every person has a rim copy in the place's colour, offset toward the same side in every shot of that place
- [ ] Close-up heads measure 0.35 to 0.43 of the picture height and sit centred (x 0.42 to 0.58)
- [ ] Every spoken number is on screen in digits in its shot, landed by the end of the word
- [ ] One HUD element per corner; nothing over a face; nothing on the letterbox bars; text held at least 1.5 s
- [ ] Consecutive frames 1/24 s apart around each walk show 0 px foot slide; turns are one-frame swaps
- [ ] Gestures land 2 to 5 frames before their stressed words; faces swap on the word; no release in the last 6 frames of a shot
- [ ] Close-ups and inserts have a static camera; wide nudges stop at least 8 frames before the cut
- [ ] Story look: grain visible and different on consecutive frames, vignette corners about 45 % darker; Clean: no grain
- [ ] Every exterior shows a sky and a far layer; night shots are night-coloured
- [ ] No stamps, no real brands or people, no synthetic-voice notice, all names invented
- [ ] Neighbouring shots differ in place, framing or subject
- [ ] Effects 15 to 25 per minute, each on a visible event; music 14 dB or more under the voice; 1 planned silence at the low point
- [ ] Final file: 30 fps, duration within 0.1 s of the voice plus tail, about -14 LUFS, true peak below -1 dBTP

---

## S10. Editorial paper collage

A magazine page being assembled on a desk while the camera floats over it: textured boards (paper, graph grid, dotted grid, wood, cork, newsprint), cards and stickers at real heights with soft shadows, halftone and duotone printed photos, pushpins, tape, red string, hand-drawn marker notes and animated editorial type. Shots connect by motion-matched slides, rack focus, push-throughs and paper wipes. Good for business, money, science and history explainers and for vertical shorts. Typical length 20 to 60 s, 9:16 (16:9 also works).
**Best route:** three.js (a real 3D board with props and shadows, but all art is canvas-drawn and every landing is word-timed; one post shader does the print texture).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 9:16 master 1080x1920 (16:9 1920x1080 also) |
| Frame rate | 30 fps, full motion |
| World units | the board is the XY plane at z 0; at zoom 1 the frame shows exactly 9 x 16 units (16 x 9 landscape). Cards and text drawn at 190 px per unit |
| Theme "editorial" (explainers, money) | paper #efe8d8, paper2 #e3d8c1, ink #1f1d1a, accent yellow #f5c518, accent2 marker red #e2462c, muted #8d8472, dark card #242220, sticker white #fbf7ee, grid lines #b8c4c8, board #e6dcc6 |
| Theme "archive" (history) | paper #e9d7b1, paper2 #d7bd8c, ink #2a1c10, accent wax red #b3322a, accent2 gold #c89b3c, muted #8a6f4d, dark #261a10, light #f3e7ca, line #a88b62, board wood #5e4027 |
| Theme "newsroom" (tech, data) | paper #fbfaf6, paper2 #efede7, ink #141414, accent red #e10f1c, accent2 #1c1c1c, muted #97948e, dark #161616, light #ffffff, line #d6d3cb, board #f5f3ee (white dotted grid) |
| Theme "tabletop" (finance, contrasts) | paper #f2ede1, paper2 #e2d9c6, ink #161616, accent #ffcf24, accent2 #e5322d, muted #6d6a63, dark #1b1b1b, light #ffffff, line #c9d2bf, board felt green #2f6b40 |
| Fonts (SIL OFL, any similar open-licence font) | Playfair Display (headlines), League Gothic and Oswald (numbers, punch words), Archivo Black (sticker words), Space Mono (counters, data), EB Garamond (archival labels), Inter (small print) |
| Camera | perspective, vertical FOV 28 deg (about 48 mm on full frame), top-down; distance D0 = 8 / tan(14 deg) = 32.1 units in 9:16 (4.5 / tan(14 deg) = 18.0 in 16:9); zoom z = D0 / z; optional tilt 0.2 to 0.6 rad to see 3D props from the front |
| Drift | the camera never holds still: +4.5% zoom over every shot by default, optional x/y creep 0.1 units |
| Light rig "desk" (default) | hemisphere sky #fffaf2 / ground #c9bda6 at 1.05; directional key #fff0da at 2.1 from direction (-0.5, 0.62, 1) (upper left) |
| Other rigs | neutral: key #ffffff 1.95, hemi #ffffff/#cfcbc3 1.02, dir (-0.3, 0.55, 1). spot (archive): spotlight #ffd29a, cone 0.3 rad, penumbra 0.9, hemi #ffe4c0/#2e2016 0.38. flat (diagrams): key #ffffff 1.3, hemi 1.6. window: key #eaf2ff 2.05 from the right (0.6, 0.38, 1) |
| Shadows | PCF soft, map 2048, radius 6, 16 blur samples, bias -0.0004; shadow frustum about 1.8 x frame width, re-centred on the camera every frame |
| Object heights | cards 0.05 to 0.3 above the board, stickers and tags 0.3 to 1.0, props on top; one out-of-focus foreground object at z 2.5 to 4 when you want depth |
| Depth of field | 0 to 1 (0.4 to 1.0 when a foreground object is used); circle of confusion = blur + dof x 3 x distance-from-focus / focus |
| Tone | no tone mapping; grade in display space: blacks lifted 0.06 (towards #0f0f0e warm grey, never pure black), whites pulled down 2% |
| Post amounts | grain 0.045, halftone 0.14 (screen cell 5.2 px at 45 deg, applied at 60%), paper texture 0.3, vignette 0.3 (from 35% to 95% of the half-diagonal), chromatic aberration 0, warmth 0 |
| Shot length | 1.5 to 3.5 s in shorts (one shot per sentence or idea); 3 to 6 s in 16:9 |
| Transitions | default 0.42 s (whip 0.30 s): slide left/up/right/down (cut the curve with motion blur), rack-focus blur, push-through, paper wipe, cut. Rotate through them; never the same one three times in a row |

### Cast

No animated characters. People appear as:
- printed photos: a public-domain photo from Wikimedia Commons (credits in `assets/credits.csv`), or a small 3D figure built from primitives, rendered to a canvas and printed as halftone (cell 6 to 7 px) or duotone (dark = ink, light = paper), cut out with a white sticker border 0.09 to 0.1 units;
- an anonymous engraving bust in an oval card (2.6 x 3.2 units: oval keyline, diagonal hatch lines at 28% alpha, head ellipse, shoulders) with a name label in Garamond, for "a person from history" without a usable photo;
- a flat silhouette sticker: head circle 0.2 of the width, rounded torso, two leg bars, width 0.45 x height.
Never an invented photo of a real person, brand or product; if the story needs one, leave a framed space and say so in the storyboard. If the session has an image generator connected, you may use it for generic objects; otherwise draw them in canvas or build them from primitives, which is always enough.

Props (all built from primitives, all cast shadows): pushpin (head sphere r 0.16 squashed to 0.75 z, collar, disc r 0.19, steel needle), masking tape 1.2 x 0.38 at 88% opacity with torn ends, paperclip, red string between pins (#b3261e, 0.15 sag), pencil 3 units (#f2b705), coins and coin stacks, banknotes (invented designs), calendar page, keycaps, a picture frame (gilt or wood), index cards.

### Stages

- Every shot has a textured board, never flat colour: paper, graph grid, dotted grid, wood, felt, cork, plaster, chalkboard, or newsprint tinted into the palette (blacks lifted to dark grey, whites pulled down so it stays quiet).
- Sparse shot: add a second layer on the board, a torn clipping, a document or an index card.
- Composition: frame the hero big, in the middle 60% of a 9:16 frame; text in the upper or lower third, never across the hero; in 9:16 keep everything inside x -4 to +4 (the frame is 9 units wide).
- Density per shot: 1 hero, 1 to 3 supporting pieces, 1 text element, 0 to 3 props (pins, tape, clip).
- Paper material: matte `MeshStandardMaterial`, roughness about 0.9, metalness 0, the paper grain as a bump map so the key light shows the fibres, env intensity 0.05.

### Motion law

- The incoming shot's hero is on the board at the shot's first frame; only secondary pieces land on cue. An empty board during a transition reads as a glitch.
- Entrances (then hold still): drop 0.42 s (falls from 3.2 units above, shadow tightens, small settle rotation), slide 0.5 s (from off-frame, 1.1 frame widths), pop 0.38 s (overshoot, back-ease 1.7), flip 0.45 s, rise 0.5 s (0.5 units up + fade), fade 0.4 s, grow 0.6 s. Exits: lift (towards camera 6 units and up 1.5, 0.4 s), slide, fade, drop.
- Land on the spoken word, 0 to 0.1 s before it.
- Camera: drift every shot; eased moves (0.9 s default) to the next element as it lands; a push lasts at least 2.5 s.
- Slide transition ("cut the curve"): outgoing camera accelerates (ease-in), the cut happens at peak speed with motion blur of about 0.9 of a frame, the incoming camera decelerates in the same direction. Travel 1.15 frame widths (whip 1.7 with extra blur 0.25).
- Rack focus: outgoing blurs to full while zooming +5%, incoming starts blurred at 105% and sharpens. Push: outgoing zooms 1 to 2.6x with blur 0.55, incoming starts at 0.62 and settles to 1. Paper wipe: a sheet crosses the frame, cut at its middle.
- One text animation at a time. Objects never wobble while idle; the camera carries the motion.
- Banned: camera shake, zoom punches, flashes, verdict stamps, any notice that the voice is synthetic.

### Words on screen

- Headlines: Playfair Display 700 to 900, 0.9 to 1.4 units (170 to 270 px in 9:16).
- Numbers and punch words: League Gothic or Oswald, huge in shorts: 2 to 3 units (380 to 570 px).
- Sticker words: Archivo Black on a white sticker. Archive labels: EB Garamond. Counters: Space Mono (no width jitter).
- Text animations: fill (the word sweeps in in the accent colour, then settles to ink, 0.7 s), odometer (letters roll like a slot machine, 0.9 s, staggered over the first half), random order (0.8 s), typewriter with caret (0.045 s per letter, minimum 0.4 s), rise word by word (0.6 s), decode scramble (0.7 s).
- Highlight: a marker swipe in the accent colour behind one key word. Scribbles: circle, underline, arrow, cross, check, box, bracket in marker red, drawn on the spoken word in 0.3 to 0.5 s.
- Tags: torn paper strip, dark plaque with gold keyline, white sticker, masking-tape label, dark chip.
- Accent colour once per shot. Text held at least 1.5 s after it settles.
- Running captions are not part of the source look. For shorts that need them, use K4: Oswald 700 caps 64 px, ink on a paper plate #fbf7ee, centred at 78% of height, 2 to 3 words, the spoken word filled with the accent; keep collage type out of that band (own choice).

### Sound

- Voice: brisk explainer, about 160 to 175 words per minute in shorts (own choice). See K3.
- Every visual event makes a small sound: drop = paper, slide = slide, pop = pop, flip = flip, grow = grow, lift = lift; typewriter text = clacks; odometer and random = ticks; fill = soft pop; highlight, underline and scribbles = marker for their length; slide and push transitions = whoosh, rack focus = film-camera snap, paper wipe = swish; pins = pin, tape = tape, coins = coin.
- With the shipped mixer: built-ins `pop`, `tick`, `whoosh`, `click` (snap, pin), `thud`, `blip`; put CC0 paper, marker, tape and coin recordings in `assets/sfx/` for the rest. SFX peaks about -23 to -31 dBFS; marker the quietest (about -30).
- Music bed by theme: editorial = plucked, light shaker, about 96 bpm; archive = music box in minor plus vinyl crackle about 10 dB under the music; newsroom = brisk pluck pulse; tabletop = warm or tense. Room tone 13 to 17 dB under the music. Voice at least 16 dB above the bed after ducking. See K5.

### Route 0: the shipped engine

This style ships with its own engine: `paper-editorial` (runtime in `engines/paper-editorial/` of the engines folder, its own skill folder in `engine-skills/paper-editorial-video/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in this file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new paper-editorial my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `paper-editorial` (alias `paper`; runs on the host page: `engine.mjs frame / sheet / check / render` all
work). Sample: `samples/paper-editorial` (a cork board, a halftone print of a lighthouse built in code, a pin, tape, an
odometer year, a counter with a marker ring, a slide transition).

**project.json settings that matter**
- `format`: `vertical` (default, 1080 x 1920; the board is 9 x 16 units) or `landscape` (16 x 9 units). Any value other
  than `landscape` is vertical. Keep content inside x -4 .. 4 in 9:16.
- `theme`: `editorial` (cream paper, charcoal ink, yellow + red marker), `archive` (sepia, wood and cork, garamond labels,
  history), `newsroom` (white dotted grid, red keylines, data and tech), `tabletop` (felt, money, condensed yellow type).
- Optional: `palette` (colour overrides `{ accent: '#..' }`), `post` (grain, halftone, paper, vignette, aberration, lift,
  warmth), `camera` (fov, drift), `transitions.duration`, `light` (shadows, softness, mapSize).
- No captions: the type on the boards carries the words.

**Read first (paths in the pack)**
1. `engine-skills/paper-editorial-video/references/engine_api.md` (shots, boards, S.add entrances, card / photo / cutout,
   words and its animations, tag, scribble, the props in models.js)
2. `engine-skills/paper-editorial-video/references/style_guide.md` (layered boards, depth, drift, cut-the-curve, type, checklist)
3. `engine-skills/paper-editorial-video/SKILL.md` (the non-negotiables: the hero is on the board at the shot's first frame)

**Scene shape:** `shot({ t0: cue('word', near) - .1, trans: 'slide-left', build(S) {...; return st} })`. Place an object
first (`obj.position.set(x, y, z)` with z = height above the board), then `S.add(obj, { at, in: 'drop' })`.
`photo({ build(sub) {...}, style: 'halftone' })` prints any three.js subject you build as a halftone sticker.

**App-only steps in the skill docs, and what to use instead**
- `check_preview`, `render_frames`: `engine.mjs frame <dir> --t <s> --scale 0.5` and `sheet`; look just after each key
  word, mid-shot and in the middle of each transition. The engine has no layout check: the stills are the check.
- `audio/clean.wav` and `audio/script_timed.txt` from the app: record or bring the voice, run `captions.mjs`, then
  `engine.mjs timeline <dir>`.
- Sound (`audio/beds.json`, `scripts/sound_design.py`): every drop, pin, marker and counter schedules a sound
  (`window.suite.events()` lists them: paper, pop, tick, marker, whoosh). Map them to `mix.mjs` built-ins (paper to
  thud, marker to tick) in a `cues.json`; music with `--music`.
- Real people or brands: no image generation; build an anonymous subject in `photo()` or use `image(key)` with your own file.

- Sound events: `node TOOLS/engine.mjs events <dir>` writes what the scenes scheduled to `out/events.json` and a draft
  `cues.engine.json` already mapped to the built-in sounds of `mix.mjs`; review it, then use it as `cues.json`.

**Limits hit**
- `card({ curl })` lifts the sheet's corners above things laid on it at z 0.2: the curl hid the text and the tape and
  cropped the print. Without curl (or with items higher than the curl) everything shows.
- A bright colour in a `photo()` subject prints as almost paper under the halftone: give the subject mid to dark tones.
- `--verbose` lists `fonts/orbitron.woff2` and `fonts/share-tech-mono.woff2` as missing: the host only probes them. Harmless.

### Route A: three.js

1. `node TOOLS/new.mjs paper-desk --size 1080x1920 --fps 30 --dur 30`, voice into `audio/voice.wav`, then `node TOOLS/captions.mjs paper-desk --audio audio/voice.wav --script script.txt --max-words 3` for `words.json`.
2. `storyboard.md`: one shot per sentence or idea; per shot the words it covers, the board, the hero, what lands on which word, the transition in.
3. Renderer: `WebGLRenderer({ canvas: film, antialias: true, preserveDrawingBuffer: true })`, `toneMapping = NoToneMapping`, `shadowMap.enabled = true`, `shadowMap.type = VSMShadowMap` (or PCFSoft), `outputColorSpace = SRGBColorSpace`. Render each shot into a `WebGLRenderTarget(1080, 1920, { samples: 4, depthTexture })`; post pass to the canvas.
4. One `THREE.Scene` per shot, built lazily when `t` enters it and disposed after; during a transition render both shots (outgoing and incoming) and combine as described in Motion law.
5. Board: a 60 x 60 plane at z 0, `MeshStandardMaterial` with a tiled canvas texture (paper noise, grid lines #b8c4c8 every 0.5 units at 1.5 px, dots, wood grain) and the grain as `bumpMap` (bumpScale about 0.6), `receiveShadow`.
6. Cards: `PlaneGeometry` with a canvas texture drawn at 190 px per unit (paper base + whatever the card shows), `castShadow`, positioned at z 0.05 to 0.3. Stickers: draw on a transparent canvas, grow the silhouette 0.09 units in white, use `alphaTest 0.5` plus a custom depth material so the shadow has the sticker's shape.
7. Printed photos: render a small 3D subject (built from primitives) into an offscreen target with hemisphere 1.6 + key #fff6ea 2.6 from (-3, 4, 5) + rim #dfe8ff 1.2 from (4, 2, -3), read it into a canvas, then halftone or duotone it (snippet 2). Or use a Commons photo with credits.
8. Lights per shot from the rig table; key light shadow camera re-centred on the camera target each frame.
9. Animations: every object stores its rest pose; `renderAt(t)` recomputes all entrances from `t` (snippet 1).
10. Post: depth-based blur (two downsampled copies, half and quarter, mixed by circle of confusion), directional motion blur from the transition speed, lift 0.06, paper overlay 0.3, halftone 0.14 x 0.6, grain 0.045 seeded by frame, vignette 0.3.
11. Check with `node TOOLS/preview.mjs paper-desk --t 2.0` and `--sheet 12`, write `cues.json` from every entrance, `node TOOLS/mix.mjs ...`, `node TOOLS/render.mjs paper-desk --audio out/mix.m4a`.

Snippet 1, word-timed entrances as a pure function of `t`:
```js
const easeOut = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const backOut = (x, s = 1.7) => { x = Math.min(1, Math.max(0, x)); const c = s + 1; return 1 + c * (x - 1) ** 3 + s * (x - 1) ** 2; };
const DUR = { drop: 0.42, slide: 0.5, pop: 0.38, rise: 0.5, none: 0 };
function pose(o, t) {                 // o.rest = { x, y, z, rz }, o.at from words.json, o.seed in 0..1
  const k = o.in === 'none' ? 1 : (t - o.at) / DUR[o.in];
  o.mesh.visible = k > 0;
  const { x, y, z, rz } = o.rest, m = o.mesh, f = 1 - easeOut(k), r = o.seed - 0.5;
  m.position.set(x, y, z); m.rotation.z = rz; m.scale.setScalar(1);
  if (o.in === 'drop') { m.position.z += f * 3.2; m.position.x += f * r * 0.6; m.rotation.z += f * r * 0.5; }
  if (o.in === 'slide') { m.position.x += (o.from === 'left' ? -1 : 1) * f * 9 * 1.1; m.position.z += f * 0.6; }
  if (o.in === 'pop') m.scale.setScalar(Math.max(0.001, backOut(k)));
  if (o.in === 'rise') { m.position.y -= f * 0.5; m.material.opacity = Math.min(1, Math.max(0, k)); }
}
```

Snippet 2, halftone print of a canvas (45 deg screen, dot size from darkness):
```js
function halftone(src, cell = 7, ink = '#1f1d1a') {
  const w = src.width, h = src.height, out = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const d = src.getContext('2d').getImageData(0, 0, w, h).data, x = out.getContext('2d');
  x.fillStyle = ink; const ca = Math.cos(0.785), sa = Math.sin(0.785), R = Math.hypot(w, h);
  for (let v = -R; v < R; v += cell) for (let u = -R; u < R; u += cell) {
    const px = u * ca - v * sa + w / 2, py = u * sa + v * ca + h / 2;
    if (px < 0 || py < 0 || px >= w || py >= h) continue;
    const i = ((py | 0) * w + (px | 0)) * 4; if (d[i + 3] < 128) continue;
    const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
    const r = cell * 0.72 * Math.sqrt(1 - lum); if (r < 0.35) continue;
    x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill();
  }
  return out;          // put a paper-coloured silhouette under it, then the 0.09-unit white sticker border
}
```

Snippet 3, the cut-the-curve slide (offset and blur for the outgoing and incoming shot, p = 0..1 within each half):
```js
function slideFx(side, p, D, zoom, dir = [1, 0]) {           // D = 0.42 s total, half on each side of the cut
  const L = 1.15 * 9 / zoom, half = D / 2;                  // 9 = frame width in units (9:16)
  const off = side === 'out' ? L * p ** 3 : -L * (1 - easeOut(p));
  const speed = side === 'out' ? 3 * L * p * p / half : 3 * L * (1 - p) ** 2 / half;   // equal at the cut
  const blurUv = speed / 30 * 0.9 * zoom / 9;               // shutter about 0.9 of a frame
  return { dx: dir[0] * off, dy: dir[1] * off, vel: [-dir[0] * blurUv, -dir[1] * blurUv] };
}
```

### Route B: Blender MCP

Blender suits this style better than most print styles: real paper on a real desk under a lamp, true depth of field and contact shadows. The cost is the type: every animated word has to be a text object or a pre-rendered PNG.
1. Scene: EEVEE (fast soft shadows; switch to Cycles 64 to 128 samples with denoise for a hero still), 1080x1920, 30 fps. Colour management Standard (paper hexes stay true; AgX lowers contrast of the ink), exposure 0.
2. Camera: 48 mm lens, sensor fit Vertical, sensor height 24 mm (vertical FOV 28.1 deg, same as Route A), 32.1 m above the board looking straight down; depth of field on, f-stop 2.8 to 4 for a foreground rack, focus object = the hero card.
3. Board: plane 60 x 60 m, Principled BSDF roughness 0.9, base colour from a tiled paper or grid image, Bump node strength 0.15 from a noise texture (scale 400). World colour #e6dcc6 at strength 0.3.
4. Lights: Sun for the key, strength 3 to 4, colour #fff0da, rotated so it comes from upper left (about 50 deg elevation), angle 3 to 5 deg for soft shadow edges; fill = world. Archive look: Spot 600 to 1000 W, #ffd29a, spot size 35 deg, blend 0.9.
5. Cards: planes 0.002 m thick (Solidify) at z 0.05 to 0.3, image textures from canvas-like PNGs you generate in Python with PIL; stickers with alpha (material render method dithered; check the property name in your version).
6. Props: pushpin from UV sphere + cylinders, glossy red roughness 0.35; tape = plane with 0.88 alpha.
7. Text: Text objects (Playfair, League Gothic), extrude 0, a material in ink; "fill" = animate a Mix shader factor; "type" = keyframe the body text per frame with a frame-change handler or pre-render.
8. Camera: keyframe per shot; drift = a 4.5% move of the camera z over the shot; transitions = a fast camera move with motion blur (shutter 0.9) cut on the peak frame.
9. Compositor: Glare off; Mix Overlay 0.06 with a paper image; Mix Multiply 0.08 with a 45 deg dot pattern; Ellipse Mask + Blur for vignette 0.3; noise image with per-frame offset for grain 0.045.
10. Render PNGs or mp4, then the shipped mix tool with `--mux`.

```python
import bpy, math
s = bpy.context.scene
s.render.resolution_x, s.render.resolution_y, s.render.fps = 1080, 1920, 30
s.view_settings.view_transform = 'Standard'
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0)); bpy.context.object.name = 'BOARD'
sun = bpy.data.objects.new('KEY_sun', bpy.data.lights.new('KEY_sun', 'SUN'))
sun.data.energy, sun.data.color, sun.data.angle = 3.5, (1.0, 0.94, 0.85), math.radians(4)
sun.rotation_euler = (math.radians(40), math.radians(-25), math.radians(-30)); s.collection.objects.link(sun)
cam = bpy.data.objects.new('CAM_desk', bpy.data.cameras.new('CAM_desk'))
cam.data.lens, cam.data.sensor_fit, cam.data.sensor_height = 48, 'VERTICAL', 24
cam.data.dof.use_dof, cam.data.dof.aperture_fstop = True, 3.2
cam.location = (0, 0, 32.1); s.collection.objects.link(cam); s.camera = cam
```

### Which route when

three.js wins for shorts with 10 to 20 word-timed shots: scenes rebuild per shot in code, text animations are canvas redraws, and a test frame takes seconds. Blender wins for a slow 16:9 piece with few shots where real lamp light, paper relief and true depth of field are the point; plan the typography as pre-rendered PNGs.

### Shot cards

#### P41 Whole desk-collage short
- Makes: a complete 30 s vertical editorial collage explainer
- Route: three.js
- Settings: 1080x1920, 30 fps, 30 s, theme editorial, FOV 28 deg, drift 4.5%, halftone 0.14, grain 0.045

~~~text
Make a 30 second vertical editorial paper-collage explainer about [TOPIC: why most supermarket bananas are one single variety], 1080x1920, 30 fps.
Look: a magazine page being assembled on a desk, filmed from above with a 28 degree lens. Theme editorial: paper #efe8d8 and #e3d8c1, ink #1f1d1a, accent yellow #f5c518, marker red #e2462c, sticker white #fbf7ee, grid lines #b8c4c8. Warm desk light from the upper left (key #fff0da), soft shadows under every card. Post: halftone screen 0.14 at 45 degrees, paper texture 0.3, grain 0.045, vignette 0.3, blacks lifted to warm dark grey.
Scene / Shots: one shot per sentence, 1.5 to 3.5 s each, about 12 shots. Boards rotate between graph grid, plain paper, cork and tinted newsprint, never flat colour. Each shot: one hero (a halftone printed photo from Wikimedia Commons with credits, or a cut-out drawn in code) in the middle 60% of the frame, 1 to 3 supporting pieces, pins, tape or a paperclip. Stay inside x -4 to +4.
Motion: the hero is on the board at each shot's first frame; secondary pieces drop (0.42 s) or pop (0.38 s) on their spoken words. The camera always creeps in 4.5% and eases to new elements. Transitions rotate: slide-left, slide-up, rack focus, slide-right, push-through, paper wipe; slides cut at peak speed with motion blur.
Words on screen: one text animation at a time: numbers in League Gothic rolling like an odometer, headlines in Playfair that fill yellow then settle to ink, a marker circle in red on the key number. Text in the upper or lower third, held 1.5 s after it settles. No verdict stamps.
Sound: paper drops, pops, marker squeaks, whooshes on slides, a snap on rack focus, a plucked bed 16 dB under the voice.
Checks: show me frames at 2.0 s and a 12-frame sheet before rendering; no empty board during a transition.
~~~

#### P42 Odometer stat on grid
- Makes: a 3.5 s stat shot, a huge number rolling in on an index card on graph paper
- Route: three.js
- Settings: 1080x1920, 30 fps, 3.5 s, board grid, odometer 0.9 s, zoom 1.1, drift 5%

~~~text
Make a 3.5 second vertical editorial collage shot, 1080x1920, 30 fps, showing the number [STAT: 47%] for the line [LINE: nearly half of all bananas sold are one variety].
Look: graph-grid board (paper #efe8d8, grid lines #b8c4c8 every 0.5 units), warm key light from the upper left, soft shadows. A cream index card 7.4 x 5.2 units at height 0.18 with a faint torn top edge, held by a red pushpin (#e2462c) at its top centre and a strip of masking tape at 88% opacity on one corner. Post: halftone 0.14, grain 0.045, vignette 0.3, lifted blacks.
Scene / Shots: the card and pin are present at frame 0. On the card, the number in League Gothic 2.4 units tall, ink #1f1d1a, left of centre; to its right a small Playfair italic caption [CAPTION: of all bananas sold], 0.45 units. Frame at zoom 1.1, camera centred 0.5 units above the card centre.
Motion: on the spoken number the digits roll in like a slot machine (0.9 s, digits staggered over the first half), with a tick sound. On the word [WORD: one] a red marker underline draws under the caption in 0.35 s. The camera drifts +5% zoom and 0.1 units right over the shot. Nothing else moves.
Words on screen: only this one text animation at a time; the underline starts after the roll has settled.
Sound: odometer ticks, a marker squeak, soft room tone.
Checks: show me the frame at 0.3 s (card visible, digits not yet rolled) and at 3.0 s (number readable, underline complete) before rendering.
~~~

#### P43 Rack focus to cork board
- Makes: a 6 s sequence, a rack-focus change of topic into a cork board with pins and red string
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 6 s, rack focus 0.42 s, DOF 0.7, board cork, light desk

~~~text
Make a 6 second vertical editorial collage sequence, 1080x1920, 30 fps, about [TOPIC: three countries that grow most of the world's cocoa], with invented place cards only (no real logos).
Look: theme editorial, paper #efe8d8, ink #1f1d1a, yellow #f5c518, red #e2462c. Warm desk key from the upper left, soft shadows, depth of field. Post: halftone 0.14, grain 0.045, vignette 0.3.
Scene / Shots: shot A (0 to 2.2 s): a torn newspaper clipping on plain paper with a Playfair headline [HEADLINE: Where cocoa grows]; a pencil lies diagonally in the foreground at height 3, out of focus (DOF 0.7). Rack-focus transition at 2.2 s, 0.42 s: A blurs out while zooming 5%, B starts blurred at 105% and sharpens. Shot B (2.2 to 6 s): a cork board with a hand-drawn outline map card (no names inside), three index cards with country names in EB Garamond, each held by a red pushpin; red string (#b3261e, slight sag) runs from each card to a pin on the map.
Motion: B's map card is present at its first frame. The three name cards drop in on their spoken names (0.42 s each, shadow tightens), each pin pops 0.1 s after its card, then its string draws from card to map in 0.4 s. Camera drifts 4.5% and eases 0.6 units towards the last card as it lands.
Words on screen: one text animation at a time; country names readable on a phone (at least 0.45 units tall).
Sound: film-camera snap on the rack focus, paper drops, a pin click for each pin.
Checks: show me the middle of the rack focus and the last frame before rendering; nothing cut by the edge, strings never cross a card.
~~~

#### P44 Archive spotlight document
- Makes: a 5 s history shot, an old document under a spotlight on a wood desk with a wax-red highlight
- Route: either (better: Blender MCP for the lamp light, three.js for speed)
- Settings: 1080x1920, 30 fps, 5 s, theme archive, spot light, duotone photo, push-in 2.5 s

~~~text
Make a 5 second vertical editorial collage shot in the archive look, 1080x1920, 30 fps, for the line [LINE: in 1854 the first ledger recorded every shipment].
Look: theme archive: dark wood board #5e4027 with visible grain, paper #e9d7b1 and #d7bd8c, ink #2a1c10, wax red #b3322a, gold #c89b3c. A warm spotlight (#ffd29a, narrow cone, very soft edge) makes a pool of light in the middle; the frame edges fall to dark. Post: halftone 0.14, grain 0.045, vignette 0.3, blacks lifted to warm dark brown, never pure black.
Scene / Shots: in the pool, an aged ledger page card 6 x 7.5 units at height 0.1 with ruled lines and invented handwritten entries; above it, a duotone printed photo (dark #2a1c10, light #e9d7b1) of [PHOTO: a 19th century harbour warehouse], a public-domain Wikimedia Commons image with credits in assets/credits.csv, with a white sticker border, held by a gold paperclip. A dark plaque tag with a gold keyline reads the year in EB Garamond.
Motion: all present at frame 0 except the plaque and highlight. The camera pushes in slowly from zoom 1.0 to 1.12 over 2.5 s with strong ease in and out, tilted 0.25 rad to show the paperclip's depth. On the spoken year the plaque pops in (0.38 s); on [WORD: every] a wax-red marker swipe highlights one ledger line from left to right in 0.4 s.
Words on screen: one animation at a time; the year at least 0.6 units tall.
Sound: a soft pop, a marker swipe, vinyl crackle under a music-box bed.
Checks: show me the first and last frame before rendering; the photo and ledger stay lit and readable.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| Flat solid backgrounds lost the editorial identity | Always a textured board; add a clipping or card when a shot is sparse |
| The board was empty during a transition and read as a glitch | Put the incoming hero on the board at its first frame (`in: none`); only details land on cue |
| Two text animations at once, the viewer did not know what to read | One text animation at a time; next one starts after the last settles |
| Type too small on a phone in 9:16 | The frame is only 9 units wide: numbers 2 to 3 units, headlines 0.9 units or more, stay inside x -4 to +4 |
| Text ran across the hero | Text in the upper or lower third; hero in the middle 60% |
| Camera held still and the shot felt dead | Drift every shot (+4.5% zoom default); eased moves to each new element |
| Zoom punches, shake and flashes looked cheap | Only the transitions in the table: slide, whip, rack focus, push, paper, cut |
| The same transition three times in a row felt mechanical | Rotate slide-left, slide-up, blur, slide-right, push, slide-down |
| Counting numbers jittered sideways | Use a monospace font (Space Mono) for counters |
| Invented photos of real people or products | Public-domain photo with credits, an anonymous engraving bust with a name label, or a framed empty space |
| Accent colour used everywhere lost its punch | Accent once per shot; the rest is ink and paper |
| Pure black shadows looked digital | Lift blacks 0.06 and pull whites down 2% in the grade |
| Paper colours shifted under tone mapping | No tone mapping; Standard view in Blender |
| Text vanished before it could be read | Hold every settled text at least 1.5 s; never cut faster than a shot can be read |
| Red verdict stamps and slammed plaques looked like slop | Show the fact with a highlight or the action itself |
| On-screen facts drifted from the narration | Copy numbers, dates and names from the script, then compare word for word |

### Ship check

- [ ] `out/preview_2.00.png`: textured board, hero lit and large, one text element readable at phone size.
- [ ] `--sheet 12`: no frame with an empty board, no element cut by the frame edge, everything inside x -4 to +4 in 9:16.
- [ ] Every shot has a visible shadow under its cards (contact shadows, not floating).
- [ ] Hero present at the first frame of every shot; secondary pieces land 0 to 0.1 s before their words (spot-check 5).
- [ ] One text animation at a time, each held 1.5 s after settling.
- [ ] Accent colour appears once per shot.
- [ ] No two consecutive transitions of the same kind three times in a row; rack focus only on topic changes.
- [ ] Post: halftone 0.14, grain 0.045, vignette 0.3, lift 0.06, identical across shots.
- [ ] Shot lengths 1.5 to 3.5 s in shorts (none under 1.5 s).
- [ ] Every Commons picture listed in `assets/credits.csv`; no real people invented, no real logos.
- [ ] Facts on screen match the narration exactly.
- [ ] No shake, no flashes, no verdict stamps, no synthetic-voice notice.
- [ ] Voice at least 16 dB above the bed; mix about -14 LUFS; SFX not louder than the voice.
- [ ] `out/final.mp4` 1080x1920 (or 1920x1080), 30 fps, duration equals the voice plus at most 0.5 s.

---

## S11. PS1-style low-poly film

A narrated short film in the look of a first-generation 3D console: faceted low-poly people with 64x64 pixel-art faces that act, dressed procedural sets, per-vertex lighting from motivated lamps, wobbling vertices, warping textures, a 960x540 picture upscaled with hard pixels, 15-bit colour with ordered dither, and chunky 5x7 pixel-font captions. Good for storytelling explainers ("the hidden methods X uses on you"), remakes of talking-head shorts, and comedy beats. Typical length 40 to 90 s, 16:9 (the same recipe works at 1080x1920). "PS1-style" is a plain description of the look only: every character, face, prop, texture and font glyph here is original code-built geometry, with no platform logos, no console UI, and no catalogue or ripped assets.

**Best route:** three.js (vertex snapping, affine texture warp and per-vertex lighting are a 40-line custom shader in three.js and are not available in Blender's render engines).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 16:9 (1920x1080); 9:16 works with the same numbers swapped |
| Master resolution | 1920x1080, 30 fps |
| Internal render | 960x540, upscaled x2 with nearest filtering. Not 320x240: too blocky for faces and captions |
| Vertex snapping | Projected x,y snapped every frame with a snap value of 480x270 on the -1..1 screen range, i.e. steps of 1/480 and 1/270, so vertices land on whole pixels of the 960x540 render: the wobble |
| Affine textures | Per material 0 to 1 (0 = correct perspective, 1 = full warp). Use 0.3 to 0.6 on floors, walls, big textured planes; 0 on faces and signs |
| Colour depth | Final colour quantised to 5 bits per channel (32 levels, round(c x 31) / 31) after adding a 4x4 Bayer offset of (bayer - 0.5) / 40 |
| Lighting | Per-vertex (Gouraud) on faceted geometry: hemisphere ambient (sky + ground colours) + up to 2 directional + up to 6 point lights with quadratic falloff reaching 0 at range |
| Default light values | Ambient #303030, directional 1 dir (-0.4, -1, -0.3) colour #808080, directional 2 dir (0.5, -0.3, 0.8) colour #202020 |
| Example rigs | Warm office: ambient #1c1616, sky #201818, ground #0a0606, dir #3a3028, lamp point #ffc080 range 3.6 m, fog #060404. Daylight hall: ambient #404048, sky #606068, ground #201010, dir #9090a0, point #d0d0e0 range 4, fog #202024 near 6 far 14. Warm wide: ambient #6a5048, sky #8a7068, dir #9a8070, point #805030 range 14, fog #100808 near 30 far 60 |
| Close-up light | Ambient fill about #3a3034 plus one soft key; point light colours at most #c0c0c0 per channel |
| Fake AO | Non-floor surfaces below 0.75 m darken with height; floors (normal y above 0.85) exempt |
| Fog | Linear, default near 15 m, far 45 m, colour per set (often near-black #060404 indoors). Skies and signs ignore fog |
| Textures | Canvas-drawn, 16 to 128 px, nearest filtering; mipmaps on floors and walls to stop shimmer; alpha-test cutout at 0.5 |
| Geometry | A few hundred triangles per prop; spheres 6 to 10 segments; limbs 5-sided cylinders; floors and walls subdivided into about 0.5 m quads so point lights show |
| Camera | FOV 32 to 48 deg (default 45 to 50); close-ups 32 to 40, wides 44 to 48. About 40 deg vertical = 33 mm full-frame equivalent |
| Handheld | Always on: yaw and pitch sines of 0.004 + 0.002 rad at 1.1 to 2.9 Hz |
| Post | Only quantise + dither, fade-in 0.25 s at film start, fade-out 0.8 s at the end, optional white flash. No CRT, scanlines, bloom or chroma |
| Shot length | 1.5 to 4 s; a new shot on every clause; about 37 shots in 89 s |
| Cuts | Hard cuts about 2 frames (0.05 s) before the sentence; whip pans 0.16 s either side of energetic cuts; motion blur only where motion is the point |
| Captions | 5x7 pixel font, 8 px per font pixel (40x56 px caps), 2 to 3 words, current word yellow #ffe23a |
| Encode | High bitrate, about 40 Mbps (CRF 14 for x264): dither and jitter turn to blocks at low bitrates |

### Cast

- Realistic proportions, not chibi. Standing hip height 0.94 m, head centre 1.62 m, total about 1.75 m. Seated: hips at 0.52 m on a chair with seat top 0.55 m.
- Parts (all faceted): head = 8x6 segment sphere scaled to about 0.19 w x 0.24 h x 0.21 d; face = the front of the head mapped with a 64x64 canvas texture; neck cylinder; torso = a stretched sphere "yoke" (0.34 x 0.1 x 0.2 scale) over a tapered box; upper arm and forearm = 5-sided cylinders about 0.085 to 0.075 radius, 0.30 to 0.34 m long; hands = a palm box plus 5 finger boxes (or a mitten box for wides); thigh and shin 0.42 m each; shoe boxes. Joints as empty groups: hips, spine, neck, head, shoulder, elbow, hand, hip, knee.
- Clothes in geometry and texture: lapels, shirt V (#f0f0f0), tie, cuffs, buttons as tiny boxes; fabric noise, denim twill or plaid drawn on 32 to 64 px canvases. A fur collar = a ring of small icosahedrons.
- Hair: a cap flush with the skull plus a back mass (sphere scaled to about 1.05 x 0.8 x 0.85 of the head); bangs lie at about 0.7 rad over the forehead, slightly behind the face plane. Styles: short, slick, bald, bun, updo; beard as a lower half-sphere.
- Faces: 64x64 canvas, skin base with a 6 px darker border; eyes, brows, mouth drawn as pixel shapes. Eye sets: normal, wide, narrow, half, sad, closed, happy (arcs), heart, star, spiral, x, dollar. Mouths: flat, smile, frown, grin, teeth, smirk, wavy, o, open. Brow tilt -1.2 (angry) to +1.2 (worried). Extras: blush, tears, sweat drop. About 20 named expressions: neutral, happy, smile, grin, smug, evil, worried, sad, devastated, cry, shock, dizzy, confused, drunk, love, starry, dollar, bliss, determined, angry, warm.
- Blink every 2 to 5 s (seeded per character), eye darts, mouth flaps while talking. Redraw the face canvas only when the expression key changes.
- Idle under every pose: breathing (spine pitch about 0.02 rad at 0.3 Hz) and a weight shift. Extras in the background loop tiny actions (look around, reach).
- Blob shadow (soft radial texture, alpha 0.4 to 0.6) under every character and piece of furniture.
- Cast size: 2 to 4 named characters plus seeded extras; keep the same cast all film. Characters face +Z by default.
- Optional: a CC0 low-poly character pack in GLB (driven by `AnimationMixer.setTime(t)`) works if you put a 64x64 pixel face plane on it and run it through the same shader.
- Never: the back of the hero's head on a key line, a hand covering the face in a close-up, a prop floating without a hand, a likeness of a real person, any platform mascot or logo.

### Stages

- One or two master sets reused from many angles (the viewer learns the space), plus 2 to 3 small sets for inserts (an office corner, a table top, a bedroom).
- A master interior: about 20 x 14 m floor in 0.5 m quads with a patterned carpet canvas (64 px, repeated), wall trim boxes, wood panelling canvas, framed art (seeded canvases), plants, a bar with bottle canvas, pendant lamps over each table, sconces on walls, ceiling panels.
- Every lamp is a real point light (use the 5 to 6 nearest the action, range 2.4 to 6 m) plus an additive halo billboard on the bulb and a light pool decal on the table and floor. Light matters more than polygon count.
- Dressing density: something every 1 to 2 m; seated extras at 60 to 80% of seats, 4 walkers on loops in the background.
- Signs and screens: pixel-font text drawn on small canvases (unlit, fog off). Live displays (a counter, a scoreboard) redraw only when their value changes.
- Windows: daylight canvas (bright sky) when open, dark panels when "covered"; a story beat can switch them.
- Mood: a cool-to-warm lerp of ambient and lamp colours (0 to 1) is a strong storytelling tool.

### Motion law

- The narration is the edit: a shot starts 0.05 s before its first word; a visual "hit" lands on the key noun or verb (a card appears, chips vanish, the face changes).
- Shot mix: establishing wide, medium, close-up, insert (hands, objects), top-down, POV, reaction. Never three mediums in a row.
- Camera never fully static: keyframed position/target/FOV with a smoother ease (smootherstep), 2 keys per shot is enough, plus handheld. Push in on key lines (FOV down 4 to 6 deg over the shot, or dolly 0.3 to 0.5 m).
- Snap zoom for "uh-oh": FOV 60 to 40 over 0.3 s.
- Whip pans: yaw rotation ramping quadratically up to 0.9 rad x strength over the last 0.16 s of the outgoing shot and the first 0.16 s of the incoming one, with motion blur on.
- Motion blur: 3 to 4 subframes over a 0.04 to 0.06 s shutter, only for spinning wheels, flying objects, the whip, a dizzy orbit. Everything else crisp.
- Pops: things appear with a springy ease-out-back (overshoot 2.2) over 0.35 s.
- Faces change on the word, every shot. Walks: root moves from time, legs swing 0.55 rad, knees up to 0.8 rad; blend amplitude to 0 to stop.
- Metaphor props: floating "?" sprites, hearts, sparkles, notes rising and fading (life 1 to 2 s), a rain cloud, a draining meter, a sign flipping between two words, a counter ticking up.
- Banned: accumulated state (`+=` across frames), unseeded randomness, CRT/scanline/bloom filters, camera shake beyond the handheld amount.

### Words on screen

- Font: a 5x7 pixel bitmap you draw yourself (A to Z, 0 to 9, . , ! ? ' - $ % : /), 1 font-pixel gap between letters (6 px advance per glyph cell). Upper case only.
- Size: 8 screen px per font pixel at 1080p: caps 56 px high, 40 px wide, 48 px advance. Drawn on the 1080p overlay, not inside the 960x540 render, so edges stay crisp.
- Outline: thick black, 5 px around every lit font pixel; drop shadow offset (3, 7) px in black.
- Colours: word being spoken #ffe23a, words already said #ffffff, upcoming words in the chunk #b8b8b8.
- Position: bottom by default, baseline 150 px above the bottom edge (about 86% of height); "middle" or "top" if asked or if a face would be covered.
- Chunks: at most 3 words or 15 characters; break at punctuation, at pauses over 0.35 s, and after 2 words if they already reach 11 characters. Chunk shows from 0.02 s before its first word to 0.02 s before the next chunk (if the gap is under 0.7 s) or 0.3 s after its last word (0.6 s for the final chunk).
- In-world text (signs, counters, "-$100" pops) uses the same pixel font on canvases inside the 3D scene, pixel scale 2 to 4 on a 64 to 256 px canvas.
- Clean plate: captions off is one switch.

### Sound

- Voice: a lively storyteller, 165 to 185 wpm, slightly wry. If the user gives an existing video, its audio is the voice.
- SFX (my suggestions, the source film only muxed its original audio): pop on floaters and cards (-8 dB), whoosh on every whip pan (-6 dB), thud on a slump or a door (-8 dB), ding on a counter landing (-10 dB), blip on each face change in a close-up (-14 dB), riser into the payoff line, tick for counters at most 8 per second.
- Music: a light lounge or chiptune-flavoured loop, ducked under the voice; no lyrics.
- Loudness about -14 LUFS, voice 12 dB or more above music while speaking (see K5).

### Route 0: the shipped engine

This style ships as a standalone pack with its own renderer: `packs/ps1-lowpoly-video/` in the engines folder (`node TOOLS/engine.mjs where` prints that folder). Read the pack's own SKILL.md and follow its setup; it brings its template project, scene API and render scripts. Use the pack for whole videos when it is there. The voice, captions and mix steps (K3 to K6) work the same with our tools. Without the pack, build the style from scratch with Route A below.

### Route A: three.js

1. Project: `node TOOLS/new.mjs my-film --size 1920x1080 --fps 30 --dur 50`. Voice in `my-film/audio/voice.wav`.
2. Words: `node TOOLS/captions.mjs my-film --audio audio/voice.wav --script script.txt --max-words 3`. Print the words as `word@seconds` per sentence and write the shot list from it (start, shot type, set, cast, action, expression on which word, camera keys, props, in-world text) before writing code.
3. Renderer: `antialias: false`, `ColorManagement.enabled = false`, output colour space linear (every hex is a literal display value). A 960x540 `WebGLRenderTarget` with NearestFilter; a HalfFloat 960x540 accumulation target for motion blur.
4. One ShaderMaterial for all 3D (snippet 1): per-vertex hemisphere + 2 dir + 6 point lights, screen-space vertex snap (snap value 480x270), affine UV option, fog, unlit flag, emissive add, alpha-test 0.5, additive option for halos. Lights live in shared uniform objects; `setLights()` is called by every shot every frame (lights are global; a shot that forgets inherits the last shot's lights).
5. Geometry helpers that return flat-normal (non-indexed) geometry: box, cylinder (5 to 8 sides), sphere (6 to 10 x 4 to 6), cone, plane(w, h, segX, segY). `canvasTex(w, h, drawFn, { mip })` with NearestFilter.
6. Cast builder: `makePerson(opts)` returning `{ root, hips, spine, neck, head, arms:[{sh, el, hand}], legs:[{hip, knee}], setFace(name, lt) }`. A pose is a plain object of joint angles applied absolutely (shoulder pitch negative raises the arm forward, about -1.5 horizontal, -2.8 overhead; knee positive bends). Layer `idle(lt)` under every pose.
7. Billboards (halos, floaters, signs facing camera): orient them in the render step after the camera's final position for the frame, never by copying the camera quaternion inside the shot update (they come out mirrored).
8. Shots: `[{ start, whipIn, whipOut, build() -> { scene, camera, update(lt) -> { blur, shutter, fade, flash } } }]` sorted by start; each lasts until the next. `renderAt(t)` builds a new shot once, disposes the old scene, calls update, applies whip yaw, renders N subframes at lt - shutter x k / N into the accumulation target (weight 1/N) if blur > 1, then the post pass.
9. Post pass (snippet 2) on a full-screen quad drawing the 960x540 result into the 1920x1080 `film` canvas: sample at pixel centres (hard x2 pixels), add Bayer / 40, quantise to 31 steps, flash, fade.
10. Captions: a 1920x1080 2D overlay canvas over `film`; read `captions.json` in `FILM.ready`; draw the chunk active at t with snippet 3. Colour each word by `t` vs its s/e.
11. Check: `node TOOLS/preview.mjs my-film --t 2.0`, then `--sheet 12` after every batch of shots, and once with enough frames to see every 3 s. Then cues.json (whoosh at whip cuts, pop at floaters, ding on counters), `node TOOLS/mix.mjs my-film --voice audio/voice.wav --music audio/lounge.mp3 --cues cues.json`, `node TOOLS/render.mjs my-film --audio out/mix.m4a`. Check bitrate with ffprobe; under about 20 Mbps, re-encode the video with libx264 CRF 14 and copy the audio.

Snippet 1, the core of the vertex shader (illustrative, lights trimmed to one point):

```js
const ps1Vert = /* glsl */`
uniform vec3 uAmb, uSky, uGround, uDirDir, uDirCol, uPtPos, uPtCol;
uniform float uPtRange, uFogNear, uFogFar; uniform vec2 uSnap;
varying vec3 vLight; varying vec2 vUv; varying vec3 vUvw; varying float vFog;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec3 n = normalize(mat3(modelMatrix) * normal);
  vec3 L = uAmb + mix(uGround, uSky, n.y * 0.5 + 0.5);
  L += uDirCol * max(dot(n, -normalize(uDirDir)), 0.0);
  vec3 d = uPtPos - wp.xyz; float k = clamp(1.0 - length(d) / uPtRange, 0.0, 1.0);
  L += uPtCol * k * k * max(dot(n, normalize(d)), 0.0);   // quadratic falloff to 0 at range
  vLight = L;                                             // per-vertex: Gouraud
  vec4 mv = viewMatrix * wp; vec4 cp = projectionMatrix * mv;
  if (cp.w > 0.0) { vec2 s = cp.xy / cp.w; s = floor(s * uSnap + 0.5) / uSnap; cp.xy = s * cp.w; }
  vUv = uv; vUvw = vec3(uv * cp.w, cp.w);                 // fragment: uv = mix(vUv, vUvw.xy / vUvw.z, uAffine)
  vFog = clamp((-mv.z - uFogNear) / max(uFogFar - uFogNear, 0.01), 0.0, 1.0);
  gl_Position = cp;
}`;
// uSnap = vec2(480.0, 270.0): steps of one 960x540 pixel; skies and stars use a material with the snap off
```

(Why the affine technique works: the GPU interpolates `uv * w` and `w` perspective-correctly, so their ratio `vUvw.xy / vUvw.z` is the UV interpolated linearly in screen space, the warped look; `vUv` is the correct one. `uAffine` 0 to 1 blends between them.)

Snippet 2, post fragment (illustrative):

```js
const ps1Post = /* glsl */`
uniform sampler2D tSrc; uniform vec2 uRes; uniform float uFade, uFlash; varying vec2 vUv;
float b2(vec2 p){ p = mod(floor(p), 2.0); return p.x * 2.0 + p.y * 3.0 - 4.0 * p.x * p.y; }
float bayer4(vec2 p){ return (4.0 * b2(p) + b2(floor(p * 0.5))) / 16.0; }
void main(){
  vec2 px = floor(vUv * uRes);                       // uRes = 960x540: hard x2 pixels
  vec3 c = texture2D(tSrc, (px + 0.5) / uRes).rgb;
  c += (bayer4(px) - 0.5) / 40.0;
  c = floor(clamp(c, 0.0, 1.0) * 31.0 + 0.5) / 31.0; // 15-bit colour
  c = mix(c, vec3(1.0), uFlash) * (1.0 - uFade);
  gl_FragColor = vec4(c, 1.0);
}`;
```

Snippet 3, pixel caption drawing (illustrative):

```js
// GLYPH['A'] = ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'] ... write all 5x7 rows yourself
function drawWord(ctx, str, x, y, S, col) {            // S = 8 px per font pixel
  const cells = [];
  [...str].forEach((ch, i) => (GLYPH[ch] || GLYPH['?']).forEach((row, r) =>
    [...row].forEach((v, c) => { if (v === '#') cells.push([x + (i * 6 + c) * S, y + r * S]); })));
  ctx.fillStyle = '#000';
  for (const [cx, cy] of cells) ctx.fillRect(cx + 3, cy + 7, S, S);        // drop shadow
  for (const [cx, cy] of cells) ctx.fillRect(cx - 5, cy - 5, S + 10, S + 10); // 5 px outline
  ctx.fillStyle = col; for (const [cx, cy] of cells) ctx.fillRect(cx, cy, S, S);
  return str.length * 6 * S;                                                  // advance
}
```

### Route B: Blender MCP

Honest verdict first: Blender cannot do the two signature artefacts. Screen-space vertex snapping and affine texture warp do not exist in EEVEE or Cycles, and lighting is per-pixel, not per-vertex. You get a clean low-poly film with pixel faces and pixel colour depth, which reads as "retro low-poly" but steadier than the real thing. Use it when the user wants an editable .blend or already has rigged low-poly characters there.

1. Engine EEVEE (`'BLENDER_EEVEE_NEXT'` in 4.2 to 4.x, `'BLENDER_EEVEE'` before and in 5.x; check the name in your version). Resolution 960x540, 100%, fps 30. `scene.render.filter_size = 0.0`. Shadows on, soft shadows off, no bloom, no AO, no screen-space reflections.
2. Colour management: view transform "Standard", look None. AgX/Filmic would flatten the saturated lamp colours.
3. Camera: lens 33 mm with `sensor_fit = 'VERTICAL'`, `sensor_height = 24` (40 deg vertical); close-ups 40 to 45 mm (32 to 35 deg), wides 28 mm (about 46 deg). Two keyframes per shot with Bezier ease; add a Noise modifier on rotation X and Z F-curves (strength 0.25 deg, scale 40 frames) for handheld.
4. Lights (watts are my starting values, tune on a test frame): pendant lamps as Point lights 40 to 80 W, colour #ffc080, radius 0.05 m, custom distance (cutoff) 3 to 4 m; one Sun at strength 0.4, colour #9090a0 from above; World colour #303030 strength 1.0 as the ambient floor. Close-ups: Area light 30 W, size 0.5 m, plus world #3a3034.
5. Geometry: build from primitives with low segment counts (UV sphere 8 x 6, cylinders 5 to 8 vertices), shade flat (`bpy.ops.object.shade_flat()` or polygon `use_smooth = False`). Characters: the same proportions as in Cast, parented to an armature (bones: hips, spine, neck, head, upper_arm, forearm, hand, thigh, shin per side); rigid parenting per part is enough.
6. Jitter substitute: a Geometry Nodes modifier placed after the Armature modifier: Set Position with Position > Vector Math (Snap, increment 0.015 m). Moving and deforming parts now step in 1.5 cm jumps; static scenery stays still.
7. Textures: canvas-style images made in Python (`bpy.data.images.new('carpet', 64, 64)` then write `image.pixels`), Image Texture interpolation "Closest", into Diffuse BSDF (Principled is fine with roughness 1, specular 0).
8. Faces: a separate face mesh (the front quads of the head) with an Image Texture set to source "Image Sequence"; render each expression as one 64x64 frame of that sequence from Python; key `image_user.frame_offset` (check the property is animatable in your version; if not, swap materials per shot) to change expression on the word.
9. Fog: World Volume Scatter off; use the Mist pass (start 15, depth 30) mixed toward the fog colour in the compositor.
10. Colour depth: compositor Separate Color > Math Multiply 31 > Math Round > Math Divide 31 per channel > Combine Color. Dither via ffmpeg afterwards is easier: render PNGs, then `ffmpeg -framerate 30 -i f%04d.png -vf "scale=1920:1080:flags=neighbor" -c:v libx264 -crf 14 -pix_fmt yuv420p body.mp4`.
11. Motion blur only on blur shots: `scene.render.use_motion_blur = True`, shutter 0.5 for those frame ranges (keyframe it).
12. Captions: burn with the overlay page from K4 using the pixel-font settings above, then `node TOOLS/mix.mjs my-film --voice audio/voice.wav --cues cues.json --mux body.mp4`.

Flat-shaded low-poly limb with a closest-filtered texture (illustrative):

```python
import bpy
def limb(name, r1, r2, length, mat):
    bpy.ops.mesh.primitive_cone_add(vertices=5, radius1=r1, radius2=r2, depth=length)
    ob = bpy.context.active_object; ob.name = name
    for p in ob.data.polygons: p.use_smooth = False
    ob.data.materials.append(mat); return ob
def pixel_mat(name, img):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; tex = nt.nodes.new('ShaderNodeTexImage')
    tex.image = img; tex.interpolation = 'Closest'
    nt.links.new(tex.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    return m
sleeve = pixel_mat('sleeve_tweed', bpy.data.images.new('tweed', 32, 32))
limb('Hero_UpperArm_R', 0.085, 0.075, 0.32, sleeve)
```

### Which route when

three.js is clearly better: the wobble, affine warp, Gouraud lighting and 15-bit dither are the look, and they cost one custom shader; frames are pure functions of t and render in parallel. Choose Blender only for an editable .blend, existing rigged characters, or a deliberately steadier "clean retro" variant, and tell the user the vertex wobble will be an approximation.

### Shot cards

#### P45 Airport gate walk film
- Makes: a complete 50 s PS1-style low-poly film with voiceover, a small cast, pixel captions and sound
- Route: three.js
- Settings: 1920x1080, 30 fps, 50 s, internal 960x540 upscaled x2, vertex snap to whole internal pixels, 15-bit colour + Bayer, pixel captions on

~~~text
Make a 50 second PS1-style low-poly film about [TOPIC: why airports make you walk so far to reach your gate].

Look: render at 960x540 and upscale x2 with hard nearest pixels to 1920x1080, 30 fps. Faceted low-poly geometry, per-vertex lighting, vertex positions snapped to whole pixels of the 960x540 render every frame (visible wobble), affine texture warp 0.4 on floors and walls, final colour quantised to 32 levels per channel with a 4x4 Bayer dither. No CRT, scanline or bloom filters. Textures are tiny code-drawn canvases (16 to 128 px, nearest filtering). Everything original: no logos, no real airline names.

Cast: a tired traveller (navy hoodie #2a3a6a, rolling suitcase), a smug terminal planner in a grey suit with a red tie, two or three seeded background passengers. Realistic proportions: hips 0.94 m, head centre 1.62 m. Faces are 64x64 pixel-art textures that change expression on the words (confused, shock, smug, devastated, relieved). Idle breathing on everyone.

Set: one long terminal (subdivided 0.5 m floor quads, patterned carpet, glass wall canvas with a sky, moving walkway, duty-free shop "SKYMART" with glowing pixel sign, gate sign "GATE 88"). Cool light #9090a0 with warm shop lamps #ffc080 as point lights of 3 to 4 m range, fog #101018 from 15 to 45 m.

Shots: 15 to 20 shots of 1.5 to 4 s cut on clauses: wide establishing, top-down of the terminal as a maze, a POV of a sign arrow, an insert of a hand on the suitcase handle, the planner's close-up rubbing his hands, a counter of steps ticking up, a slumped traveller at the gate, a final over-the-shoulder shot.

Motion: slow push-ins on key lines, subtle handheld always, whip pans with motion blur on two energetic cuts, a snap zoom FOV 60 to 40 in 0.3 s on the reveal. Floating "$" and "?" sprites as metaphors.

Words on screen: 5x7 pixel font captions, 56 px caps, 2 to 3 words, thick black outline, current word yellow #ffe23a, others white, 150 px from the bottom.

Sound: lively narrator about 175 wpm, airport room tone, whoosh on whips, ding on the step counter, light music ducked under the voice.

Checks: show me one test frame at 2.0 s and a 12-frame contact sheet before the full render.
~~~

#### P46 Diner reaction close-up
- Makes: a 3.5 s close-up where one character's pixel face reacts on two words
- Route: three.js
- Settings: 1920x1080, 30 fps, 3.5 s, internal 960x540 x2, FOV 34 to 32, warm close-up light, captions on

~~~text
Make a 3.5 second PS1-style low-poly close-up for the line [LINE: "Then the bill arrived. Forty-two dollars for toast."].

Look: render at 960x540, upscale x2 with hard pixels to 1920x1080, 30 fps. Per-vertex lit faceted geometry, vertices snapped to whole pixels of the 960x540 render, colours quantised to 32 levels per channel with 4x4 Bayer dither. Original character, no real person.

Character: a woman in her 30s, short bob of dark hair #2a1a14 (flush cap, bangs lying 0.7 rad over the forehead, behind the face plane), mustard cardigan #c89a3a with a 32 px knit texture, pearl-less collar. Head an 8x6 segment sphere, face a 64x64 pixel texture: starts "happy" (arched eyes, smile), switches to "shock" (wide eyes, o mouth, brows up 0.8) exactly on "bill", then to "devastated" (closed sad eyes, wavy mouth, a pixel sweat drop) on "toast". She blinks once in the first second.

Set: a diner booth corner: red vinyl seat #8a2a2a, chrome edge, a 0.5 m-quad table with a checker canvas, a toast plate and a slip of paper reading "$42.00" in pixel font, a hanging lamp behind her as a point light #ffc080, range 3 m, with a soft halo. Ambient fill #3a3034, fog #100808 from 6 to 14 m.

Camera: FOV 34 to 32 deg push-in, camera at 1.35 m height, 0.9 m from her face, slightly to her left; gentle handheld (0.004 rad). Her hands stay below the chin, never covering the face.

Words on screen: 5x7 pixel font captions, 56 px caps, thick 5 px black outline, current word #ffe23a, said words white, upcoming #b8b8b8, max 3 words, 150 px from the bottom.

Sound: diner room tone, a blip on each expression change, a low thud on "toast".

Checks: show me test frames at 0.4 s, 1.6 s and 3.2 s before rendering; the face must be front-lit and fully visible in all three.
~~~

#### P47 Hotel corridor whip chase
- Makes: a 4 s energetic chase shot with whip pans in and out and motion blur
- Route: three.js
- Settings: 1920x1080, 30 fps, 4 s, internal 960x540 x2, whip 0.16 s each side, blur 4 subframes 0.05 s, fog near 4 far 18 m

~~~text
Make a 4 second PS1-style low-poly chase shot for the line [LINE: "So he ran. Down the corridor, past room after room, looking for any way out."].

Look: 960x540 rendered, upscaled x2 with nearest pixels to 1920x1080, 30 fps. Faceted low-poly, per-vertex lighting, vertex snapping to whole pixels of the 960x540 render, affine texture warp 0.5 on the carpet and wallpaper, 15-bit colour with 4x4 Bayer dither. All original: the hotel is the invented "Hotel Marrowgate".

Set: a long hotel corridor 2.2 m wide, 30 m long, floor in 0.5 m quads with a maroon-and-gold carpet canvas (64 px, repeated), wallpaper canvas with a stripe, wall sconces every 3 m as point lights #ffb070 range 2.5 m with halos (use the 6 nearest the runner), doors with pixel-font numbers 401 to 420, a glowing green exit sign at the far end. Fog #0a0606 from 4 to 18 m so the end dissolves.

Cast: a man in a rumpled white shirt and loose tie, realistic proportions, face texture "shock" then "determined" on "way". Running pose: legs swing 0.55 rad, knees up to 0.8, arms pumping, root moving 4 m/s toward the camera.

Camera: starts low (0.9 m) and backs away ahead of him, FOV 46, handheld amount doubled. Whip pan in: yaw ramp from 0.9 rad to 0 over the first 0.16 s; whip pan out over the last 0.16 s. Motion blur 4 subframes over 0.05 s during the whips and while he passes the camera; the rest crisp.

Words on screen: pixel captions, 56 px caps, 5 px black outline, current word yellow #ffe23a, max 3 words, bottom at 150 px.

Sound: footsteps on carpet (soft thuds every 0.3 s), whoosh on both whips, a riser under the last second.

Checks: show me frames at 0.1 s, 2.0 s and 3.9 s; the runner's face must be visible at 2.0 s and no sconce may block it.
~~~

#### P48 Token kiosk POV insert
- Makes: a 3 s first-person insert where a hand trades coins for a token and a counter pops
- Route: either (better: three.js)
- Settings: 1920x1080, 30 fps, 3 s, internal 960x540 x2, FOV 50 POV, unlit screen, floaters, captions on

~~~text
Make a 3 second PS1-style low-poly POV insert for the line [LINE: "Real money goes in. Shiny tokens come out. And just like that, it stops feeling like money."].

Look: render at 960x540, upscale x2 with hard pixels to 1920x1080, 30 fps. Per-vertex lit faceted meshes, vertex snapping to whole render pixels, 32-level colour with Bayer dither, tiny nearest-filtered canvas textures. Everything invented: the arcade is "Pixie Pier Arcade", tokens show a star, no real currency art.

Scene: first-person view at 1.5 m height, FOV 50, looking down 25 deg at a token kiosk: a slanted metal panel (#80848f to #c3d2dd), a coin slot, a tray, and a small screen (unlit, pixel font) that reads "CREDITS 0" then counts to "CREDITS 20" in steps. Background: blurred-by-fog arcade cabinets with glowing marquees in #ff3ea5 and #19d3e8, fog #120a18 from 3 to 10 m. One warm point light #c0a080 above the kiosk, range 2.5 m.

Action: from the bottom of the frame a hand and sleeve enter (palm box plus five finger boxes, sleeve a 5-sided cylinder in denim canvas) holding a stack of 4 coins. 0.0 to 1.0 s: hand moves to the slot; coins drop with a springy pop. 1.0 to 2.0 s: 20 gold tokens (#d9a62a, star canvas) spill into the tray with seeded bounces, all computed from time. 2.0 to 3.0 s: the counter lands on 20 on the word "tokens"; small "+" sparkles float up and fade over 1.2 s. Slow push-in of 0.2 m, gentle handheld.

Words on screen: 5x7 pixel captions, 56 px caps, 5 px black outline, current word #ffe23a, said words white, 3 words max, 150 px from the bottom; keep them clear of the screen on the kiosk.

Sound: coin clinks as ticks, a cascade of pops for the tokens, a ding on the counter.

Checks: show me frames at 0.5 s, 1.5 s and 2.6 s; the hand must hold the coins until the slot, nothing floats.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| A huge flat-coloured block filled part of the frame | The camera was inside or just behind a prop (cabinet, pillar, chair back, a head): move the camera or test the camera-to-subject line against prop bounds; remove the prop for that shot |
| The hero's key line was seen from behind | Characters face +Z: put the camera on the side they face (for a seated hero facing -Z, the camera goes at lower Z) and hide whatever stands there |
| Floating signs and tags came out mirrored | They copied the camera rotation before the camera moved that frame: orient billboards in the render step after the final camera update |
| Seated extras faced away from their table | Chair yaw and body yaw differed by pi: set rotation.y = atan2(dx, dz) toward the table |
| People floated or sank into the floor | Standing root y = 0; seated root y about 0.02 at the chair with hips at 0.52 m on a 0.55 m seat |
| The scene was nearly black | Only far lamps were lit, or the shot forgot to set lights: add a point light near the subject, raise ambient, set lights every frame in every shot |
| Faces washed out or got a harsh dark jaw | Point light too strong or too close, ambient too low: close-ups get ambient about #3a3034 plus one soft key, point colours at most #c0 per channel |
| Daylight still showed after "they covered the windows" | Window covers defaulted to open: default to covered and open them only in the shots before that beat |
| A hand covered the face in a close-up (drinking, smoking) | Reduce the arm angle, or bring a separate hand-and-sleeve prop in from below the frame |
| A glass or lighter floated without a hand | Props placed by maths drift: put them at the hand's world position every frame, or use a hand prop |
| Sign text was cut off at the frame edge | Wrong screen side for this camera: work out which world axis is screen-left, move the sign or pull the camera back |
| Tables overlapped in a "rearrange" shot | Hand-picked targets collide: generate the layout (e.g. a maze by depth-first search) and animate from a neat grid to it |
| Hair read as spikes, a bell or bars across the face | Pieces stuck out of the skull or hung in front of the face: keep them flush with the cap, front strands behind the face plane, bangs at about 0.7 rad |
| Frames flickered between shots rendered by different workers | State accumulated across frames (`+=`, unseeded random): compute everything from local time, seeded PRNG only |
| Big floors stayed flat-lit, lamps did nothing | Per-vertex lighting needs vertices: subdivide floors and walls into about 0.5 m quads |
| Textures shimmered on floors in wides | Add mipmaps to floor and wall canvases (keep nearest magnification) |
| Low-res render looked blocky, faces unreadable | 320x240 was too coarse: render 960x540 and upscale x2 |
| The upload looked smeared and blocky | Dither and vertex jitter need bitrate: encode about 40 Mbps (CRF 14) |
| The film felt like a prototype | Faces did not act and poses were stiff: change expression on the word every shot, idle motion under every pose, motivated lamp light with halos and pools, blob shadows, dressed sets |

### Ship check

- [ ] Test frame at 2.0 s: one render pixel = exactly 2x2 screen pixels; colour values fall on 32 levels per channel (sample 10 pixels).
- [ ] Vertex wobble visible on moving objects across 3 consecutive frames; skies and signs steady.
- [ ] No CRT, scanline, bloom or chroma effects anywhere.
- [ ] Every shot calls its own lights; no near-black frame unless the script says dark (mean luma above about 0.12).
- [ ] Hero faces visible and front-lit on their key lines; never the back of the head on a key word.
- [ ] No camera inside geometry, no pillar or chair back covering the subject (contact sheet every 3 s).
- [ ] Expression changes land within 2 frames of their words (check 5 words).
- [ ] Every shot 1.5 to 4 s, cut 0.05 s before the sentence; no run of 3 same-size shots.
- [ ] No mirrored signs, no clipped sign text, no floating props, no feet through floors.
- [ ] Captions: max 3 words / 15 characters, 56 px caps, 5 px black outline, current word #ffe23a, not over a face.
- [ ] Two renders of the same frame are pixel-identical (determinism).
- [ ] Fade in 0.25 s at the start, fade out 0.8 s at the end.
- [ ] Mix about -14 LUFS, voice clearly over music; SFX on whips, pops, counters.
- [ ] Final mp4 bitrate about 40 Mbps (ffprobe); no blocking in dithered gradients on a frame grab.
- [ ] All characters, signs, names and textures original; no platform logos or catalogue assets.

---

## S12. PS1-style shorts (vertical, hard cuts, wobbling low-res 3D)

A 9:16 explainer short that looks like a first-generation 3D console game: vertices that snap to a coarse pixel grid and wobble as the camera moves, textures that swim on big polygons, per-vertex lighting, 15-bit colour with ordered dither, chunky nearest-neighbour pixels. It is lit BRIGHT and readable (a fun explainer, not console horror), cut hard on every clause, and tells ONE strange thing as ONE cause-and-effect chain in 30 to 40 s. The 3D is drawn at 540 x 960 and scaled up by whole numbers to a crisp high-resolution master. This is the vertical shorts format with measured pacing, copy and voice rules; the 16:9 "PS1-style low-poly film" chapter with pixel faces is a different format. Every character, face, prop and sign is original geometry: no platform logos, no console or game covers, no catalogue assets.
**Best route:** three.js (vertex snap, affine warp, per-vertex light and Bayer dither are a few lines of shader; Blender cannot do the first three honestly).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 9:16 only |
| Master resolution | 1080 x 1920 (x2) or 2160 x 3840 (x4) |
| Internal render | 540 x 960, vertex snap step 1.5 internal px (grid of 180 x 320 cells); a chunkier variant is 360 x 640 with snap 1 (x3 to 1080) |
| Upscale | Nearest neighbour, whole-number factor only. Draft and phone copies also scale with nearest |
| Frame rate | 30 fps, every frame rendered; motion is smooth, the wobble comes from the snap |
| Vertex snap | Clip-space XY rounded to the snap grid each frame |
| Affine warp | Screen-linear UV mix: props 0.7, floors, walls and ceilings 0.35 to 0.4; sky domes 0. Subdivide every face to max edge 0.5 m (0.35 m on hero floors) |
| Lighting model | Per-vertex (Gouraud) with half-Lambert wrap 0.35; at most 8 point + 2 directional lights per frame (the 8 nearest the camera) |
| Colour depth | 5 bits per channel (32 levels), 4 x 4 Bayer ordered dither at strength 0.5 (night 0.55) |
| Textures | Painted by code at 16 to 128 px, about 64 texels per metre (small macro props 256 to 512 texels/m), posterised to 5 bits, nearest filter, no mipmaps, binary alpha |
| Post per look | day: bloom 0.22 above 0.86 (knee 0.1), vignette 0.16, grain 0.012, contrast 1.06, saturation 1.12, highlight shoulder 0.8. interior: bloom 0.28 above 0.82, vignette 0.20, grain 0.012, saturation 1.10, exposure 1.02. night: bloom 0.45 above 0.70, vignette 0.25, grain 0.015, contrast 1.08. void: bloom 0.35 above 0.78, vignette 0.12, grain 0.01, saturation 1.15. Bloom at quarter resolution. Hard limits: bloom 0.3 or less on day/interior, vignette 0.2 or less, grain 0.015 or less |
| Light rig, bright office | ambient `#4e4a44`, hemisphere sky `#9a968e` / ground `#5a4c3c`, near-white key `#fff0d8` 0.62 from high front-left, ceiling troffer point `#fff4e4` 0.85 range 6.5 m, cool screen point `#a8c8ff` 0.7 range 1.8 m (two-temperature rule) |
| Light rig, concept void | ambient `#2a2a30`, hemisphere `#8a8a9a` / `#2a2a30`, white key 0.8 from front-top-left, cool rim `#c8d8ff` 0.35 from right |
| Key light colour | Saturation under 0.15; the colour of a set comes from ambient, fog, emissives and the grade, never from tinted keys |
| Fog | Per-vertex linear; background colour = fog colour always. Bright office `#e0d8c8` from 6 to 16 m; void black from 30 to 60 m |
| Shadows | No shadow maps. Soft blob shadow decal under every grounded object (flat core 35% or more), plus vertex-colour darkening at floor contact |
| Palette | caption yellow `#ffe52a`, big-number green `#6aff3a`, impact pink `#ff3a8a`, callout leader `#ffe14a`, outline black `#101010`; sets saturated primaries with near-white highlights, no crushed blacks |
| Fonts | Captions: bold Arial-style sans (Arimo Bold or Liberation Sans Bold, open licence). Big numbers: a 900-weight black sans (Archivo Black or similar). Diegetic screens and HUD: VT323 (16 / 20 / 24 / 32 px internal), Silkscreen (8 / 16), Press Start 2P (titles 8 / 16). All drawn at internal resolution with alpha thresholded, so glyphs are hard pixels |
| Camera | Vertical FOV 45 deg default (29 mm on a 24 mm-tall sensor), 40 deg for close-ups (33 mm), 50 deg for voids (25.7 mm). Elevation 5 deg. Eye height 1.6 m standing, 1.2 m seated. Face close-up about 0.55 m at 40 deg; full body about 3.2 m at 45 deg. Clearance 12 cm from any surface (3 cm on macro with near plane 0.01) |
| Subject fill | ECU 100%, CU 90%, MCU and MS 85%, full shot 82%, insert 80%, wide 50% of the limiting frame dimension; never under 25% |
| Shot length | 1.0 to 3.5 s, median 2.3 s, mean 2.8 s; punch words 0.4 to 1.0 s; about 13 shots (6 to 20) in a 34 s short |
| Cuts | Hard cuts landing 0.05 s before the anchor word. No fades in or out, no black dips. Match-dissolve 0.35 s only when the SAME framing changes state. White flash 0.4 strength, 2 to 3 frames, only on impacts. Same-set cuts change angle by 20 deg or more, or distance by 0.6 m or more |

### Cast

- Proportions (50th percentile, metres): stature 1.75 (women 1.63), eye 1.63, shoulder 1.44, elbow 1.08, hip joint 0.92, knee 0.50, seated eye 1.20, shoulder breadth 0.42, head 0.23, upper arm 0.30, forearm 0.26, hand 0.19, thigh 0.44, shin 0.42.
- One recurring everyman protagonist of your own design, in a costume that contrasts with every set wall (a jacket colour that matches the wallpaper makes him read as two different people). Extras get role costumes that read at 540 px: white coat, orange jumpsuit, hi-vis vest, pilot epaulettes.
- Build A (primitives, recommended): jointed low-poly body from tapered, 45 deg chamfered prism blocks (pelvis, belly, V-shaped chest), not plain boxes; flat textured fronts for clothing (seams, pockets, belt, laces painted in the 64 texel/m texture). Head: a shaped low-poly skull (jaw, chin, brow ridge, cheekbones) with ONE continuous wrap texture (512 x 256, face centred at u = 0.5) holding skin shading, hair region, and a dynamic layer for eyes, brows and mouth. Hair: a shell with a ragged hairline that hugs the skull, ending above the ears and above the eyebrows.
- Faces: 12 exaggerated expressions (neutral, smile, grin, shock, scared, sad, angry, pain, sleep, scream, smug, confused) plus blink and eye look. Expressions are big: the reference style lives on screaming, shocked and dead-eyed faces.
- Hands: never straight flat boards. Give every pose a relaxed finger curl (fingers about -0.55 rad, index -0.4 rad) unless the pose sets them (point, cheer).
- Build B (rigged GLB): a CC0 low-poly character (3 to 8k triangles, humanoid rig) plus a CC0 universal animation library (Quaternius publishes one). Re-material it with the PS1 shader, resample its base colour to 256 px and posterise to 5 bits; multiply light by 0.8 to 0.9 if the texture was painted bright.
- POV first-person hands appear in about 40% of reference shorts: arms 0.075 m either side of centre, raised 0.2 m, rolled inward, thumbs attached on the front of the held object.
- Never: a real person's likeness, a mascot or character that resembles a known game hero, a face texture that changes projection inside one triangle, a body with parts missing (remove the whole body or nothing).

### Stages

- Real sizes: desk and table top 0.74 to 0.76 m (depth 0.6 to 0.75), kitchen counter 0.90 x 0.60, bar 1.05, chair seat 0.45 (depth 0.42), sofa seat 0.42, bed top 0.55 to 0.6, door 2.03 x 0.91 with handle at 0.95 to 1.0, window sill 0.9 and head 2.1, ceilings 2.44 to 2.7 home / 3.0 or more commercial, 20 inch CRT 0.5 x 0.45 x 0.48, phone 0.072 x 0.15 x 0.008. Street: lane 3.5 to 3.7, sidewalk 1.5 to 2.5 with 0.15 kerb, sedan 4.6 x 1.8 x 1.45, streetlight 6 to 10 m, storey 3.0.
- Every set is dressed: wallpaper, trim and pictures on walls, furniture on every wall, props on surfaces, parked cars and poles on streets. No empty dark rooms. Open cabinet fronts and cavities get real panels and handles, never a flat near-black box (it reads as a hole).
- Coplanar things (posters, screens, labels, road lines, blob shadows) sit 12 mm off their surface with polygon offset (-2, -8); screens 3 mm in front of a bezel. Vertex snap shifts depth enough to swallow anything closer.
- Concept voids for inner or abstract beats: one object over an animated liquid-noise background (flesh red, green goo, blue water, purple, circuit, gold), fog to black.
- Fictional brands only: invent can labels, shop signs and app names. Name real things in the narration only if needed, never on a surface.
- Comparisons in 9:16 stack in depth or height, never left and right: at 45 deg vertical FOV the frame is only about 26 deg wide (under 1.2 m of width at 2 to 3 m).
- Sky domes: the far plane must exceed dome radius plus the camera's distance from the dome centre; 32 or more segments, no affine.

### Motion law

- The characters move, the camera mostly does not: locked-off or slow drift (ease with 18% soft ends), push-in for revelation, pull-out for scale, orbit 20 deg to examine an object, dolly along for a journey. Turn rate at most 45 deg/s. Deterministic handheld (smooth noise) 2 to 4 mm on macro, 6 to 10 mm in rooms, about 2 cm on walks.
- Something moves in every beat: a pose change, a prop action, or a push. Held poses breathe (chest and shoulder sway plus slow head drift).
- Reactions: hold, a 0.1 s anticipation counter-move of 12%, a 0.26 s move into the new pose with about 8% overshoot, settle. Start the reaction 0.04 to 0.12 s into the beat; the OPENING beat starts already settled so frame 1 is a clean pose.
- Walks: phase about 5.8 rad/s for 1.2 m/s, stride 0.47 to 0.6 rad, hip drop so the planted foot stays on the floor; with a clip, move the root at the clip's measured ground speed (1.1 to 1.5 m/s for a 1.75 m person). Walking in place reads floaty.
- Arm poses: mirror limb DIRECTIONS (negate x), never mirror Euler rotations (one arm comes out folded). To bring a forearm across the chest, twist the shoulder negative on the left, positive on the right. Check contact poses (folded arms, hand on face) from two angles at full size.
- Literal gags over metaphors: "a ticket" shows a ticket, "nobody in the driver's seat" shows a see-through cabin with an empty seat. Test: would this frame look different if the claim were false?
- A glitch or vanish exit removes the WHOLE body at once (visibility stutter, lateral jitter, heavy snap, bold full-width glitch bars), then match-cuts to the arrival from the same side.
- Banned: fades, black dips between cuts, cameras inside geometry, a non-subject prop owning more than 30% of the frame from under 2 m (unless a declared dirty foreground).

### Words on screen

- Captions: bold sans (Arimo Bold class), cap size about 4.2% of frame width (23 px at 540 internal = 45 px at 1080), fill `#ffe52a`, black outline 2 px internal plus a 2 to 3 px drop shadow, all lowercase, punctuation removed except ? and !, centred, centre line at 66.5% of frame height. 1 to 4 words, at most 20 characters, new group after a 0.25 s pause or a full stop. No box, no per-word highlight, one phrase at a time. Show 0.03 s before the first word, hold until the next group or 0.35 s after the last word.
- Captions are drawn at INTERNAL resolution and alpha-thresholded, then upscaled with the picture: hard pixel edges, no anti-aliasing.
- If a frame is bright behind the caption and the outline disappears, add a solid black subtitle box for that beat (era-correct) rather than enlarging the text.
- Keep the subject's centre inside x 6 to 90%, y 10 to 80%; above 62% of height while a caption shows; nothing important in the bottom 20% (platform buttons).
- Big numbers ("214 DAYS"): 900-weight black sans, 64 px internal (128 px at 1080), green `#6aff3a` (or pink `#ff3a8a` for a shock), outline `#101010` at size / 9, a 35% white gloss bar across the top third, pop-in with overshoot peaking at 1.38x. Fit the text so its width at 1.38x stays inside 96% of the distance to the nearer frame edge.
- 3D callouts: anchored to a real 3D point with a stepped 1 px leader in `#ffe14a`, a 3 x 3 px dot at the anchor, label 16 px internal with a 1 px black outline. Never fixed screen positions over moving 3D.
- Counters for list stories ("3/7") sit under the caption. Counters never run ahead of the voice.
- Diegetic text (screens, signs, notes) beats overlay text; any readable text prop is at least 3% of frame height and never under the caption.
- At most 3 numbers per short, each shown at the moment it is said.

### Sound

- Copy (the measured standard): 90 to 135 words (median 115), 29 to 49 s (median 34), 3.2 to 3.6 words/s delivered (median 3.44, about 205 wpm), first word at under 0.1 s.
- Arc: 0 to 10% hook (the weirdest concrete image, consequence inside the first sentence, name withheld); 10 to 30% setup as physical actions; 25 to 35% the turn ("You see," or "But"); 35 to 85% escalation chained with "and", "so", "but", each sentence a new picture; 85 to 100% payoff: irony, a one-line moral about the viewer, or a mid-sentence cut-off that loops. No outro, no summary, no call to action.
- Openers that work: "A man...", "If you...", "They would...", "He / She...", "When a [creature]...", "As [someone] was...". Banned: "Did you know", "In this video", "Today", "For decades", "Ever wondered".
- Craft: physical verbs (yank, snap, bolt, grind), exact odd numbers with an everyday scale ("as heavy as a pineapple"), one deadpan joke in the last 40%, commas only where a breath is natural (TTS turns every comma into dead air). A separate fact-check pass marks every claim kept, softened or removed.
- Voice: any TTS (a free local one such as Piper or a local neural voice works), fast and slightly breathless at 1.1 to 1.25x speed. Optional gap-closing: treat 10 ms windows under -55 dBFS RMS and -43 dBFS peak as silence, leave gaps under 160 ms, shrink longer gaps toward 100 ms (cap 180 ms) with 10 ms equal-power crossfades; never touch voiced audio. Typical result: 38 to 40 s raw becomes 35 to 36 s.
- Voice level -16 LUFS, -1.5 dBTP, 0.03 s lead-in, 0.6 s tail. Default is voice only. If music or effects are wanted: a quiet bed ducked under the voice, sparse effects (whoosh, blip, thud, click, riser), final -14 LUFS.
- Transcription mishears numbers and names: captions must show the SCRIPT words with the transcriber's timing; fix out-of-order times by hand.

### Route 0: the shipped engine

This style ships as a standalone pack with its own renderer: `packs/ps1-shorts/` in the engines folder (`node TOOLS/engine.mjs where` prints that folder). Read the pack's own SKILL.md and follow its setup; it brings its template project, scene API and render scripts. Use the pack for whole videos when it is there. The voice, captions and mix steps (K3 to K6) work the same with our tools. Without the pack, build the style from scratch with Route A below.

### Route A: three.js

1. `node TOOLS/new.mjs my-ps1 --size 1080x1920 --fps 30 --dur 36` (use `--size 2160x3840` for a 4K master; the internal render stays 540 x 960). Fonts and any GLB go in `my-ps1/assets/`.
2. Script (rules in Sound), voice, then `node TOOLS/captions.mjs my-ps1 --audio audio/voice.wav --script script.txt --max-words 4`. Check that every script word came back; fix numbers in `words.json`.
3. Beat list: one beat per clause, start = anchor word onset minus 0.05 s, the first beat at 0. Store anchors as phrases and look them up in `words.json`, so a new voice re-times the whole edit. All in-shot timings are relative to the beat start or a word, never absolute seconds.
4. Renderer: `antialias: false`, `setPixelRatio(1)`. Render the scene into a `WebGLRenderTarget(540, 960)` with depth, `NearestFilter`, then a fullscreen pass to the 1080 x 1920 `film` canvas (Snippet 2). Use the same nearest scale for the overlay.
5. Materials: one custom `ShaderMaterial` (Snippet 1) for everything lit; share the light and fog uniform objects between all materials (a `material.clone()` deep-copies uniforms and silently freezes lights and fog on the clone). Skinned meshes need the skinning chunks in the vertex shader; instanced meshes need the instance matrix, or they vanish.
6. Geometry: subdivide every plane and box so no edge exceeds 0.5 m; build floors from subdivided grids, never one big quad. Custom geometry must have normals and UVs (else it renders black). Origins at the bottom-centre contact point, fronts toward +Z.
7. Textures: `CanvasTexture` painted by code (tiles, wood, wallpaper, labels, faces), 16 to 128 px, posterised to 32 levels, `NearestFilter`, `generateMipmaps = false`.
8. Lights: pick the 8 point lights nearest the camera each frame and write them into the shared uniforms; two-temperature rule per set.
9. Characters: primitives with pose functions of time, or a GLB. For GLB clips do NOT rely on `AnimationMixer` playback state: sample each track's interpolant at the clip time and write the bones every frame (Snippet 3), restoring the bind pose first, so any frame renders identically in any order and additive head turns never pile up.
10. Overlay: a 540 x 960 2D canvas with `imageSmoothingEnabled = false`; draw captions, big numbers and callouts, threshold alpha at 0.5, then draw it over the upscaled frame with nearest scaling.
11. Check: `node TOOLS/preview.mjs my-ps1 --t 0.15` (the thumbnail frame must be a settled pose), `--t 2.0`, then `--sheet 12` and a second sheet at beat starts. Render: `node TOOLS/mix.mjs my-ps1 --voice audio/voice.wav --cues cues.json`, then `node TOOLS/render.mjs my-ps1 --audio out/mix.m4a`. Phone copy: scale to 720 x 1280 with nearest and keep it under 30 MB (K6).

Snippet 1, a PS1 surface (my own; per-vertex light, snap, affine, per-vertex fog):

```js
const U = { uRes: { value: new THREE.Vector2(540, 960) }, uSnap: { value: 1.5 },
  uKeyDir: { value: new THREE.Vector3(-0.8, -0.55, -0.15).normalize() }, uKey: { value: new THREE.Color(0xfff0d8).multiplyScalar(0.62) },
  uSky: { value: new THREE.Color(0x9a968e) }, uGround: { value: new THREE.Color(0x5a4c3c) }, uAmb: { value: new THREE.Color(0x4e4a44) },
  uFogCol: { value: new THREE.Color(0xe0d8c8) }, uFogNear: { value: 6 }, uFogFar: { value: 16 } };
const ps1 = (map, affine = 0.7) => new THREE.ShaderMaterial({ uniforms: { ...U, map: { value: map }, uAff: { value: affine } },
  vertexShader: `uniform vec2 uRes; uniform float uSnap; uniform vec3 uKeyDir, uKey, uSky, uGround, uAmb; uniform float uFogNear, uFogFar;
    varying vec3 vLight; varying vec3 vUvw; varying vec2 vUv; varying float vFog;
    void main(){ vec3 n = normalize(mat3(modelMatrix) * normal); vec4 vp = modelViewMatrix * vec4(position, 1.);
      vec4 cp = projectionMatrix * vp; vec2 g = uRes * .5 / uSnap; cp.xy = floor(cp.xy / cp.w * g + .5) / g * cp.w;
      float d = max((dot(n, -uKeyDir) + .35) / 1.35, 0.);
      vLight = uAmb + mix(uGround, uSky, n.y * .5 + .5) + uKey * d;
      vUv = uv; vUvw = vec3(uv * cp.w, cp.w); vFog = smoothstep(uFogNear, uFogFar, -vp.z); gl_Position = cp; }`,
  fragmentShader: `uniform sampler2D map; uniform float uAff; uniform vec3 uFogCol; varying vec3 vLight; varying vec3 vUvw; varying vec2 vUv; varying float vFog;
    void main(){ vec2 uv = mix(vUv, vUvw.xy / vUvw.z, uAff); vec4 c = texture2D(map, uv); if (c.a < .5) discard;
      gl_FragColor = vec4(mix(c.rgb * vLight, uFogCol, vFog), 1.); }` });
// vUv is perspective-correct. Interpolating (uv * w, w) and dividing in the fragment cancels the correction,
// giving the screen-linear (affine) UV of the old hardware; uAff mixes the two (props 0.7, floors 0.35).
```

Snippet 2, the final pass at master size (grade, shoulder, vignette, grain, 4 x 4 Bayer dither to 5 bits, nearest upscale):

```js
fragmentShader: `uniform sampler2D tLow; uniform float bloomAmt, vig, grain, dith, sat, con, shoulder, frame; uniform sampler2D tBloom;
  varying vec2 vUv;
  float bayer(vec2 p){ vec2 q = mod(floor(p), 4.); float i = q.x + q.y * 4.; return mod(i * 7. + floor(i / 4.) * 3., 16.) / 16.; }
  void main(){ vec2 px = floor(vUv * vec2(540., 960.));                        // nearest: one internal pixel per block
    vec2 uv = (px + .5) / vec2(540., 960.);
    vec3 c = texture2D(tLow, uv).rgb + texture2D(tBloom, uv).rgb * bloomAmt;
    c = mix(c, min(c, shoulder + (1. - shoulder) * (1. - exp(-(c - shoulder) / (1. - shoulder)))), step(shoulder, c));
    float l = dot(c, vec3(.299, .587, .114)); c = mix(vec3(l), c, sat); c = (c - .5) * con + .5;
    vec2 d = uv - .5; c *= 1. - vig * smoothstep(.2, .8, length(d * vec2(.5625, 1.)) * 1.6);
    c += (fract(sin(dot(px + frame, vec2(12.9898, 78.233))) * 43758.5453) - .5) * grain;
    c = floor(c * 31. + .5 + (bayer(px) - .5) * dith) / 31.;
    gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }`
```

Snippet 3, a GLB clip as a pure function of time (no mixer state):

```js
function makeSampler(clip, root) {
  const parts = clip.tracks.map(tr => { const [node, prop] = tr.name.split('.');
    return { obj: root.getObjectByName(node), prop, interp: tr.createInterpolant() }; });
  return (time) => { const tt = Math.min(time % clip.duration, clip.duration - 1e-4);
    for (const p of parts) { if (!p.obj) continue; const v = p.interp.evaluate(tt);
      if (p.prop === 'quaternion') p.obj.quaternion.fromArray(v);
      else if (p.prop === 'position') p.obj.position.fromArray(v);
      else if (p.prop === 'scale') p.obj.scale.fromArray(v); } };
}
// per frame: skeleton.pose(); walk(t - beat.t0); then add head turns; root.position.z = z0 + speed * (t - beat.t0)
```
(GLTFLoader strips `.` `:` `[` `]` `/` from node names, so `thigh.L` arrives as `thighL`; log the bone map of every new rig once and check both sides were found.)

### Route B: Blender MCP

Blender is a poor fit for this style. Vertex snap in screen space, affine texture warp and per-vertex Gouraud lighting are rendering-pipeline effects that EEVEE and Cycles do not expose; Geometry Nodes can only fake the snap in world or camera space, and the affine swim cannot be reproduced. What Blender does well here is the low-res render, nearest textures, the 5-bit colour, the bright two-temperature light and real character animation. Use it when the user wants Blender or already has the sets there, and accept a "clean low-poly with 15-bit colour" result, or render in Blender and push the cast and sets to three.js as GLB.

1. Save the file first (`ps1_short.blend`). Scene 30 fps, resolution 540 x 960 at 100%, frame range from the voice length.
2. Engine: EEVEE (fast; no need for path tracing at 540 px). Colour management **Standard**, look None (AgX / Filmic would compress the saturated primaries and grey the highlights the style keeps near-white). Film filter size at its minimum (check the name and range in your version); no motion blur; shadows off on lights (blob decals do the grounding).
3. Camera: sensor fit Vertical, sensor height 24 mm; lens 29 mm (45 deg), 33 mm (40 deg close-ups), 25.7 mm (50 deg voids); clip start 0.05 m (0.01 for macro).
4. Materials: Principled BSDF roughness 1, specular 0; every Image Texture node interpolation **Closest**; textures 16 to 128 px painted by code (Python PIL or a canvas exported to PNG) at about 64 texels per metre.
5. Light (bright office): world `#4e4a44` strength 1; Sun `#fff0d8` strength 2.5, angle 20 deg (soft); Area `#fff4e4` 1 x 0.3 m at 2.35 m height, 80 W (the troffer); Point `#a8c8ff` 15 W, radius 0.05 m at the screen. Mist pass for fog: start 6 m, depth 10 m, mixed toward `#e0d8c8` in the compositor.
6. Fake snap (optional): a Geometry Nodes modifier with Set Position = Snap(position, 0.01 to 0.02 m) on moving characters only. It jitters in world space, not on the pixel grid; keep it subtle or skip it.
7. Characters: import a CC0 GLB character and a CC0 animation library; actions as NLA strips; walk root speed = the clip's measured speed. Expressions: an image-texture face strip with a keyed UV offset (constant interpolation).
8. Compositor: Glare node (type Bloom where available, else Fog Glow), threshold 0.86, mix low (about 0.2); Posterize node with 32 steps for 15-bit colour; Ellipse Mask + Mix for vignette 0.16.
9. Render PNG frames, then upscale with nearest and, if you skipped the Posterize node, add the 5-bit ordered dither in ffmpeg. For example `scale=1080:1920:flags=neighbor`; for Bayer quantisation try `scale=540:960:sws_dither=bayer,format=rgb555le,format=rgb24` before the upscale, and compare one frame against the three.js look, because dither support varies by ffmpeg build. Then `node TOOLS/mix.mjs ... --mux <video.mp4>`. Captions: burn them with the overlay page at internal size and nearest upscale (K4).

```python
import bpy
s = bpy.context.scene
s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = 540, 960, 100
s.render.fps = 30
s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'
for img_node in [n for m in bpy.data.materials if m.use_nodes for n in m.node_tree.nodes if n.type == 'TEX_IMAGE']:
    img_node.interpolation = 'Closest'
cam = bpy.data.objects.get('CAM_ps1') or bpy.data.objects.new('CAM_ps1', bpy.data.cameras.new('CAM_ps1'))
if cam.name not in s.collection.objects: s.collection.objects.link(cam)
cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 24; cam.data.lens = 29; cam.data.clip_start = 0.05
s.camera = cam
bpy.ops.wm.save_mainfile()
```

### Which route when

three.js, clearly: the signature (snap wobble, affine swim, Gouraud light, Bayer 5-bit) is about 40 lines of shader, every frame is a pure function of t, and a 36 s short renders quickly at 540 x 960. Pick Blender only to model or pose a hero asset or a dense set by eye, then export GLB into the three.js project; a Blender-only render loses the wobble and the swim, which are what make it read as a first-generation console.

### Shot cards

#### P49 Whole PS1-style vertical short
- Makes: a complete 34 s 9:16 PS1-style explainer, one hard cut per clause
- Route: three.js
- Settings: 1080x1920 (or 2160x3840), 30 fps, about 34 s, internal 540x960, snap 1.5, 5-bit Bayer dither, nearest upscale

~~~text
Make a 34 second vertical short (1080x1920, 30 fps) in a PS1-style look about [TOPIC: why pilots and co-pilots are served different meals].
Look: first-generation console 3D, but lit bright and readable. Draw the 3D at 540x960 and scale up with nearest neighbour only. Vertices snap to a 1.5 px grid (visible wobble), textures swim slightly (affine 0.7 on props, 0.35 on floors and walls, faces subdivided to 0.5 m), per-vertex lighting, 15-bit colour with 4x4 Bayer dither at 0.5, code-painted textures at 64 texels per metre with nearest filtering. Bloom at most 0.3, vignette at most 0.2, grain at most 0.015. Each set has one warm and one cool motivated light; keys near-white; fog colour equals the background. Blob shadows under everything grounded. All brands, signs and characters invented.
Scene / Shots: first write a 115 word script at 3.4 words per second: the hook is a concrete picture with its consequence in the first sentence, "You see," at about 30 percent, escalation chained with and, so, but, one deadpan joke near the end, no outro. Fact-check every claim in a separate pass. One beat per clause, hard cuts 0.05 s before each anchor word, shots 1 to 3.5 s (median 2.3 s). Recurring invented hero: 1.75 m, mustard bomber jacket #c89a2a, grey trousers, short black hair, big expressive face. Sets at real sizes: an aircraft galley, a cockpit, a void with a liquid-noise background for the body-science beat.
Motion: characters act (anticipation, snap, 8 percent overshoot, settle); camera mostly locked or slow drift, 45 degree FOV, eye height 1.6 m.
Words on screen: bold sans captions, yellow #ffe52a, lowercase, 1 to 4 words, about 45 px at 1080 wide, black outline, centred at 66.5 percent height, drawn at internal resolution as hard pixels. At most 3 big green #6aff3a numbers.
Sound: voice only, fast TTS, first word under 0.1 s.
Checks: show me frames at 0.15 s and 2.0 s and a 12-frame sheet before rendering.
~~~

#### P50 POV hands hook shot
- Makes: a 2.5 s first-person opening shot with hands holding an object toward the lens
- Route: three.js
- Settings: 1080x1920, 30 fps, 2.5 s, internal 540x960, snap 1.5, LOOK interior

~~~text
Make a 2.5 second vertical opening shot (1080x1920, 30 fps), PS1-style, for the first line [LINE: "If you open a hotel minibar at 3 a.m., a sensor bills you before you touch anything"].
Look: first-generation console 3D lit bright. Render at 540x960, nearest upscale x2. Vertex snap 1.5 px (wobble), affine warp 0.7 on props and 0.35 on walls, per-vertex lighting, 5-bit colour with 4x4 Bayer dither at 0.5, bloom 0.28 above 0.82, vignette 0.2, grain 0.012. Code-painted textures, 64 texels per metre, nearest filtering.
Scene: a hotel room at night, readable: warm bedside lamp #ffd9a0 on one side, cool blue light #a8c8ff from the open minibar on the other. Minibar 0.5 m tall under a desk at 0.75 m, its shelves stocked with invented cans ("FIZZO" lime, "NORTHPEAK" water). A small red sensor LED glows on the door.
Shots: first-person POV at seated eye height 1.2 m, 45 degree vertical FOV, looking down 20 degrees. Two low-poly forearms enter from the bottom, 0.075 m either side of centre, raised 0.2 m, rolled inward; the right hand pulls the door open, the left hovers near a can. The frame is busy and lit from the very first frame, the pose already settled at 0.0 s.
Motion: the door swings 70 degrees between 0.2 and 0.9 s (eased); at 1.4 s the LED flashes and the hand jerks back (0.1 s anticipation, 0.26 s move, small overshoot). Handheld noise 6 mm.
Words on screen: big number "$12.50" in a 900-weight black sans, green #6aff3a, black outline, pops in at 1.4 s with overshoot, fitted so it never touches the frame edge at its peak, placed in the upper third. Captions lowercase yellow #ffe52a bold sans, about 45 px at 1080, at 66.5 percent height.
Sound: voice only.
Checks: show me the frame at 0.1 s (it is the thumbnail) and at 1.6 s.
~~~

#### P51 Concept void number reveal
- Makes: a 3 s abstract beat, one object over an animated liquid background with a 3D callout
- Route: three.js
- Settings: 1080x1920, 30 fps, 3 s, internal 540x960, snap 1.5, LOOK void

~~~text
Make a 3 second vertical shot (1080x1920, 30 fps), PS1-style, for the line [LINE: "because your stomach lining replaces itself every four days"].
Look: first-generation console 3D, void look: bloom 0.35 above 0.78, vignette 0.12, grain 0.01, saturation 1.15. Render at 540x960, nearest upscale. Vertex snap 1.5 px, per-vertex lighting, 5-bit colour with 4x4 Bayer dither at 0.5, nearest-filtered textures.
Scene: no room. Background: an animated liquid-noise field in flesh reds (#7a1020 to #e0506a), slowly flowing, filling the frame; fog to black far away. In the centre floats one low-poly stomach about 0.35 m tall, 300 to 600 triangles, pink #e88a8a with a darker inner fold texture painted at 64 texels per metre, turning 15 degrees per second. Lighting: white key from the upper left at 0.8, cool rim #c8d8ff at 0.35 from the right, near-white key colours only.
Shots: camera at 50 degree vertical FOV, 1.4 m from the organ, 5 degrees above, slow push of 8 cm over the shot with soft ends. Subject centre at 40 percent of frame height, filling about 60 percent of the frame width.
Motion: at "replaces" the stomach surface flickers through four quick texture swaps (2 frames each) as if renewing.
Words on screen: a 3D callout anchored to a point on the organ's surface: 1 px stepped leader in #ffe14a, a 3x3 px dot at the anchor, label "4 DAYS" in a pixel font, white with a 1 px black outline, 16 px at internal resolution; it must follow the turning organ. Captions lowercase yellow #ffe52a bold sans, about 45 px at 1080, black outline, at 66.5 percent height, hard pixel edges.
Sound: voice only; optionally one soft blip on the callout.
Checks: show me frames at 0.2, 1.5 and 2.8 s; the callout must stay above 62 percent height and never cross the caption.
~~~

#### P52 Same-framing state change dissolve
- Makes: a 3.5 s locked-off shot where one object changes state through a 0.35 s match-dissolve
- Route: three.js
- Settings: 1080x1920, 30 fps, 3.5 s, internal 540x960, snap 1.5, LOOK interior, one dissolve

~~~text
Make a 3.5 second vertical shot (1080x1920, 30 fps), PS1-style, for the line [LINE: "and after nine days in the vending machine the sandwich looked exactly the same"].
Look: first-generation console 3D lit bright: interior look, bloom 0.28 above 0.82, vignette 0.2, grain 0.012, saturation 1.1. Render at 540x960 and upscale with nearest only. Vertex snap 1.5 px, affine warp 0.7 on props, 0.35 on the floor and walls, per-vertex lighting, 15-bit colour with 4x4 Bayer dither at 0.5. Code-painted textures, nearest filtering.
Scene: an office corridor with a glass-front vending machine, 1.8 m tall, 0.9 m wide, invented brand "SNAKZ-O-MAT" on its header, rows of invented snacks, a lit interior (cool white #e8f0ff) against a warm wall lamp #ffd9a0 (two-temperature rule). Centre row: one triangular sandwich in a clear pack. A wall calendar to the left of the machine at 1.5 m height. Blob shadow under the machine.
Shots: locked-off, 40 degree vertical FOV, camera 1.3 m from the glass at 1.35 m height, the sandwich at the upper-middle of frame; only a 4 cm slow push.
Motion: from 1.6 s a 0.35 s match-dissolve to the SAME framing nine days later: the calendar page now shows a later date, dust specks on the glass, a coin on the floor, the sandwich unchanged. An invented office worker, 1.75 m, teal cardigan #2f8f88, walks past behind the machine during the second half at 1.2 m/s, feet planted.
Words on screen: big green #6aff3a number "DAY 9" in a 900-weight black sans with black outline, popping in on "nine" in the upper third. Captions lowercase yellow #ffe52a, bold sans, about 45 px at 1080, black outline, at 66.5 percent height.
Sound: voice only.
Checks: show me frames at 1.0, 1.75 and 3.2 s and confirm both halves have identical framing.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| Floor tiles and ceiling grids bent into waves near the camera | Subdivide faces to 0.5 m max edge; affine 0.35 to 0.4 on floors and walls, 0.7 on props; never one big floor quad |
| The first versions were dark, foggy and heavily vignetted, and read as console horror instead of a fun explainer | Bright looks: bloom 0.3 or less, vignette 0.2 or less, grain 0.015 or less; keep the PS1 signature in geometry, snap and textures, not darkness |
| Shots ran 4 to 7 s with black dips and fades, and the scripts were spoken 30% too slowly | Hard cut every clause, median 2.3 s, no fades, no dips; 3.2 to 3.6 words/s, first word under 0.1 s |
| Blob shadows and wall decals vanished | Vertex snap moves depth: lift decals 12 mm and use polygon offset (-2, -8); screens 3 mm off the bezel |
| Red chairs turned brown under green fluorescent light; a bedroom rendered entirely blue | Near-white keys (saturation under 0.15); colour from ambient, fog and grade; one warm and one cool source per set |
| Table tops under a ceiling light clipped to pure white | Highlight shoulder 0.8; flag any frame with more than 25% clipped pixels; give blank white screens content |
| A corridor end showed a black rectangle | Background colour = fog colour whenever geometry ends in view |
| A sky dome showed a pale polygonal hole | Far plane greater than dome radius plus the camera's offset from the dome centre; 32+ segments, no affine on domes |
| Left and right comparisons were cropped | 9:16 at 45 deg is only about 26 deg wide: stack comparisons in depth or height, label with anchored callouts |
| The first frame after each cut showed the previous beat's screen | Order per frame: reset state, then the beat sets state, then live textures redraw from it, then render |
| The opening frame caught the hero mid-flail | Start the opening beat's pose already settled; check a still at 0.1 to 0.2 s, it is the thumbnail |
| Walkers floated 7 to 25 cm at each footfall, and a character stood 15 cm above bare ground undetected | Hip drop that keeps the planted foot down, root speed = clip speed; check feet against the floor on every sampled frame, not only at set-up |
| Additive head turns on top of an animation mixer piled up frame after frame | Restore the bind pose and sample the clip yourself every frame; verify with numbers, not a still |
| Mirrored arm Euler rotations gave one-armed poses; "folded arms" showed arms out to the sides | Mirror limb directions (negate x); left shoulder twist negative, right positive; check contact poses at full size from two angles |
| The hero's cheek showed brown stripes at 3/4 angles | Never mix two UV projections inside one triangle; use one continuous wrap texture; check heads at 0, 45, 90 and 180 deg |
| Hands read as flat planks or broken forearms | Relaxed finger curl on every pose that does not set fingers |
| Big overlay words lost their first and last letters on the pop-in | Fit the text to the animation's true peak scale (about 1.38x), not the settled 1.0 or 1.15 |
| Captions vanished over a white-lit floor | Use a solid black subtitle box on bright beats |
| The gag was not visible (an opaque car for "nobody driving") | Ask whether the frame would differ if the claim were false; show the literal thing (a see-through cabin, an empty seat) |
| Fixed times stopped landing on the words after the real voice arrived | Anchor every beat and in-shot event to a phrase from the word timings, never to hand-typed seconds |
| Rig bones were not found: a prefix rule ate "rig" from "Right", and the loader turned `thigh.L` into `thighL` | Strip prefixes only with their separator; accept a bare trailing L / R; log the bone map of every new rig |
| QA passed but an independent look found counters contradicting the voice, hidden subjects and captions over key text | After your own checks, get a fresh review of sheets made from the current master, fix, then review the re-render |

### Ship check

- [ ] Internal render 540 x 960 (or 360 x 640), upscale nearest by a whole number; a 400% crop shows square pixels and visible 5-bit dither
- [ ] Two frames 1/30 s apart during a camera move show vertices jumping on the pixel grid (wobble present)
- [ ] Mean frame brightness is readable (no beat flagged dark), under 25% clipped pixels on any frame, bloom / vignette / grain within the bright limits
- [ ] Script 90 to 135 words, delivered at 3.2 to 3.6 words/s, first word under 0.1 s, every script word timed
- [ ] Hook frame at 0.1 s is a settled, busy, lit picture with action in progress
- [ ] A cut per clause: 6 to 20 shots, median 2 to 3 s, no shot over 3.5 s without a reason, no fades or black dips, dissolves only on same framing
- [ ] Every cut lands within 2 frames of its anchor word
- [ ] Every beat literally shows the noun or verb being said, and the payoff shows the punchline itself
- [ ] Subject fills 40 to 80% (never under 25%), centre inside x 6 to 90% / y 10 to 80%, above 62% height under captions, nothing key in the bottom 20%
- [ ] Same-set cuts change angle 20 deg or distance 0.6 m; camera never within 12 cm of geometry; turn rate under 45 deg/s
- [ ] Feet on the floor on sampled frames (under 6 cm gap), no feet skating on walks, no body parts through furniture
- [ ] Captions: yellow `#ffe52a`, lowercase, 1 to 4 words, about 45 px at 1080, centre at 66.5%, hard-pixel edges, readable over every frame
- [ ] Big numbers and callouts fully inside the frame on their pop-in frames; at most 3 numbers; counters match the voice
- [ ] Every brand, sign, character and face is invented; no platform logos or game covers; asset licences (CC0 / CC-BY) recorded
- [ ] Voice -16 LUFS (or -14 LUFS final if music was added); phone copy at 720 x 1280 under 30 MB
- [ ] The same frame rendered twice, in a different order, is identical

---

## S13. Hand-drawn ink and watercolour

Ink line drawings with loose watercolour washes on warm paper, drawn on stroke by stroke in sync with the narration,
with lines that "boil" at 10 fps like hand-drawn animation. Two variants: sketchbook (clean ink and wash on cream
paper) and illustrated (full-bleed tinted or dark backgrounds, pencil construction lines, hatched shadows, print
grain). Good for idea essays, science and philosophy explainers, podcast visualisers. Typical length 1 to 10 min,
16:9 (1920 x 1080, optionally 3840 x 2160), one scene per sentence or idea, 3 to 15 s each.
**Best route:** three.js harness with a plain 2D canvas (wobbly strokes, wash layers and multiply blending are
native canvas operations; Grease Pencil can approximate the ink but not the washes).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 16:9; logical canvas 1920 x 1080 (for 4K render at 3840 x 2160 and `ctx.scale(2, 2)`) |
| Frame rate | 30 fps. Motion on ones; line boil on threes: the noise seed changes every 3 frames (10 fps), at 60 fps every 6 frames |
| Paper | base `#f4ecdb`; per-pixel grain +-7 levels (blue channel x 0.9); low-frequency mottling at 180 px scale, amplitude 10 levels; 900 fibres 8 to 38 px long, half `rgba(120,95,60,0.07)`, half `rgba(255,255,255,0.18)`, width 0.5 to 1.5 px; warm vignette from 35 % of the height (clear) to 70 % of the width (`rgba(90,60,30,0.22)`) |
| Ink | `#231c18` on light grounds; `#ece5d2` on the dark navy ground |
| Wash palette | coral `#e2624b`, teal `#2f8f8a`, ochre `#e0a53a`, sage `#86a86b`, blue `#4a78b5`, plum `#8a5a8f`, rose `#e79a9a`, sky `#8cc3dd`, sand `#d9c08e`; highlight cream `#fff8ea` |
| Illustrated grounds | cream `#efe3c8`, peach `#e59a68`, sky `#cfe0e3`, wood `#d9ac72`, tile `#eee6d2`, map `#e8d6ac`, navy `#0e1024` (ink flips to cream). Alternate light and dark scenes for rhythm |
| Line weights (at 1920 wide) | default stroke 3.2 px; outlines of big objects 4 to 5 px; underlines 4 to 5 px; hatching 1.4 px; arrow heads 18 px long; second ink pass at 0.45 x width |
| Stroke wobble | path resampled every 6 px; offset = noise(i x 0.09) x 1.5 px plus noise(i x 0.5) x 0.38 px, independent for x and y; 2 passes (main at alpha 0.92, second at alpha 0.45 with its own seed) |
| Washes | resampled every 14 px; 3 layers, each at alpha (0.55 / 3) x 1.4; each layer's edge offset by a static noise of 4 px plus a boiling noise of 1.2 px; composited with multiply over the paper; edges darkened (see Route A) |
| Fonts | handwriting: Caveat or Patrick Hand (open licence) for labels and captions; a bolder hand (Caveat Bold) for headlines; any similar open-licence handwriting font. Avoid sub/superscript characters |
| Camera | 2D only. Slow push-in of 2.5 % across each scene toward (960, 480) |
| Post | sketchbook: paper texture and its vignette only. Illustrated: print grain (6 % of pixels dark specks alpha 0.24 to 0.47, 5 % light specks `#fff8e6` alpha 0.2 to 0.4) at 50 % opacity, re-offset by up to 60 px every boil step; colour pencil construction pass |
| Shot length | one scene per sentence or idea, 3 to 15 s (a 5 min piece has about 35 scenes) |
| Transitions | 0.45 s crossfade between back-to-back scenes; the first scene fades in over 0.3 s; the last 0.8 s fades to blank paper |
| Safe area | content inside x 80 to 1840, y 60 to 900; bottom 120 px kept clear when captions are on |

### Cast

No fixed mascot. The "characters" are drawn ideas: icons, simple ink people, creatures and objects that draw
themselves stroke by stroke and then keep moving.

- Icons are lists of strokes `{ points, fill, fillAlpha, width, colour, closed }`. Fills are washes laid under the
  ink. An icon pops in: scale from 0.6 to 1 with easeBack (overshoot 1.70158) over the first 62 % of its draw
  progress, while its strokes draw on in sequence.
- Starter icon set to build (each about 2 to 6 strokes, size given as half-size s): star (5 points, inner radius
  0.45 s, ochre wash 0.8), planet (circle 0.62 s coral wash 0.6, ring ellipse s x 0.26 s), person (head circle 0.26 s
  rose wash at 0.62 s above centre, spine, arms, legs as 3 single strokes), atom (coral nucleus 0.16 s, three blue
  orbits of aspect 0.34 rotated 0 and +-60 degrees), brain (wavy outline r x (1 + 0.09 sin 9a), aspect 0.72), bulb,
  gear (9 teeth, outer s, inner 0.8 s, sand wash 0.6), magnifier, book, drop, flask, eye, sprout, flag, heart, cloud,
  hammer, scroll, laptop, neuron, ant, snowflake, galaxy (two plum spirals of 1.25 turns).
- Simple people: an ink stick person (head circle with rose wash, 3 to 4 strokes) at 60 to 160 px tall; never
  detailed anatomy. Faces at most two dots and a curve.
- Living simulations count as cast: bouncing balls with elastic collisions, a flock (boids), ant trails, Game of Life
  cells, orbiting electrons, a recursive tree growing. Drawn with the same ink and washes.
- Never: photos, clip art, gradients that look digital, perfect geometric lines, more than 3 to 4 wash colours in one
  scene.

### Stages

- Sketchbook: the paper IS the set. Objects float on it, arranged with generous margins (content inside x 80 to 1840,
  y 60 to 900). Light framing: a hand-drawn box, a ruled underline under a headline.
- Illustrated: each scene gets a full-bleed ground from the list (cream, peach, sky, wood, tile, map, navy) with a
  pattern drawn once per scene: faint diagonal hatching, wood grain lines with 2.2 px plank seams every 240 to 280 px,
  a checker tile grid with 1.4 px lines, contour-map rings, or a 60 px grid with stars on navy.
- Construction layer (illustrated): two sets of 5 concentric pencil circles (radius 90 + 70 n, breathing +-8 px on
  sin(0.7 t)), a ring of 72 ticks at radius 400 slowly rotating (0.15 rad/s), and two long ruler lines with ticks
  every 36 px; pencil colours `#6f7fd0`, `#d0609a`, `#e0a53a`, `#4aa39a` at alpha 0.28 (0.35 to 0.4 on navy).
- Hatched cast shadows (illustrated): the shape offset down-right by 7 % of its width (max 14 px) and 9 % of its
  height (max 16 px), filled with diagonal 1.3 px lines every 4 px at alpha 0.5 plus a 0.12 tint of `#3a1a0c`.
- Composition: one visual metaphor per scene, a headline (90 to 120 px) at the top or none, 1 to 5 objects. Parts
  first, then they combine (scattered dots lerp into a formation, then bonds draw between them).

### Motion law

- Sync to words: every noun is drawn the instant it is spoken; list items pop in one by one on their words.
  `appear(t, wordTime, dur)` = clamp((t - wordTime) / dur), default dur 0.6 s.
- Draw on, never fade in: strokes reveal along their length (`prog` 0 to 1, about 0.4 to 1.0 s per stroke);
  handwriting writes letter by letter (the leading letter fades in over one letter's share); washes fill in after
  their outline is 40 % drawn, fading up over the remaining 60 %.
- Arrows: the shaft draws first (to 87 %), the head draws in the last 15 % of progress; bow 0.15 of the length.
- Pops: easeBack for icons; easeInOutCubic for moves; easeOutCubic for underlines and growth.
- Something always moves: a simulation, slow rotation, a 2 to 4 px bob, the boil. A static frame looks dead.
- Boil: the ink and wash edges re-jitter every 3 frames (the seed includes floor(frame / 3)); positions and draw-on
  progress stay smooth on every frame. Pass a non-boiling seed for paper, backgrounds and anything that must sit still.
- Camera: one slow push of 2.5 % per scene, eased linearly; no pans, no shakes.
- Scenes are back to back; the renderer crossfades 0.45 s at each boundary. A scene ends with an exit only if the next
  idea needs a clean page (scribble-out in coral, 9 zig-zags, is the "wrong" gesture).
- Everything is a pure function of t: simulations are re-run from their start with a fixed step (1/120 s) whenever t
  goes backwards, so any frame can be rendered alone.

### Words on screen

- Sparse: short handwritten labels (36 to 56 px) and headlines (90 to 120 px), never paragraphs.
- Labels sit beside what they name with a small ink leader line; headlines get a 4 to 5 px underline in a wash colour
  that draws on 0.6 s after the text starts writing.
- Captions are optional (off by default). When on: handwriting 48 px, bold, centred at y 1012 (94 % down), ink colour
  with the spoken word in coral `#e2624b`; each word fades and rises 12 px into place over 0.14 s, starting 0.06 s
  before it is spoken; up to 8 words per caption, break at the end of a sentence, or at a comma once 4 words are on;
  a caption appears 0.12 s before its first word, stays at most 1.0 s after its last, and fades out over 0.2 s.
- Letters jitter slightly: y by 1.8 % of the size, rotation by up to 0.03 rad, line rotation 0.006 rad.

### Sound

- Voice: one calm, curious narrator at essay pace, about 140 to 160 words per minute (our choice; the source uses
  the user's own recording). The voice drives every cue.
- Music: optional, a sparse piano or acoustic bed about 30 dB under the voice and ducked; no music is also right
  for this style.
- SFX: optional and very sparse (our choice): `tick` for list items, `blip` for a reveal, a soft `whoosh` on a scene
  change at -12 dB. No pops on every icon.
- Loudness: the shipped mix tool lands near -14 LUFS.

### Route 0: the shipped engine

This style ships as a standalone pack with its own renderer: `packs/handdrawn-animator/` in the engines folder (`node TOOLS/engine.mjs where` prints that folder). Read the pack's own SKILL.md and follow its setup; it brings its template project, scene API and render scripts. Use the pack for whole videos when it is there. The voice, captions and mix steps (K3 to K6) work the same with our tools. Without the pack, build the style from scratch with Route A below.

### Route A: three.js

All drawing happens on the 2D canvas `#film`; three.js is not needed for this look.

1. `node TOOLS/new.mjs my-video --size 1920x1080 --fps 30 --dur 90` (`--size 3840x2160` for 4K; then draw inside
   `ctx.scale(2, 2)` so all numbers here stay valid).
2. `node TOOLS/captions.mjs my-video --audio audio/voice.wav --script script.txt --max-words 8`. Read the timed text
   fully; sentence starts become scene boundaries.
3. In `FILM.ready`: load the handwriting fonts from `assets/`, fetch `words.json`, and build the paper once into an
   offscreen canvas (snippet 3). Build random layouts once with a seeded PRNG.
4. Scenes: `scene(a, b, draw)` entries, back to back (`b` of each = `a` of the next). A word finder
   `T(/regex/, after)` returns the first matching word time after `after`; it should throw if the word is missing so
   a script edit cannot silently break sync.
5. `renderAt(t)`: `frame = Math.round(t * fps)`, `boil = Math.floor(frame / 3)`. Draw the paper, then set
   `globalCompositeOperation = 'multiply'` and draw each active scene into a scene layer (an offscreen canvas,
   cleared each frame), applying the 2.5 % push, and composite it with alpha for the 0.45 s crossfade. Reset to
   `source-over` for captions. In the last 0.8 s draw the blank paper over everything with rising alpha.
6. Strokes (snippet 1), washes with edge darkening (snippet 2), hatching = parallel strokes every 11 px at -0.8 rad
   clipped to the shape, alpha 0.5, 1.4 px, one pass, amp 1.2.
7. Illustrated variant: draw the full-bleed ground and its pattern once per scene (static), construction lines per
   frame, wash layers shifted (+2.5, +2) px, hatched shadows under filled shapes, a third pencil pass on every stroke
   (one of the 4 pencil colours, alpha 0.45, width 0.35 x, wobble 2.6 x), then print grain at 50 %.
8. Check stills with `node TOOLS/preview.mjs my-video --t 6.0` and a `--sheet 12`; look at each scene after its key
   reveals.
9. `node TOOLS/mix.mjs my-video --voice audio/voice.wav` (add `--music` and `--cues` only if used), then
   `node TOOLS/render.mjs my-video --audio out/mix.m4a`.

Snippet 1, seeded value noise with boil and a wobbly draw-on stroke:

```js
const S = { boil: 0 };
function hash(i, s, b) { let h = Math.imul(i | 0, 374761393) ^ Math.imul(s | 0, 668265263) ^ Math.imul(b | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295 * 2 - 1; }
function nz(x, s = 0, b = S.boil) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return hash(i, s, b) * (1 - u) + hash(i + 1, s, b) * u; }
function inkStroke(ctx, pts, { w = 3.2, col = '#231c18', prog = 1, amp = 1.5, seed = 7, passes = 2 } = {}) {
  const R = resample(pts, 6), n = Math.ceil(R.length * Math.min(1, prog)); if (prog <= 0 || n < 2) return;
  ctx.save(); ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = col;
  for (let p = 0; p < passes; p++) {
    ctx.globalAlpha = p ? 0.45 : 0.92; ctx.lineWidth = p ? w * 0.45 : w; ctx.beginPath();
    const sd = seed * 13 + p * 101;
    for (let i = 0; i < n; i++) {
      const x = R[i][0] + nz(i * .09, sd) * amp + nz(i * .5, sd + 3) * amp * .25;
      const y = R[i][1] + nz(i * .09, sd + 51) * amp + nz(i * .5, sd + 9) * amp * .25;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}
// resample(pts, step): points every `step` px along the polyline (write it once: walk segments, carry the remainder)
```

Snippet 2, watercolour wash: layered, multiply, darker pigment edge:

```js
function wash(ctx, pts, col, { alpha = .55, seed = 3, amp = 4, layers = 3, edge = .6 } = {}) {
  const R = resample(pts, 14);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = ctx.strokeStyle = col;
  for (let l = 0; l < layers; l++) {
    const path = new Path2D();
    R.forEach(([x, y], i) => {
      const ox = nz(i * .21, seed * 7 + l * 31, 0) * amp + nz(i * .6, seed + l) * 1.2;      // static shape + boil
      const oy = nz(i * .21, seed * 7 + l * 31 + 5, 0) * amp + nz(i * .6, seed + l + 9) * 1.2;
      i ? path.lineTo(x + ox, y + oy) : path.moveTo(x + ox, y + oy);
    });
    path.closePath();
    ctx.globalAlpha = alpha / layers * 1.4; ctx.fill(path);
    ctx.globalAlpha = alpha / layers * edge; ctx.lineWidth = 2.5; ctx.stroke(path);         // pigment pools at the edge
  }
  ctx.restore();
}
```
(The edge stroke is our addition for the classic dried-edge look; set `edge = 0` for a softer wash. Because each
layer's edge wanders differently, the three edges never coincide and read as a soft, darker rim.)

Snippet 3, paper built once:

```js
function makePaper(W, H, rnd) {
  const c = new OffscreenCanvas(W, H), g = c.getContext('2d');
  g.fillStyle = '#f4ecdb'; g.fillRect(0, 0, W, H);
  const id = g.getImageData(0, 0, W, H), d = id.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, m = nz(x / 180, 3, 0) * nz(y / 180, 8, 0) * 10 + nz((x + y) / 60, 11, 0) * 3;
    const v = (rnd() - .5) * 14 + m; d[i] += v; d[i + 1] += v; d[i + 2] += v * .9;
  }
  g.putImageData(id, 0, 0);
  for (let k = 0; k < 900; k++) { /* fibres: short quadratic curves 8-38 px, brown 0.07 or white 0.18 alpha */ }
  const gr = g.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, W * .7);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(90,60,30,0.22)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  return c;
}
```

### Route B: Blender MCP

Grease Pencil gives real ink lines with draw-on and boil, but watercolour washes and paper multiply are weak. Use it
when the user wants a Grease Pencil workflow or hand-drawn tablet strokes; keep it to this recipe:

1. Scene "InkWash": 1920 x 1080, 30 fps, EEVEE. Colour management **Standard** (paper and ink hex values must hold;
   AgX desaturates the washes), look None.
2. Camera "Cam": Orthographic, ortho scale 19.2 (1 unit = 100 px), looking along +Y at the drawing plane y = 0.
3. Paper: a plane "Paper" 19.4 x 11 units behind the drawing (y = 0.5), Emission shader: Noise Texture (scale 3,
   detail 8) and a second Noise (scale 400) mixed into base `#f4ecdb` at 4 % and 3 %, strength 1. A Wikimedia Commons
   public-domain paper scan works too (record the credit).
4. Ink: Grease Pencil object "Ink" with a stroke material in `#231c18`, line radius about 0.016 units (3.2 px wide).
   Draw strokes from Python point lists (the same shapes you would give the canvas route), one layer per scene.
5. Boil: Noise modifier on the GP object, position factor about 0.015 units, noise scale 0.1, with its step / random
   step set to 3 frames (Blender 4.3+ uses Grease Pencil v3 and renamed many modifier properties: check the names in
   your version).
6. Draw-on: Build modifier, mode Sequential, transition Grow, timing by frame range per layer so each stroke starts on
   its word's frame (`round(word.s * 30)`).
7. Washes: Grease Pencil fill materials at alpha 0.35 to 0.5 with a Noise texture on the fill, or mesh planes cut to
   the shape with a Principled shader (alpha 0.5, blend Alpha Blended). True multiply glazing is not available in
   EEVEE materials; overlap two half-alpha fills instead.
8. Render PNG frames, encode, then `node TOOLS/mix.mjs my-video --voice audio/voice.wav --mux out/blender.mp4`.
   Captions, if any, with the overlay page (see K4).

```python
import bpy
gp = bpy.data.objects.get("Ink")
for m in gp.modifiers:                       # report modifier types and property names in this Blender version
    print(m.name, m.type, [p.identifier for p in m.bl_rna.properties][:40])
scene = bpy.context.scene
scene.render.resolution_x, scene.render.resolution_y, scene.render.fps = 1920, 1080, 30
scene.view_settings.view_transform = 'Standard'
```

### Which route when

Route A is clearly better: the wobble, boil, multiply washes with dark edges, paper and simulations are a few
dozen lines of canvas code, any frame renders on its own, and the preview sheet catches overlaps fast. Choose Route B
only if the user wants to draw strokes by hand on a tablet or already lives in Grease Pencil; accept flatter washes.

### Shot cards

#### P53 Whole ink-and-wash essay
- Makes: a complete 90 s hand-drawn ink and watercolour explainer on paper
- Route: three.js
- Settings: 1920x1080, 30 fps, 90 s, sketchbook look, boil every 3 frames, 0.45 s crossfades, captions off

~~~text
Make a 90 second landscape video (1920 x 1080, 30 fps) in a hand-drawn ink and watercolour style about [TOPIC: how a single rule can make a traffic jam out of nothing].
Write a 210 to 230 word script at a calm essay pace, record or synthesise the voice, and time every word.

Look:
Warm paper #f4ecdb with fine grain, soft mottling, faint fibres and a warm vignette. Ink lines #231c18, 3.2 px, wobbly (offset about 1.5 px by smooth noise), drawn twice (a solid pass and a thinner 45 % pass). Watercolour washes laid under the ink in coral #e2624b, teal #2f8f8a, ochre #e0a53a, sage #86a86b, blue #4a78b5: three translucent jittered layers multiplied onto the paper, with slightly darker edges. The ink and wash edges boil: they re-jitter every 3 frames (10 fps) while motion stays smooth.

Scenes:
One scene per sentence, 3 to 15 s each, about 12 scenes. Each is one visual metaphor: a ring road drawn on; little ink cars with ochre washes; one car braking (coral wash pulse); the slowdown travelling backwards around the ring as a wave; a simple rule written as a handwritten headline; the jam dissolving when spacing grows. Content stays inside x 80 to 1840, y 60 to 900.

Motion:
Every noun is drawn the instant it is spoken: strokes draw on along their length in 0.4 to 1 s, washes fill after the outline is 40 % drawn, icons pop from 60 % to full size with a small overshoot. Something always moves: the cars run as a deterministic simulation. Slow 2.5 % push-in per scene, 0.45 s crossfade between scenes, fade to blank paper over the last 0.8 s.

Words on screen:
Few words. Handwritten headlines 90 to 120 px with a coral underline that draws on; labels 40 to 56 px beside what they name. No captions.

Sound:
Voice only, or a sparse piano bed about 30 dB under the voice.

Checks:
Show me one test frame at 2.0 s and a 12-frame sheet before the final render.
~~~

#### P54 Growing ink tree diagram
- Makes: a 10 s shot of a recursive tree drawing itself as the narrator lists its parts
- Route: three.js
- Settings: 1920x1080, 30 fps, 10 s, sketchbook paper, boil on threes, word-synced draw-on

~~~text
Make a 10 second landscape shot (1920 x 1080, 30 fps) in a hand-drawn ink and watercolour style for: [NARRATION: "Every idea starts as one branch, splits into two, then four, until the whole thing looks like a tree."].

Look:
Cream paper #f4ecdb with grain, fibres and a warm vignette. Ink #231c18 lines with a gentle wobble (about 1.5 px of smooth noise) drawn as a 3.2 px pass plus a thinner 45 % pass; the wobble re-jitters every 3 frames. Watercolour washes multiplied onto the paper in sage #86a86b and ochre #e0a53a, three translucent layers each, edges slightly darker than the middle.

Scene:
A recursive tree grows from the bottom centre (trunk base at x 960, y 900, trunk 220 px tall, 6 px ink at the trunk, thinning to 2 px at the tips). Each branch splits into two at angles of +-24 degrees, length x 0.72 per level, 6 levels. Leaves at the tips are small sage wash blobs (radius 14 px) with a 2 px ink outline.

Motion:
On "one branch": the trunk draws upward over 0.8 s. On "two": level 2 draws on. On "four": level 3. On "whole": levels 4 to 6 draw on in a 1.5 s cascade, each branch starting when its parent finishes. On "tree": leaves pop in from 60 % to full size with a small overshoot, 0.04 s apart, then the whole tree sways gently (tips move up to 4 px on a slow sine). A handwritten label "one idea" (48 px) writes on letter by letter beside the trunk at the start, with a small ink leader line.

Words on screen:
Only the label. No captions. Keep everything inside x 80 to 1840, y 60 to 900.

Sound:
Voice only.

Checks:
Show one frame at 2.0 s and one right after "tree" before rendering.
~~~

#### P55 Flock of ink birds
- Makes: an 8 s shot of a flocking simulation drawn in ink and wash
- Route: three.js
- Settings: 1920x1080, 30 fps, 8 s, sketchbook paper, deterministic simulation, boil on threes

~~~text
Make an 8 second landscape shot (1920 x 1080, 30 fps) in a hand-drawn ink and watercolour style for: [NARRATION: "No starling leads. Each one only watches its seven nearest neighbours, and the whole flock turns as one."].

Look:
Warm paper #f4ecdb with grain, faint fibres and a warm vignette. Ink #231c18, 2.4 px wobbly strokes (two passes, the second thinner at 45 % alpha). Washes multiplied onto the paper: sky #8cc3dd as a big pale wash behind the flock (one loose blob 1200 x 500 px, three translucent layers, darker rim), plum #8a5a8f on the bird bodies. Line edges boil every 3 frames.

Scene:
60 small ink birds (each a 3-stroke chevron, 22 px wide, plum wash body) in a deterministic flocking simulation: separation, alignment, cohesion with the 7 nearest neighbours, speed 180 to 260 px/s, kept inside x 120 to 1800, y 100 to 860. Fixed step 1/120 s, re-run from the start whenever time goes backwards, seeded start positions.

Motion:
On "starling": the birds pop in one by one from 60 % to full size in a 0.8 s wave, scattered. On "seven": one bird gets a coral #e2624b ink ring (radius 40 px) that draws on, and 7 thin ink lines draw from it to its nearest neighbours, following them as they move. On "turns": the whole flock banks in one smooth arc to the right. Slow 2.5 % push-in over the shot.

Words on screen:
A handwritten label "7 neighbours" (44 px) writes on beside the highlighted bird with a small leader line, following it smoothly. No captions.

Sound:
Voice only, optional soft wind under it.

Checks:
Show three frames: before "seven", during the neighbour lines, and after the turn; confirm the highlighted bird keeps its lines.
~~~

#### P56 Illustrated navy night chart
- Makes: a 9 s illustrated-variant shot on a dark navy ground with hatching and pencil construction lines
- Route: either (better: three.js)
- Settings: 1920x1080, 30 fps, 9 s, illustrated look, navy ground, cream ink, print grain 50 %

~~~text
Make a 9 second landscape shot (1920 x 1080, 30 fps) in the illustrated ink and watercolour variant for: [NARRATION: "Sailors once crossed oceans with nothing but a clock, a sextant and the angle of one bright star."].

Look:
Full-bleed dark navy ground #0e1024 with a faint 60 px grid in #3a4180 at alpha 0.18 and scattered tiny pale stars. Ink flips to cream #ece5d2 on this ground. Every stroke has a solid pass, a thin 45 % pass and a coloured pencil pass (#7b7fe0, #d05aa8, #58c4a8 or #e6c46a at 0.45 alpha, 0.35 x width, wobble 2.6 x). Pencil construction behind everything: two sets of 5 concentric circles slowly breathing, a ring of 72 ticks at radius 400 slowly rotating, two long ruler lines with ticks every 36 px, at alpha 0.35 to 0.4. Washes: ochre #e0a53a and sky #8cc3dd, offset 2.5 px right and 2 px down, with hatched texture inside. Filled shapes cast hatched shadows down-right. Print grain over the frame at 50 %. Lines boil every 3 frames.

Scene:
Left third: an ink pocket clock (radius 120 px, ochre wash, hands at 10:10). Centre: a sextant (an arc of 60 degrees, radius 240 px, sky wash, a pivot arm). Right top: one bright star (8-point, radius 40 px, ochre wash) with a dashed pencil line down to the sextant.

Motion:
On "clock": the clock draws on stroke by stroke and pops slightly; its second hand ticks once per second. On "sextant": the arc and arm draw on in 1 s. On "angle": the dashed line draws from the star to the sextant, and an angle arc with a handwritten "38 degrees" label (44 px) writes on. On "star": the star pops and twinkles (scale +-4 % on a slow sine).

Words on screen:
Only the angle label. No captions. Content inside x 80 to 1840, y 60 to 900.

Sound:
Voice only.

Checks:
Show one frame at 2.0 s and one after "star"; confirm cream ink reads on navy.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| Scenes read as slideshows of text | One visual metaphor per sentence; text only as short labels and headlines |
| Objects faded in and looked digital | Draw on: strokes reveal along their length, text writes letter by letter, washes fill after the outline |
| Static frames looked dead | Keep something moving every frame: a simulation, slow rotation, a small bob, the boil |
| The boil was too fast and flickered | Change the noise seed every 3 frames (10 fps at 30 fps; every 6 frames at 60 fps), never every frame |
| Paper and backgrounds boiled along with the ink | Use a non-boiling seed (boil argument 0) for paper, grounds and anything meant to sit still |
| Out-of-order or single-frame renders broke simulations | Make simulations a pure function of t: re-run from the start with a fixed 1/120 s step whenever t goes back |
| Unseeded random layouts changed between renders | Build every random layout once at load time from a seeded PRNG |
| Reveals drifted off their words after a script edit | Look up times by word (`T(/word/, after)`) and make a missing word an error, not a silent default |
| Sub- and superscript characters drew as boxes in handwriting fonts | Write "H2O", "10^6" or spell it out |
| Captions covered drawings at the bottom | Keep the bottom 120 px clear when captions are on; content inside y 60 to 900 |
| Elements ran off frame or overlapped | Keep content inside x 80 to 1840, y 60 to 900; check a frame after each scene's key reveal on a contact sheet |
| Dark ground made the ink vanish | Flip ink to cream `#ece5d2` on navy, raise pencil alpha to 0.35 to 0.4 |
| A re-render overwrote the version the user liked | Never overwrite a finished file: add `_v2`, `_v3` to the name |
| A 4K render had different layout from the preview | Keep a 1920 x 1080 logical canvas and scale the context by 2 for 4K, never re-author numbers |

### Ship check

- [ ] Test frame at 2.0 s and a 12-frame sheet reviewed; every scene checked after its key reveals.
- [ ] Every noun the voice names appears within 0.15 s of its word (spot-check 5 against `words.json`).
- [ ] Nothing fades in that should draw on: strokes, handwriting and washes reveal in sequence.
- [ ] Two consecutive frames inside one boil step are identical except for motion; the line shape changes every 3rd frame.
- [ ] Paper texture static across the whole video (compare a blank corner in two frames 5 s apart).
- [ ] Washes darken where they overlap (multiply) and show a slightly darker rim.
- [ ] No more than 3 to 4 wash colours per scene; ink colour correct for the ground.
- [ ] All content inside x 80 to 1840, y 60 to 900; nothing overlaps by accident.
- [ ] Something moves in every 1 s window of the video.
- [ ] Crossfades 0.45 s at every scene boundary; the end fades to blank paper over 0.8 s.
- [ ] Rendering any single frame alone gives the same picture as in the full run (simulations deterministic).
- [ ] No stamp or verdict overlay, no note that the voice is synthetic.
- [ ] Final file: 1920 x 1080 (or 3840 x 2160), 30 fps, duration within 0.1 s of the voice, about -14 LUFS.

---

## S14. Editorial mind reel (monochrome kinetic print)

A 9:16 reel that looks like a printed magazine plate come alive: monochrome paper worlds and dark worlds, halftone and grain, one huge condensed hero word per phrase landing exactly on the voice over a small italic serif lead-in, a magazine HUD in the corners, and procedural hero assets (an anatomical brain, an eye, a backlit silhouette card, a spotlight cone, a tactical board) drawn entirely in code. Scenes join with zoom-throughs, dives into an object and rack-ins. Good for motivational, sports, psychology and "how great X think" lines. Typical length 10 to 30 s, 1080x1920.
**Best route:** three.js route as a plain HTML/CSS/canvas page (2D canvases + DOM type, three.js orthographic optional): the look is typography and 2D procedural art, all of it word-timed.

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 9:16, 1080x1920 master, drawn at 1:1 (no internal downscale); grain canvases 540x960 upscaled |
| Frame rate | 30 fps, full motion; the grain alone steps at 12 fps |
| Palette (monochrome only) | paper #d8d6d1 to #e2dfd9 (light #f2f0eb, #e6e2db), hero ink #1b1b1b, lead-in ink #3a3a3a, HUD ink #2a2a2a, dark world #131313 (deep #0a0a0a, #121212), chalk #ebe9e3, chalk2 #b9b6b0, mid greys #8f8c86 / #aeaaa3 / #c6c3bd. Warm tint: multiply blue by 0.95 to 0.975 so greys do not look digital |
| Fonts (open licence, any similar) | hero: Archivo Black (OFL), uppercase, tracking -0.035 em, line height 0.86. Lead-in: Linux Libertine italic (OFL). Labels and HUD: DejaVu Sans Mono (free licence) uppercase, tracking 0.14 em |
| Type sizes at 1080x1920 | hero 200 to 262 px (long words 118 to 210 px); lead-in 60 to 74 px; HUD issue mark 34 px Archivo; HUD labels 19 px mono; callout labels 19 px mono with a 30 px serif line |
| Camera | 2D: each world is a 1080x1920 layer scaled and translated as a whole (scale 0.45 to 2.85 in moves, x42 in a dive). If three.js: `OrthographicCamera(-540, 540, 960, -960)`, zoom = world scale |
| Lighting | baked into the procedural assets: Lambert + Blinn spec (power 38) from finite-difference normals, AO = blurred height minus height |
| Texture stack, bottom to top | procedural paper or dark canvas > scene content > halftone overlay (multiply, opacity 0.3, 7 px cell, dot solid to 1.1 px, gone at 1.8 px) > vignette (ellipse 78% x 62% centred at 50%/45%: clear to 32%, 0.32 black at 68%, 0.8 at 100%) > light leak (soft-light, 1500x1300 radial rgba(255,248,235,0.75) fading at 65%, drifting x -250 to +350 px across the reel, opacity 0.9 to 0.5) > dust (34 specks, 2 to 16 px, dark 0.55 alpha on paper, light 0.55 on dark, drifting up 40 to 260 px per scene) > HUD > film grain (4 noise frames cycled at 12 fps, overlay, about 0.12) |
| Asset halftone | inside hero assets only: darken where a 45 deg dot grid hits and luminance is below about 0.45 |
| Shot length | scenes (worlds) 2 to 7 s; 2 to 4 worlds in a 14 s reel; a phrase every 1 to 2 s |
| Transitions | zoom-through 0.3 s, object dive 0.36 s, rack-in; a pull-back reveal 1.35 s; no plain cuts between worlds |

### Cast

No characters with faces. The "cast" is one procedural hero asset per world, all seeded (mulberry32 PRNG, integer hash value noise, fbm), no external images:
- Brain, side view: union of ellipses (cerebrum, temporal lobe, occipital) + cerebellum ellipse + brainstem capsule, edge wobble from fbm. Folds: domain-warped fbm turned into ridge bands `1 - |2 fract(7n) - 1|` plus a finer second band. Lateral, central and parieto-occipital fissures as distance-to-segment grooves. Height = dome x 55 + folds x 16. Shade from height normals. Draw at 1.5x (1350x1050) so zoom-ins stay sharp.
- Eye: sclera radial gradient + fbm mottling + recursive branching veins; iris on its own canvas (220 px inside a 520 px eyeball): 60 sine fibres at integer frequencies (seamless around), wavy collarette ring, noise-threshold crypts, furrows, dark limbal ring, one caustic; pupil a separate 80 px disc that dilates; a fixed cornea gloss canvas (a window reflection: rounded rect + cross bars, a second glint, edge darkening). Move the iris under the fixed gloss to fake rotation.
- Backlit figure card: octagon-clipped card 500x680 px with a floodlight bank (additive radial dots), light shafts, crowd bokeh, a generic silhouette (head, neck, body paths) with rim light, torn tape strips at +-32 deg. Always generic, never a real person.
- Volumetric cone: per-pixel trapezoid with soft edges, falloff along its 1300 px length, fbm smoke, brighter core, `screen` blend; motes ride inside it.
- Tactical board: lines, boxes, arcs and a centre circle in chalk on #131313; the halfway line runs far past the frame so rotation never shows an end; player dots pop, pass lines draw on, target rings ping.
New topics get new assets by the same recipe: signed-distance silhouette > procedural detail > normal-mapped lighting > halftone in the shadows. A chef reel could use a knife, a hand silhouette, a flame cone; a chess reel a king piece and a board.

### Stages

- Two kinds of world: paper (light, ink content) and dark (#131313, chalk content). The HUD flips from dark ink to chalk when the film goes dark.
- Paper canvas: base grey + large cloudy fbm (scale 0.005) + fine hash grain + mid fbm (scale 0.08), optional fibres; dark canvas the same at low amplitude.
- Layout of a paper world: hero asset centred around y 800 to 1300 px; lead-in line near y 300 to 380 px with the hero word right under it at y 372 to 440 px, or the pair low at y 1290 to 1512 px when the asset sits high. Card worlds: card at x 290, y 620, 500x680.
- HUD (the magazine plate): top-left issue mark "No. 08" (Archivo 34 px) + series line 19 px at 64 px from the left, 72 px from the top; top-right running timecode + series tag at 64 px right, 78 px top; bottom-left figure label per world ("Fig. 01, The Cook") cross-faded, 64 px left, 76 px bottom; bottom-right format tag; thin corner crop marks.
- One hero asset per world. A few callouts at most (dot, leader line, mono label with a serif note).

### Motion law

- Every move lands on a word. No idle wobble.
- Masked word reveal: each word sits in an overflow-hidden box; the word slides from 115% below to 0 in 0.4 s, expo-out, starting on the word's start time from words.json.
- Hero word: the same reveal plus a vertical squash scaleY 1.3 to 1; long hero words reveal per letter, 0.045 s apart.
- The lead-in always lands before its hero word.
- Exit of a phrase: opacity to 0, y -40 px, blur 8 px, 0.22 s power2-in, a few frames before the next phrase starts.
- Speed words ("quickly", "fast"): smear, three ghost copies at -60 / -130 / -210 px collapsing to 0 with falling opacity in 0.28 s.
- Vision or focus words: spread-in, each letter starts at x = (k - mid) x 70 px with blur 10 px and settles to 0. Never animate letter-spacing itself.
- Split reveal: a card splits into two halves driven by one progress value that also moves the connector line endpoints, so lines stay glued.
- Callouts: dot pops (back-out, overshoot 3), leader line draws on, label slides in; 0.1 s stagger.
- Saccades: 4 iris jumps of 0.07 s each with a slight horizontal squash.
- Seams: zoom-through (outgoing world scale 1 to 2.6 + blur 22 px, power3-in, 0.3 s; incoming scale 0.45 to 1 + blur 22 to 0, expo-out); object dive (centre the pupil, scale the world x42 around it, expo-in, 0.36 s, cut to black, fade the black off the next world); rack-in (next world's hero blurred 10 px to sharp while the world zooms 1.6 to 2.85).
- Pull-back reveal: world scale 2.85 to 1, power3-in-out, 1.35 s, on the word that widens the idea, then populate (markers pop staggered, lines draw on, rings ping).

### Words on screen

- The typography IS the caption track: show every spoken word, but only one hero word per phrase. No separate subtitle bar.
- Hero: Archivo Black caps, 200 to 262 px (shorter for long words so they fit 1080 px minus 64 px margins), ink #1b1b1b on paper, chalk #ebe9e3 on dark.
- Lead-in: Libertine italic 60 to 74 px, #3a3a3a on paper, #b9b6b0 on dark, centred, directly above the hero word.
- Positions: upper pair lead-in top 300 to 380 px, hero top 372 to 440 px; lower pair lead-in 1440 px, hero 1512 px. Never over the HUD (keep 140 px clear at top and bottom).
- Timing: from `words.json` (made by the shipped captions tool); reveal at word start; phrase exit 0.1 to 0.15 s before the next phrase's first word; a hero word holds at least 0.8 s before its exit, the last one of the reel at least 1.5 s.
- Mono labels 19 px, tracking 0.14 em, uppercase, for HUD and figure callouts.

### Sound

- Voice: one confident, measured voice, about 140 to 150 words per minute (the source example runs about 34 words in 14 s). Use the user's voiceover or K3.
- SFX: sparse and soft, on seams and pops only: `whoosh` on zoom-throughs and dives, `blip` or `click` on callout dots, `tick` on saccades, `thud` (low, quiet) when the hero word of a scene lands, `riser` into the pull-back reveal. 6 to 12 cues in a 14 s reel; none louder than -12 dB under the voice.
- Music: optional low pulse or cinematic pad, ducked under the voice; many reels of this kind run voice only. See K5.

### Route 0: the shipped engine

This style ships as a standalone pack with its own renderer: `packs/editorial-mind-reel/` in the engines folder (`node TOOLS/engine.mjs where` prints that folder). Read the pack's own SKILL.md and follow its setup; it brings its template project, scene API and render scripts. Use the pack for whole videos when it is there. The voice, captions and mix steps (K3 to K6) work the same with our tools. Without the pack, build the style from scratch with Route A below.

### Route A: three.js

Here the "three.js route" is a plain HTML/CSS/canvas page inside the shipped harness; three.js is optional (use an orthographic scene with CanvasTextures only if you want GPU blur and scaling).
1. `node TOOLS/new.mjs mind-reel --size 1080x1920 --fps 30 --dur 14`. Voice to `audio/voice.wav`; `node TOOLS/captions.mjs mind-reel --audio audio/voice.wav --script script.txt --max-words 3` gives `words.json` (you use word times, not the caption groups).
2. Plan the beats in `storyboard.md`: phrases, the hero word of each, 2 to 4 worlds, the seam between each pair, the move that lands on each word.
3. `index.html`: the `film` canvas (1080x1920) draws the world background and the procedural assets; above it absolutely positioned DOM layers: `#world` (asset canvases, transformable), `#type` (masked word boxes), `#fx` (halftone div with a CSS radial-gradient dot pattern 7 px, multiply 0.3; vignette div; leak div soft-light; dust), `#hud`, `#grain` (4 canvases 540x960 shown one at a time, overlay). The tools capture DOM layers too.
4. Fonts: Archivo Black, Linux Libertine italic, DejaVu Sans Mono from `assets/fonts/` via `@font-face`; `FILM.ready` = `Promise.all([document.fonts.load(...), fetch('words.json')...])` plus building every procedural canvas once (seeded).
5. `renderAt(t)`: a list of tweens `{ el, prop, from, to, at, dur, ease }` evaluated from `t` alone (snippet 1). Set every element's transform, opacity, filter and visibility each frame; hide each text block until its reveal time.
6. Grain: pick canvas index `Math.floor(t * 12) % 4`. Leak: x = -250 + 600 x t / duration. Dust: positions from the seeded list plus a linear drift in t.
7. Timecode in the HUD: text from `t` (for example `00:0${Math.floor(t)}:${frame}`), not a clock.
8. Seams: scale and blur the `#world` layer with CSS `transform` and `filter: blur()`; for the dive, set `transform-origin` to the pupil centre.
9. Check: `node TOOLS/preview.mjs mind-reel --t 0.7`, then `--sheet 12`; look for text visible before its time, text over the HUD, layers stuck at frame 0, dead frames in seams. Then `cues.json`, mix, `node TOOLS/render.mjs mind-reel --audio out/mix.m4a`.

Snippet 1, a tiny deterministic timeline (replaces any animation library):
```js
const C = x => Math.min(1, Math.max(0, x));
const E = { lin: x => x, expoOut: x => x >= 1 ? 1 : 1 - 2 ** (-10 * x), expoIn: x => x <= 0 ? 0 : 2 ** (10 * x - 10),
  p2in: x => x * x, p3in: x => x ** 3, p3io: x => x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2,
  backOut: x => { const s = 3, c = s + 1; return 1 + c * (x - 1) ** 3 + s * (x - 1) ** 2; } };
const TW = [];                                     // { el, at, dur, ease, from: {..}, to: {..} }
const tw = (el, at, dur, ease, from, to) => TW.push({ el, at, dur, ease, from, to });
function valuesAt(el, t) {                         // later tweens win once they have started
  const v = {};
  for (const w of TW) if (w.el === el && (t >= w.at || !(Object.keys(w.from)[0] in v))) {
    const k = E[w.ease](C((t - w.at) / w.dur));
    for (const p in w.from) v[p] = w.from[p] + (w.to[p] - w.from[p]) * k;
  }
  return v;   // apply: el.style.transform = `translate(${v.x||0}px,${v.y||0}px) scale(${v.s??1},${v.sy??1})`; filter blur(v.b)
}
```

Snippet 2, a masked word reveal and phrase exit built from `words.json`:
```js
function phrase(boxes, words, heroIndex, exitAt) {    // boxes: inner <i> of each .m mask, in order
  boxes.forEach((el, k) => {
    tw(el, words[k].s, 0.4, 'expoOut', { y: 115 }, { y: 0 });           // y in % of the box height
    if (k === heroIndex) tw(el, words[k].s, 0.4, 'expoOut', { sy: 1.3 }, { sy: 1 });
    tw(el, exitAt, 0.22, 'p2in', { o: 1, dy: 0, b: 0 }, { o: 0, dy: -40, b: 8 });
  });
}
// in renderAt: visibility = t >= firstWordStart - 0.02 ? 'visible' : 'hidden' for the whole block
```

Snippet 3, the asset halftone (inside a procedural canvas, after shading):
```js
function shadowDots(img, cell = 7, thr = 0.45) {      // img: ImageData of a shaded asset
  const { width: w, data: p } = img, c = Math.SQRT1_2;
  for (let i = 0; i < p.length; i += 4) {
    const x = (i / 4) % w, y = (i / 4 / w) | 0, u = (x * c - y * c) / cell, v = (x * c + y * c) / cell;
    const d = Math.hypot(u - Math.round(u), v - Math.round(v));          // distance to the nearest dot centre
    const l = (0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]) / 255;
    if (l < thr && d < 0.5 * Math.sqrt((thr - l) / thr) + 0.1) { p[i] *= 0.55; p[i + 1] *= 0.55; p[i + 2] *= 0.52; }
  }
  return img;
}
```

### Route B: Blender MCP

Blender is a poor fit: the style is flat print typography timed to the voice, plus procedural 2D art; Blender adds render time and makes the word reveals, masks and blur seams awkward. Shortest workable recipe if the user insists:
1. EEVEE, 1080x1920, 30 fps, colour management Standard, look None (monochrome greys must stay as set; AgX lifts them).
2. Orthographic camera, ortho scale 19.2 (1 unit = 100 px at 1920 high), looking down -Z at planes on XY.
3. World backgrounds and hero assets: generate them as PNGs in Python (numpy noise, the same recipes as in Cast) and put them on emission planes (strength 1).
4. Words: Text objects (Archivo Black, Libertine italic), emission #1b1b1b; mask reveal = keyframe the text's Y from 1.15 x size below its line up to the line, with a mask plane in the background colour (z just above the text) covering everything below the line, so the word rises out from behind it. Or pre-render each word as a PNG and animate it the same way.
5. Easing: set keyframe interpolation to Expo with easing Ease Out for reveals, Cubic Ease In for exits; 0.4 s = 12 frames, 0.22 s = 7 frames.
6. Seams: scale the world collection's parent empty (1 to 2.6 in 9 frames, Cubic Ease In) and use compositor Blur keyed with a Value node driven by a keyframed custom property.
7. Compositor: Mix Multiply 0.3 with a 7 px dot pattern image; Ellipse Mask (width 0.78, height 0.62) blurred into a vignette; Mix Overlay 0.12 with grain images swapped every 2.5 frames (12 fps).
8. Render a PNG sequence, then the shipped mix tool with `--mux`; the HUD can be part of the planes.

```python
import bpy
s = bpy.context.scene
s.render.resolution_x, s.render.resolution_y, s.render.fps = 1080, 1920, 30
s.view_settings.view_transform, s.view_settings.look = 'Standard', 'None'
cam = bpy.data.objects.new('CAM_ortho', bpy.data.cameras.new('CAM_ortho'))
cam.data.type, cam.data.ortho_scale = 'ORTHO', 19.2
cam.location = (0, 0, 10); s.collection.objects.link(cam); s.camera = cam
txt = bpy.data.curves.new('HERO_mind', 'FONT'); txt.body = 'MEMORY'; txt.size = 2.4; txt.align_x = 'CENTER'
ob = bpy.data.objects.new('HERO_mind', txt); ob.location = (0, 4.9, 0.01); s.collection.objects.link(ob)
f0 = round(2.10 * 30)                                    # word start from words.json
ob.keyframe_insert('location', frame=f0 + 12)            # landed 0.4 s later
ob.location.y = 4.9 - 2.4 * 1.15; ob.keyframe_insert('location', frame=f0)   # hidden under the mask plane
```

### Which route when

The HTML/canvas page is clearly better: every reveal is one line of timeline code tied to `words.json`, blur and blend modes are free in CSS, and a test frame renders in a second. Use Blender only if a hero asset must be a real 3D object (a turning sculpture, a lit chess piece); even then, render that asset in Blender as a PNG sequence and composite it into the HTML page.

### Shot cards

#### P57 Whole mind reel
- Makes: a complete 20 s monochrome kinetic-print reel with 3 worlds and seams
- Route: three.js (HTML/canvas page)
- Settings: 1080x1920, 30 fps, 20 s, paper #e2dfd9 / dark #131313, halftone 7 px 0.3, grain 12 fps

~~~text
Make a 20 second vertical editorial mind reel, 1080x1920, 30 fps, on the voiceover line [LINE: A great chef doesn't just cook with her hands. She cooks with her memory. She tastes in advance, sees the whole service, and controls the rhythm of the entire kitchen].
Look: monochrome print only. Paper world #e2dfd9 with ink #1b1b1b and #3a3a3a; dark world #131313 with chalk #ebe9e3 and #b9b6b0; blue channel x0.97 for warmth. Halftone dot overlay (7 px cell, multiply, 0.3), vignette darkening to 0.8 at the corners, a soft drifting light leak, dust specks, film grain changing at 12 fps. Magazine HUD: top-left issue mark "No. 12" plus a series line, top-right running timecode, bottom-left figure label per world ("Fig. 01, The Cook"), corner crop marks, mono 19 px, 64 px margins.
Scene / Shots: world 1 (paper): a procedural hand-silhouette card, octagon-clipped with torn tape, backlit, generic figure. World 2 (paper): a procedural brain in side view with halftone in its shadows and two callouts (dot, leader line, mono label). World 3 (dark): a top-down kitchen pass drawn in chalk lines with a spotlight cone and stations as dots.
Motion: every phrase has one hero word (HANDS, MEMORY, ADVANCE, SERVICE, RHYTHM, KITCHEN) in a heavy condensed sans 200 to 262 px, over a Libertine-style italic lead-in 60 to 74 px that lands first. Words slide up out of masks in 0.4 s (expo-out) on their exact start times, hero words squash from 130% height. Phrases exit in 0.22 s (fade, up 40 px, blur 8 px). Seams: zoom-through 0.3 s into world 2, a rack-in into world 3, and a 1.35 s pull-back on "entire kitchen" that then pops the stations in.
Words on screen: every spoken word visible, one hero per phrase, nothing over the HUD.
Sound: the voice, soft whooshes on seams, small blips on callouts.
Checks: show me frames at 0.7 s and a 12-frame sheet before rendering; no text before its time.
~~~

#### P58 Hero word squash-in
- Makes: a 4 s paper-world beat, lead-in then a huge hero word landing on the voice
- Route: three.js (HTML/canvas page)
- Settings: 1080x1920, 30 fps, 4 s, paper world, hero 250 px, reveal 0.4 s expo-out

~~~text
Make a 4 second vertical kinetic-print beat, 1080x1920, 30 fps, for the phrase [PHRASE: she never forgets a flavour] with the hero word [HERO: FLAVOUR].
Look: monochrome paper world #e2dfd9 with cloudy paper texture, ink #1b1b1b for the hero, #3a3a3a for the lead-in. Halftone overlay 7 px cell, multiply 0.3. Vignette clear to 32% of the radius, 0.32 black at 68%, 0.8 at the corners. Grain cycling 4 frames at 12 fps, overlay 0.12. HUD with "No. 04" top-left (34 px heavy sans) and a mono 19 px timecode top-right, 64 px margins.
Scene / Shots: centre of frame: a procedural spoon silhouette card (500 x 680 px, octagon clip, backlit rim light, two torn tape strips at plus and minus 32 degrees), drop shadow 10 px right, 28 px down, 26 px blur. Lead-in "she never forgets a" in italic serif 70 px centred at y 380 px; hero word in heavy condensed caps, tracking -0.035 em, 250 px, top at 440 px.
Motion: each lead-in word slides up from 115% below its mask in 0.4 s expo-out at its spoken start time. The hero reveals per letter, 0.045 s apart, each letter squashing from scaleY 1.3 to 1. The card's world scale creeps from 1.00 to 1.04 across the beat. 0.15 s before the beat ends, the whole phrase exits: fade, up 40 px, blur 8 px in 0.22 s.
Words on screen: all words fully inside 64 px side margins; nothing visible before its word starts.
Sound: the voice and one low soft thud as the hero word lands.
Checks: show me frames at the hero word start plus 0.1 s and plus 0.5 s before rendering.
~~~

#### P59 Eye dive seam
- Makes: a 5 s beat, a procedural eye with saccades, then a dive through the pupil into a dark world
- Route: three.js (HTML/canvas page)
- Settings: 1080x1920, 30 fps, 5 s, eye 520 px, saccades 0.07 s, dive x42 in 0.36 s

~~~text
Make a 5 second vertical kinetic-print beat, 1080x1920, 30 fps, for the phrase [PHRASE: she reads the room in a glance] with hero words [HERO: READS] and [HERO: GLANCE].
Look: monochrome. Paper world #e2dfd9, ink #1b1b1b and #3a3a3a; dark world #131313 with chalk #ebe9e3. Halftone overlay 7 px, multiply 0.3, vignette, grain at 12 fps, HUD with a figure label "Fig. 02, The Glance" bottom-left.
Scene / Shots: a procedural eye 520 px wide centred at y 1000 px: sclera with a radial gradient, mottling and fine branching veins; an iris canvas 220 px with 60 radial fibres, a wavy collarette ring, crypts and a dark limbal ring; an 80 px pupil; a fixed glossy window reflection on top. A thin horizontal line crosses the frame at the eye's centre. Lead-in and hero words sit at y 300 to 372 px.
Motion: on [WORD: reads] the hero word spreads in, each letter starting at (k - mid) x 70 px with 10 px blur and settling. Then four saccades: the iris jumps left, right, up, centre in 0.07 s each with a slight horizontal squash, the gloss stays fixed. On [WORD: glance] the hero smears in: three ghost copies at -60, -130, -210 px collapsing in 0.28 s. Then the dive: centre the pupil and scale the eye world x42 around it in 0.36 s (expo-in), cut to black, and fade the black off a dark chalk-line world that opens at scale 1.6 and settles to 1.
Words on screen: one hero word at a time; old phrase exits (fade, up 40 px, blur 8 px, 0.22 s) before the dive.
Sound: tiny ticks on saccades, a whoosh into the dive.
Checks: show me a frame mid-dive and the first dark-world frame before rendering.
~~~

#### P60 Pull-back board reveal
- Makes: a 6 s dark-world ending, a spotlight cone then a pull-back that reveals the whole board
- Route: three.js (HTML/canvas page)
- Settings: 1080x1920, 30 fps, 6 s, dark #131313, pull-back 2.85 to 1 in 1.35 s, cone screen blend

~~~text
Make a 6 second vertical kinetic-print ending, 1080x1920, 30 fps, for the phrase [PHRASE: she controls not only her station but the entire floor] with hero words [HERO: CONTROLS], [HERO: STATION], [HERO: FLOOR].
Look: dark world #131313 with chalk lines #ebe9e3 and #b9b6b0, light dust motes, grain at 12 fps overlay 0.12, vignette to 0.8 at the corners. HUD switches to chalk colour: "No. 12" top-left, timecode top-right, "Fig. 03, The Floor" bottom-left, 64 px margins.
Scene / Shots: a top-down floor plan drawn in chalk: long counters, a centre circle, station boxes, one line extended far past the frame edges so it never shows an end. A volumetric light cone (400 px wide, 1300 px long, soft edges, smoky noise, brighter core, screen blend) falls from the top onto one station; a 290 px disc with a small procedural brain icon sits in its pool. The world starts at scale 2.85, framed on that station.
Motion: "controls" lands low (lead-in at y 1440, hero 210 px at y 1512), expo-out 0.4 s. "station" lands high (hero 200 px at y 192). On [WORD: entire] the world pulls back from 2.85 to 1 in 1.35 s (power3 in-out) and the cone rotates out. Then populate: 8 station dots pop with 0.1 s stagger (overshoot), 4 pass lines draw on in 0.4 s each, one target ring pings. "FLOOR" lands at 262 px at y 216 and holds 1.5 s to the end.
Words on screen: chalk on dark, every spoken word shown, nothing over the HUD.
Sound: a soft riser into the pull-back, blips for the dots, the voice ending clean.
Checks: show me frames at the start of the pull-back and the final frame before rendering.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| A tween's start values applied at frame 0, so text and flash layers showed at t = 0 | Compute every property from `t` with "later tweens win only after they start"; check frame 0 on the sheet |
| Masked words peeked out of their masks before their time | Hide each text block (`visibility: hidden`) until its first word's start time |
| Animating letter-spacing for a spread-in stuttered | Move each letter with a transform (x and blur); never animate letter-spacing |
| Connector lines drifted off a splitting card | Drive both halves and the line endpoints from one progress value |
| Animating the visibility or opacity of a whole scene container or the root broke timing | Animate inner layers; switch worlds by their own transforms and a black overlay |
| Two composition pages in the project made the audio play twice | One page, one audio element; keep backups outside the project folder |
| System fonts changed or failed on another machine | Bundle open-licence fonts (Archivo Black, Linux Libertine, DejaVu Sans Mono) in `assets/fonts/` |
| Grain made files huge (about 40 MB for 14 s) | Lower grain opacity or encode at a slightly higher CRF; grain only at 12 fps |
| `Math.random` gave different assets each render | Seeded PRNG (mulberry32) and seeded hash noise for every asset and dust position |
| Halftone over the whole frame flattened the type | Overlay halftone at 0.3 multiply; strong asset halftone only inside hero assets' shadows (luminance below 0.45) |
| Dead frames between worlds | Every seam overlaps: incoming world starts scaling before the outgoing one is gone; zoom-through 0.3 s, dive 0.36 s then black fade |
| Text overlapped the HUD | Keep type 140 px clear of top and bottom; HUD at 64 px margins |
| Idle motion made the reel look busy | Nothing moves unless a word triggers it; the only free motion is leak, dust and grain |
| A recreated reference used a real person's likeness | Use the generic backlit silhouette; never copy footage or a real face |
| A long hero word overflowed 1080 px | Size the hero to fit: measure text width, scale down from 262 px until it fits within 952 px |

### Ship check

- [ ] `out/preview_0.70.png`: paper texture, halftone dots, vignette and HUD visible; first lead-in readable.
- [ ] `--sheet 12`: no text visible before its word, no word over the HUD, no frame where a world is half-faded with nothing else.
- [ ] Every hero word lands within 1 frame of its start time in `words.json` (spot-check 5).
- [ ] Exactly one hero word per phrase; every spoken word appears on screen.
- [ ] Hero sizes 200 to 262 px (smaller only to fit), lead-ins 60 to 74 px, labels 19 px.
- [ ] Palette is monochrome: sample 5 pixels away from grain; R, G, B within 8 of each other (B slightly lower).
- [ ] Seams use zoom-through, dive or rack-in; no plain cut between worlds.
- [ ] Grain steps at 12 fps (identical noise on frames in the same 1/12 s).
- [ ] Rendering twice gives identical frames (no unseeded randomness, no clock).
- [ ] Hero assets are procedural and generic; no real person's likeness, no footage.
- [ ] Last hero word holds at least 1.5 s.
- [ ] Voice clear, SFX at least 12 dB under the voice, mix about -14 LUFS.
- [ ] `out/final.mp4` is 1080x1920, 30 fps, same length as the voice.

---

## S15. Roblox-style story shorts (block characters)

Vertical 9:16 story shorts acted by blocky toy-like avatars: six-part block bodies (head, torso, two arms, two legs), flat face decals, simple bright block worlds, and a fast narrator ("In this world, every time you sneeze, you teleport..."). Every clause is acted literally, a cut lands every 1 to 1.5 s on the words, the camera never stops moving, white captions sit in the upper fifth, and a deep boom lands on each punchline. Typical length 30 to 50 s, 25 to 45 shots.

**Originality rule:** "Roblox-style" here is only a plain description of a blocky look. Every character, face and asset in this chapter is original geometry and original drawings made in code. Use no platform logos, no catalogue faces, no catalogue items or avatars, no platform UI, fonts or sounds. This skill is not affiliated with, endorsed by or connected to the platform or its owner.

**Best route:** three.js (boxes, three lights and a canvas-drawn face texture are all this look needs, and 40 cuts on word times are easiest to script in one page).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 9:16 only |
| Master resolution | 1080x1920, rendered at full size (no low-res pass) |
| Frame rate | 30 fps; continuous motion (no on-twos rule) |
| Units | 1 unit (u) = one block step; avatar 5.3 u tall with hair, 4 u wide arm to arm; floor y = 0; room ceilings y = 10 |
| Skin tones | #f2c99b (default), #f7e0cc, #e0b48a, #c98d5e, #7a4a2e, #5a3622 |
| Shirts | red #d12b2b, blue #2b62d9 (default), green #2bb04a, yellow #f2c933, purple #6a3fc9, pink #ff7aa8, sky #1f9fd1, charcoal #3a3a3a, white #ffffff, orange #e05a1a |
| Trousers | navy #1d2a44, black #2a2a2a, denim #4d79b8, grey #3b3b44, brown #6b4a2b, ink #1d1f2a (default) |
| Hair | dark brown #3b2416 (default), black #111111, blond #f2c933, wine #7a1a2a, ginger #e05a1a, brown #5a3a20, grey #dddddd |
| Face ink | #111111 strokes on a transparent face texture; whites #ffffff; tears #7fc8ff; blush #ff8a8a (my own picks for the extras) |
| Set colours | classroom wall #ece4d2 with low wall #9cc3d6, tiles #e9e4d8 / #c9c1ae; bedroom wall #dfe7d2; kitchen wall #f1e6cf, tiles #f2efe8 / #d8d2c4; living room wall #e4dccb, wood floor #7a4a2a; hallway wall #e9e6df, tiles #f3f5f8 / #9fb8d8, lockers #3a6fd8 with every fourth #c83a3a; grass #5e9a3c; concrete #b9b9b4; brick #aa4a34 |
| Sky | day gradient #3d8ff0 top to #9ccaf7 at 70 % with 5 white cloud blobs; night #060b24 to #1b2b5c with 40 single-pixel stars; fog day #cfe6fb from 60 to 160 u |
| Materials | MeshStandardMaterial, roughness 0.5 (skin) to 0.6 (clothes), 0.85 to 0.9 (floors, grass), metalness 0; boxes with rounded edges (radius 0.08 limbs, 0.1 torso, 0.3 head) |
| Camera | Perspective, vertical FOV 50 deg (full-frame equivalent about 26 mm vertical); close-up at head height 4.6 u, 4.4 u in front of the face; every shot moves by itself (see Motion law) |
| Light rig (day) | Hemisphere sky #dfeeff / ground #8a7a64 at 1.25; sun (directional) #fff6e8 at 2.4 from offset [12, 30, 16]; ambient #ffffff 0.40; exposure 1.05 |
| Light rig (indoor) | Hemisphere #fffaf0 / #9a8c78 at 1.35; sun 1.6; ambient 0.50; exposure 1.05; ceiling point lights #fff1d8 intensity 30, distance 30, decay 1.6 at y 9; emissive white ceiling panels 3 x 0.2 x 1.4 |
| Light rig (night) | Hemisphere #5a6fb0 / #1a1d2e at 0.55; sun #9fb4ff 0.5; ambient 0.20; background #0a1030; exposure 1.0; cool point lights #b8c8ff intensity 20, distance 26 |
| Shadows | Sun casts PCF soft shadows: map 2048, bias -0.0004, normal bias 0.03, radius 4, shadow box +-30 u (40 outdoors) |
| Tone | ACES filmic tone mapping, sRGB output |
| Post | Soft vignette always on: radial from 0.30 H to 0.75 H, black at alpha 0.28. No grain. Optional per-range grade (bloom, tint, contrast) only for a deliberate mood beat |
| Shot length | 0.3 to 2.0 s, median about 1.15 s; 25 to 45 shots per 30 to 50 s |
| Cuts | Hard cuts on word starts; optional whip on a cut (0.16 s, blur 22 px, zoom +8 %); white flash 0.25 s; fades only at the very end |

### Cast

**The block body (units u, origin between the feet, +z = the side the face looks at).**

| Part | Size (w x h x d) | Pivot / position |
|---|---|---|
| Hips pivot | - | y 2.0 |
| Torso | 2 x 2 x 1, edge radius 0.1 | centre y 3.0 (hips + 1); front face carries the shirt print |
| Arms (2) | 1 x 2 x 1, edge radius 0.08 | shoulder pivots at x +-1.5, y 3.5; the block hangs from y 4.0 down to 2.0 |
| Legs (2) | 1 x 2 x 1, edge radius 0.08 | hip pivots at x +-0.5, y 2.0; the block hangs to the floor |
| Neck pivot | - | y 4.0 (top of the torso) |
| Head | 1.25 x 1.2 x 1.2, edge radius 0.3 | head group 0.62 above the neck, box centred 0.6 below that group (head spans about y 4.0 to 5.2) |
| Face decal | flat square 1.08 x 1.08 | on the head front, 0.606 in front of the head centre, 0.02 below it; drawn with a small polygon offset so it never flickers |
| Hair / hat | built on the head, adds about 0.1 to 0.3 u | total height about 5.3 |

- Two-colour limbs: sleeves are the shirt colour for the top 0.8 u (short), 1.75 u (long) or 0 (sleeveless), skin below. Trousers cover the whole leg, or the bottom 0.35 u is a shoe colour. Shirt prints on the torso front: plain (most), stripes, a hoodie pocket, a simple invented emblem or a short word; never a real logo.
- Hair styles to build from boxes and spheres on the head: messy, spiky, bun, long, curly, cap, quiff, pigtails, ponytail, buzz, afro, beanie, fedora, bald. Accessories at most one per person (glasses, crown, moustache, headphones).
- Kids: scale the whole avatar 0.75; small kids 0.6. Giants and tiny people: scale and move the camera to their size.
- A main character keeps one look for the whole short; extras get seeded random looks from the palettes above, at least 1.5 u apart and out of furniture.
- One avatar per character PER LOCATION: never let one avatar slide across a cut from one location to another; hide it outside its time window.

**Faces drawn in code (512x512 canvas, transparent background, ink #111111, round caps and joins).** Lines: brows 12 px, eye outlines 10 px, mouths 12 px. Reference grid: eye centres at (176, 210) and (336, 210); brow centres 70 px above the eye centres; mouth centre (256, 360). The texture maps onto the 1.08 u face square, so 100 px is about 0.21 u.

| Expression | Eyes | Brows | Mouth | Extras | Use it when |
|---|---|---|---|---|---|
| smile (default) | filled ovals 24 x 40 (half-axes) | none | arc, centre (256, 280), radius 100, from 0.2 pi to 0.8 pi | none | calm, default, narrator says something normal |
| happy | ovals 26 x 44 with a white 8 px highlight | none | open D: flat top line 200 px wide at y 330, half-ellipse 100 x 80 below, filled ink, pink tongue #ff6b7a | none | excited, good news, winning |
| goofy | ovals, the right one 30 % bigger | none | wide grin arc + tongue tab 40 x 50 hanging out | none | silly, proud of a dumb idea |
| smug | half-lid: oval cut flat at the top, pupils shifted 20 px sideways | one brow raised 20 px | small smirk: an S-curve 120 px rising to the right | none | scheming, lying, "I planned this" |
| neutral / deadpan | flat ovals 24 x 30 | flat 90 px lines | straight line 120 px at y 360 | none | unimpressed, awkward silence |
| sleepy | lower half-ovals (lids closed to 40 %) | none | short line 70 px | none | bored, tired, morning |
| surprised | white circles r 46 with ink pupils r 18 | raised arcs | O: ellipse 44 x 60 filled | none | something odd happens |
| shocked | huge white circles r 62, tiny pupils r 12 | none | tiny o: ellipse 18 x 24 | none | the big reveal, jaw-drop beat |
| scared / nervous | white circles r 50, pupils r 16 pushed to one side | worried (inner ends up 25 deg) | wavy line, 3 waves, 140 px | sweat drop #7fc8ff, 40 x 60, at (420, 150) | fear, being caught, waiting for trouble |
| sad | big ovals 34 x 48 with two white highlights | sad (inner ends up 30 deg) | frown arc, centre (256, 430), radius 80, 1.15 pi to 1.85 pi | a tear drop under one eye | lonely, rejected, pleading |
| sob | squeezed shut: > and < chevrons 60 px | sad | wide open trapezoid 180 x 90 with a white teeth band 16 px | two tear streams 24 px wide down to the chin | bawling, total loss |
| angry | ovals 24 x 34 | V: lines from (120, 140) to (220, 176) and mirrored | flat frown line or tight arc | none | annoyed, arguing |
| furious / yell | white circles r 44, pupils r 14 | thick V brows, 16 px | big open shout: ellipse 110 x 90, teeth bands top and bottom | anger marks: three short ticks at a corner | screaming parent, rage beat |

- Optional extra looks: love (hearts instead of eyes), evil (thin slanted eyes, wide grin with a tooth row), monster (black eyes, jagged mouth). Characters with moustaches or glasses get those as part of their face drawing, the same on every expression.
- Swap faces instantly on the stressed word; the hero gets a new face on almost every beat. No lip-sync: mouths are fixed per expression (the narrator does the talking).

### Stages

- One location per set, each in its own region of the scene at least 300 u apart on x (300, 600, 900...), so cameras in one never see another. Switch the light rig at every cut between locations (each location stores its own hemisphere, sun, ambient, background and fog).
- Room build: floor plane with a tile, carpet or wood canvas texture; three walls (back, left, right) and an optional ceiling at y 10 with ceiling panels; a contrasting low wall band (wainscot) 3 u high; a white skirting strip. Typical sizes: bedroom 18 x 18, kitchen 20 x 18, living room 22 x 18, classroom 26 x 26, hallway 12 wide x 90 deep.
- Outdoor build: a 200 x 200 grass plane, concrete path strips 6 to 14 u wide, round trees (trunk 0.5 to 0.7 radius x 5 tall, three spheres r 2.2 to 3 at y 6 to 7), the gradient sky, fog 60 to 160 u. A school front: a brick block 60 x 16 x 8 with window grids every 6 u, a glass door 8 x 7, an invented name sign.
- Prop sizes (u): door 3 x 7 in a 3.6 x 7.4 frame; desk top 3.2 x 2 at 2.4 high; chair seat 1.8 x 1.8 at 1.5; table 5 x 3.2 at 2.6; bed 4.4 x 8; bunk bed 10 tall; counter 8 x 3 x 2.2; fridge 3 x 7.5 x 2.6; locker 1.9 x 6.4 x 1.6; couch 8 wide; TV screen 5.7 x 3.2 emissive #22324f; whiteboard 12 x 4.5; window 6 x 5 with a bright sky inside; sign 4 x 1 with up to 84 px text.
- Density: 8 to 15 props per room, placed against walls so the middle stays clear for action and cameras. Bright, saturated, toy-clean; no grime, no realistic textures.
- Vehicles and animals are built from the same blocks (a car is a body box, a cabin box, four cylinder wheels r 0.6 to 0.9; a dog is 6 to 8 boxes).
- No text or signs in the top 22 % of the frame in any shot: that band belongs to the captions.

### Motion law

- Poses are named body states blended over 0.22 s (smoothstep): idle (arms swaying +-0.04 rad at 1.7 rad/s, head +-0.04), talk (one arm gesturing at 2 to 3 rad/s), walk (arms and legs swing +-0.8 rad at 1.6 steps a second, body bob 0.05 u), run (+-1.15 rad at 2.4 a second, forward lean 0.12 rad, bob 0.1 u), jump (both arms straight up, -2.9 rad), point (one arm forward -1.55 rad), arms up, wave (forearm swinging at 9 rad/s), sit (legs forward 90 deg, body down 0.5 u; on the floor down 1.5 u), crouch, lie, faint (tips over in 0.45 s), fall and flail (fast limb shakes at 8 to 13 rad/s), hug, cry (arms to the face, a 14 Hz shudder), shove (arms out in 0.18 s), scared (arms up, a fast tremble), shrug, facepalm, float, sleep.
- Turns: body yaw eases over the last 0.35 s before its key; head pitch and yaw over 0.3 s.
- Walks are position keys on the floor with the walk pose; arrive, then switch to idle. Feet do not need IK (the look is toy-like) but the body must not drift through furniture.
- The camera never stops: a shot with no explicit move gets an automatic dolly toward its look point of 17.5 % of the camera-to-subject distance per second of shot, clamped to 12 to 30 %, ease in-out. Shots under 1.0 s get a fixed 12 % ease-out "punch". Every 5th automatic shot pulls OUT instead of in. A small float of 1.2 % of the distance sideways and vertically, a different direction each shot. Measured on reference shorts: 81 % push-ins, 3 % static.
- Explicit moves only for a deliberate beat: a pull-out reveal, a low-angle hero rise, a whip (0.16 s). Shake: amplitude 0.3 u decaying over 0.45 s, only on impacts. Handheld drift 0.06 u only for a creepy beat.
- Shot types: close-up (camera 4.4 u in front of the face at head height 4.6), medium (8 to 10 u away at height 4), wide (15 to 25 u, height 6 to 9), over-the-shoulder (behind one head, 1 u to the side), low angle (height 1 to 2 looking up). The camera always sits on the face side of the character it is about.
- Literal staging: every noun and verb gets its own picture. "You sneeze" = the sneeze close-up; "and land in the cafeteria" = a wide of the cafeteria with a puff and the avatar appearing.
- Banned: a camera inside a wall, a prop or a car; a static camera; the last shot being a wide of a tiny figure (the payoff is big: a face or the gag filling the frame).

### Words on screen

- Captions: Nunito Black (900) or any similar rounded open-licence font, 66 px, white #ffffff fill, #141414 stroke 12 px with round joins, a drop shadow rgba(0,0,0,0.55) blur 10 offset y 5 px. Centred at 22 % of the frame height, max width 80 %, line height 1.08, balanced two-line wrap when a chunk is wider than 42 % of the frame.
- Chunking: up to 7 words (typical 3 to 5); break at punctuation once a chunk has 2 or more words, after any sentence end, and at any gap over 0.45 s. A caption holds to the next one's start, at most 0.7 s after its last word. Optional: one emphasis word per sentence in ALL CAPS.
- Captions follow the spoken words exactly (from `words.json`), sentence case, no highlight colour.
- Labels and floating counters (e.g. "x3" over a head, a money counter) are white rounded text with the same stroke, placed below 25 % of the height and never over a face.
- No title cards; the first spoken line is the hook.

### Sound

- Narrator: one bright, fast, deadpan storyteller voice, about 170 to 190 wpm (my estimate), with dead air removed (no pause longer than about 0.3 s except before a punchline). Characters rarely speak; when they do, the narrator voices the quote.
- The star sound: a deep cartoon boom (about 1.3 s) on each punchline, placed at the end of the punchline word or 0.05 s after, 5 to 10 per short. A heavier bass drop on the single biggest twist, at most once.
- Categories and gains (relative to the boom at 0 dB): meme stingers -6 to -10 dB (a bonk for a hit on the head, a "huh" for confusion, a ding for an idea, a wrong buzzer for a fail, a success chime, a coin sound for money, a bell for a notification); pops -6 dB (things appear or vanish, alternate 3 variants; a small UI ping -10 dB); whooshes -8 to -10 dB (fast camera move, quick cut, big body move or fall, a reverse whoosh that swells INTO a cut, cloth swings for grabs, a slow glide, a power whoosh for flying); impacts -6 to -10 dB (body hits floor, punch, small bump, heavy landing or door slam, a cinematic hit, a crash, breaking glass); risers -10 to -11 dB, 2.6 to 3.9 s long, placed so they END on the twist; fx -9 to -10 dB (glitch for teleport, sparkle for clean or magic, camera shutter, explosion, dizzy spin, slurp for eating).
- Built-in cue names cover the basics (`pop`, `whoosh`, `thud`, `ding`, `riser`, `click`, `tick`, `blip`); for the boom, the bonk and the rest use CC0 sound files saved in the project's assets folder, or synthesize them (a boom = a 45 to 60 Hz sine with a fast pitch drop and 1.2 s decay plus a short noise click).
- Music: an optional light, bouncy bed far under the voice (the mix ducks it); many shorts run with effects only. Loudness about -14 LUFS (K5).
- Script shape (30 to 50 s, about 90 to 150 words): hook line with the rule ("In this world, every time you X, Y happens."), 3 to 5 escalating examples each with a punchline, a twist that turns the rule on the hero, a payoff line. One sentence per beat; 2 to 4 beats per sentence on screen.

### Route 0: the shipped engine

This style ships with its own engine: `roblox` (runtime in `engines/roblox/` of the engines folder, its own skill folder in `engine-skills/roblox-story-shorts/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in this file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new roblox my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `roblox` (block characters with face decals, 9:16 only). Sample: `samples/roblox`.

**It does not run on the host page.** This engine has its own contract (`boot(url)`, scene imports, `ready()`,
`renderAt(t)`), not the shot API the host page expects, and its `vendor/` has no `three.module.js`. So
`engine.mjs frame / check / render` stop with "Failed to fetch dynamically imported module ... engine.js".
What works today: the sample ships an `index.html` runner that defines `window.FILM` and `window.renderAt(t)`, so the
plain film tools render it, once the engine files sit in the project folder:
1. `node engine.mjs new roblox my-short`
2. copy `engines/roblox/{engine.js,models.js,faces,fonts,vendor,sfx,lib}` into `my-short/`, and copy
   `engines/lowpoly/vendor/three.module.js` (three r170) into `my-short/vendor/`
3. `node preview.mjs my-short --times 1.2,3.6` (stills) and `node render.mjs my-short --to 3` (video)

**project.json**
- `settings.format`: `portrait` only (the engine is fixed at 1080 x 1920). `end` = the video length; the runner uses it
  as `FILM.duration`. The engine itself has no other settings: the look is fixed (studs, Nunito captions at 22 % height).
- `scenes`: one or more files that import from `'../engine.js'`. Everything is declared at load time (set, avatars,
  keys, cams), then evaluated at time t. No `shot()`, no `cue()`: write times in seconds from `audio/timeline.json`.

**Read first (paths in the pack)**
1. `engine-skills/roblox-story-shorts/references/api.md` (the whole engine; `engine_api.md` is the same file)
2. `engine-skills/roblox-story-shorts/references/shots.md`, `references/PITFALLS.md`, `references/faces.md`
3. `engine-skills/roblox-story-shorts/examples/sneeze.scene.js` (technique only)

**App-only steps in the skill docs, and what to use instead**
- Captions: the docs use `captions('audio/clean.json')` (a word list `{ words: [{ word, start, end }] }`). With our
  timeline, fetch `../audio/timeline.json` in the scene and pass `captions(null, { words: [...] })` (see the sample).
- `render_frames`: `preview.mjs` with `--times` (full-size PNGs; there is no `--scale`).
- `check_layout` (CLIP / CUT / HIDDEN / CAM): no equivalent. Look at a still in the middle of every shot.
- `check_preview`: `render.mjs` and `preview.mjs` print page errors; an unknown set, prop or face shows there.
- Sound (`sfx()` in the scene, `audio/sfx.json`, `scripts/mix.py`): `sfx()` only records cues. Write `cues.json` with
  the same times and the engine's own files (for example `"sfx": "sfx/boom/vine_boom.wav"`) and run `mix.mjs`.
- `scripts/tighten.py`, `rbxaudio.py`: not needed; write the scene in the voice's own time.

**Limits hit**
- `rel(a, [dx, dy, dz])` cameras at 9 studs still frame one person in 9:16. For a two-shot use world points
  (`pos: [0, 4.6, 17], look: [0, 3.2, 2]`, fov 50) with the two people about 4 studs apart.
- A `label()` over a head lands in the caption zone (top 22 %): leave it out or keep heads low in the frame.

### Route A: three.js

1. `node TOOLS/new.mjs shoe-lies --size 1080x1920 --fps 30 --dur 40`. Put the voice in `audio/voice.wav`, then `node TOOLS/captions.mjs shoe-lies --audio audio/voice.wav --script script.txt --max-words 6` for `words.json` and `captions.json`. Set `FILM.duration` = last word end + 0.5 s.
2. Beat list at the top of `shots.js`: one beat per clause with start time (a word start from `words.json`), location, who, pose, face, camera type, prop, sound. 25 to 45 shots.
3. Renderer: `WebGLRenderer({ canvas: film, antialias: true })`, pixel ratio 1, `shadowMap.enabled = true` with `PCFSoftShadowMap`, `toneMapping = ACESFilmicToneMapping`, `toneMappingExposure` from the rig (1.05 day and indoor, 1.0 night), `outputColorSpace = SRGBColorSpace`.
4. Geometry: `RoundedBoxGeometry` from `three/addons/geometries/RoundedBoxGeometry.js` (segments 3), cached per size. All avatar parts `castShadow` and `receiveShadow`.
5. Avatar: build the table above as nested groups (root -> tilt group -> hips group at y 2 -> torso, arm pivots, leg pivots, neck -> head). A pose is a function of (t, time since the pose started) returning rotations for both arms, both legs and the head plus body offsets; blend from the previous pose over 0.22 s (snippet 1).
6. Faces: one 512x512 canvas per expression, drawn once at load (snippet 2), wrapped in a `CanvasTexture` with `anisotropy = renderer.capabilities.getMaxAnisotropy()`, mipmaps on, `premultiplyAlpha` on; the face plane material is `MeshStandardMaterial({ transparent: true, alphaTest: 0.01, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })`. Swap `material.map` on the face key.
7. Locations: functions that build each room or outdoor area at its x offset and return its light rig; at each cut set the hemisphere, sun (position = location centre + [12, 30, 16]), ambient, background and fog for the shot's location.
8. Camera: per shot `{ t0, pos, look, fov: 50 }` where pos and look may follow an avatar (head position + offset each frame). Apply the auto dolly (snippet 3) unless the shot has an explicit move. Run a camera-inside-geometry test at the shot's first and last frame.
9. Overlay: a 2D canvas over `#film` with the vignette (radial gradient, alpha 0.28), floating counters and labels, then the captions from `captions.json` on top. Load the caption font in `FILM.ready`.
10. Test: `node TOOLS/preview.mjs shoe-lies --t 2.0`, then `--sheet 12` (look at every shot's middle frame: subject in frame, face readable, nothing between camera and face, right room lit). Write `cues.json` (booms at punchline word ends + 0.05 s, pops, whooshes), then `node TOOLS/mix.mjs shoe-lies --voice audio/voice.wav --cues cues.json` (add `--music` if used) and `node TOOLS/render.mjs shoe-lies --audio out/mix.m4a`.

Snippet 1, the six-part avatar (my own code):

```js
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const std = (c, r = 0.6) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
function block(w, h, d, r, mat, y, parent) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat);
  m.position.y = y; m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
export function avatar({ skin = '#f2c99b', shirt = '#2b62d9', pants = '#1d1f2a', sleeve = 0.8 } = {}) {
  const root = new THREE.Group(), hips = new THREE.Group(); hips.position.y = 2; root.add(hips);
  block(2, 2, 1, 0.1, std(shirt), 1, hips);                         // torso
  const J = {};
  for (const [k, x] of [['la', 1.5], ['ra', -1.5]]) {               // arms hang from the shoulder
    const g = new THREE.Group(); g.position.set(x, 1.5, 0); hips.add(g); J[k] = g;
    if (sleeve > 0) block(1, sleeve, 1, 0.08, std(shirt), 0.5 - sleeve / 2, g);
    block(0.98, 2 - sleeve, 0.98, 0.08, std(skin, 0.5), 0.5 - sleeve - (2 - sleeve) / 2, g);
  }
  for (const [k, x] of [['ll', 0.5], ['rl', -0.5]]) {               // legs hang from the hips
    const g = new THREE.Group(); g.position.x = x; hips.add(g); J[k] = g;
    block(1, 2, 1, 0.08, std(pants), -1, g);
  }
  const neck = new THREE.Group(); neck.position.y = 2; hips.add(neck); J.hd = neck;
  const head = new THREE.Group(); head.position.y = 0.62; neck.add(head);
  block(1.25, 1.2, 1.2, 0.3, std(skin, 0.5), -0.6, head);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.08), FACE_MAT());   // see step 6
  face.position.set(0, -0.62, 0.606); head.add(face);
  return { root, hips, J, face };
}
```

Snippet 2, one face drawn in code (the "scared" row):

```js
function drawScared(g) {                     // g = 2D context of a 512x512 canvas
  g.clearRect(0, 0, 512, 512); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = '#111';
  for (const [x, s] of [[176, -1], [336, 1]]) {
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x, 210, 50, 0, 7); g.fill();
    g.lineWidth = 10; g.stroke();                                   // eye outline
    g.fillStyle = '#111'; g.beginPath(); g.arc(x + 22, 216, 16, 0, 7); g.fill();   // pupils glance right
    g.lineWidth = 12; g.beginPath();                                // worried brow: inner end up
    g.moveTo(x + s * 55, 140); g.lineTo(x - s * 25, 112); g.stroke();
  }
  g.lineWidth = 12; g.beginPath(); g.moveTo(186, 365);              // wavy mouth, 3 waves over 140 px
  for (let i = 1; i <= 6; i++) g.quadraticCurveTo(186 + i * 23.3 - 11.7, 365 + (i % 2 ? -14 : 14), 186 + i * 23.3, 365);
  g.stroke();
  g.fillStyle = '#7fc8ff'; g.beginPath();                           // sweat drop at the top right
  g.moveTo(420, 120); g.quadraticCurveTo(445, 165, 420, 180); g.quadraticCurveTo(395, 165, 420, 120); g.fill();
}
```

Snippet 3, the automatic camera move:

```js
// shot = { t0, t1, pos: Vector3, look: Vector3 }, index i; numbers from the Motion law
function autoDolly(shot, i, autoCount, t, pos, look) {
  const len = Math.max(0.05, shot.t1 - shot.t0), u = Math.min(1, Math.max(0, (t - shot.t0) / len));
  const punch = len < 1.0, out = !punch && autoCount % 5 === 0;
  const amt = punch ? 0.12 : Math.min(0.30, Math.max(0.12, 0.175 * len));
  const k = punch ? 1 - (1 - u) ** 2 : (u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2);
  const dir = look.clone().sub(pos), d = dir.length(); dir.normalize();
  pos.addScaledVector(dir, d * amt * (out ? 1 - k : k));
  const side = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
  const ph = i * 2.399;                                             // a different float per shot
  pos.addScaledVector(side, d * 0.012 * Math.sin(ph) * (u - 0.5) * 2);
  pos.y += d * 0.012 * Math.cos(ph) * 0.5 * Math.sin(u * Math.PI);
}
```

**Clip check (write it into the page as a debug function, run it on each shot's middle frame):** collect the world bounding boxes of every non-avatar mesh. CAM = the camera position inside any box (shrunk 0.05 u). CLIP = an avatar's torso or head box overlapping a prop box by 0.4 u or more on all three axes. CUT = the subject's head centre projects outside x 0.08 to 0.92 or y 0.25 to 0.95 of the frame. HIDDEN = a ray from the camera to the face centre hits a non-avatar mesh first. Fix every CAM, CUT and HIDDEN, and every CLIP of 0.4 u or more.

### Route B: Blender MCP

Blender is a good fit for this look (bevelled boxes, a sun and a sky, clean EEVEE renders), but the 40 word-timed cuts and the captions are more work there. Recipe:

1. `scene.render.engine = 'BLENDER_EEVEE_NEXT'` (or `BLENDER_EEVEE`: check the name in your version), 1080x1920, fps 30. Colour management: view transform AgX (Blender 4.x; Filmic on older versions), look "Medium High Contrast", for the ACES-like toy look; switch to Standard if the shirt colours must match hex exactly. Shadows on, soft shadows on, light threshold 0.01.
2. Units: 1 Blender unit = 1 u. Avatar: cubes with a Bevel modifier (width 0.08 limbs, 0.1 torso, 0.3 head, segments 3), sizes and pivots from the Cast table (set each limb's origin to its shoulder or hip). Principled BSDF, roughness 0.5 skin / 0.6 cloth, metallic 0, base colours from the Fingerprint (enter hex in the colour picker).
3. Face: render each expression to a 512x512 PNG first (run the Route A face drawer once in the page and save the canvases into `assets/faces/`), then a 1.08 x 1.08 plane 0.606 in front of the head with an Image Texture (alpha blend mode "Alpha Clip" or "Dithered", threshold 0.01). One plane per expression, keyframing `hide_render` with CONSTANT interpolation, is the most reliable way to swap.
4. Lights (Blender units are watts and sun strength, so these are starting points tuned to look like the three.js rig): Sun strength 3.0, colour #fff6e8, angle 3 deg, rotation so it comes from [12, 30, 16]; world colour #dfeeff strength 0.8 for day (#5a6fb0, 0.3 at night); indoor ceiling Point lights 300 W #fff1d8, radius 0.5, at y 9; ceiling panels with Emission #ffffff strength 4.
5. Camera: `sensor_fit = 'VERTICAL'`, `sensor_height = 24`, `lens = 25.7` (50 deg vertical). Close-up: 4.4 u in front of the face at height 4.6, Track To constraint on an empty at the head. Animate the auto dolly with two keys per shot (start position, end position 12 to 30 % closer), Bezier ease in-out; keyframe camera cuts with CONSTANT interpolation, or use one camera per shot bound with timeline markers (`marker.camera = cam`).
6. Sets: build each location at x = 300 n; put the world colour per location on keyframes at the cuts (CONSTANT).
7. Vignette in the compositor: Ellipse Mask (width 0.9, height 0.9) -> Blur 300 px -> Mix Multiply with black at factor 0.28. Captions are better burned afterwards with the overlay page (K4): render the PNG sequence, then `node TOOLS/mix.mjs <project> --voice audio/voice.wav --cues cues.json --mux out/blender.mp4`.

```python
import bpy
s = bpy.context.scene
s.render.resolution_x, s.render.resolution_y, s.render.fps = 1080, 1920, 30
def part(name, size, loc, bevel, color, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.active_object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    b = o.modifiers.new('bevel', 'BEVEL'); b.width = bevel; b.segments = 3
    m = bpy.data.materials.new(name + '_mat'); m.use_nodes = True
    r, g, bl = (int(color[i:i+2], 16) / 255 for i in (1, 3, 5))
    m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (r ** 2.2, g ** 2.2, bl ** 2.2, 1)
    m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.6
    o.data.materials.append(m); o.parent = parent; return o
# Blender is Z-up: the avatar's y (up) becomes Z here
torso = part('HERO_torso', (2, 1, 2), (0, 0, 3), 0.1, '#2b62d9')
head = part('HERO_head', (1.25, 1.2, 1.2), (0, 0, 4.62), 0.3, '#f2c99b', torso)
```

### Which route when

three.js is the better default: the auto dolly, word-timed cuts, face swaps and captions live in one script and render with one command, and the soft shadows and tone mapping already give the toy look. Use Blender when the short needs a big custom set you would rather model by hand (a whole block town, a vehicle chase) or nicer global light; keep faces as the same code-drawn PNGs and burn captions afterwards.

### Shot cards

#### P61 Lie-growing shoes short
- Makes: a complete 40 s vertical block-character story short with captions, booms and a payoff close-up
- Route: three.js
- Settings: 1080x1920, 30 fps, 40 s, full resolution, ACES tone mapping, vignette 0.28, captions at 22 % height

~~~text
Make a 40 second vertical block-character story short about [PREMISE: in this world, every time you tell a lie, your shoes grow one size].
Look: 1080x1920. Original blocky avatars built from six rounded boxes: torso 2x2x1, arms and legs 1x2x1, head 1.25x1.2x1.2 with rounded edges, about 5.3 units tall. Hero Milo: skin #f2c99b, yellow shirt #f2c933 with short sleeves, denim trousers #4d79b8, red shoes that visibly lengthen by 0.4 units per lie. Mum: skin #c98d5e, purple shirt #6a3fc9, bun hair. Faces are flat ink drawings (#111111 lines 12 px on a 512 px texture) made in code: smile, smug, shocked, scared with a sweat drop, sad, sob, angry. Bright simple sets: a kitchen (wall #f1e6cf, check tiles), a classroom (wall #ece4d2, desks), a school hallway with blue lockers #3a6fd8. Soft sun shadows, ACES tone mapping, a soft vignette. No platform logos or catalogue items; all names invented.
Scene / Shots: 30 to 40 shots, 0.3 to 2.0 s each (median about 1.15 s), cut on word starts, one literal picture per clause: the rule, three escalating lies (homework, a broken vase, a fake sick day) each with a punchline, a twist where Milo's shoes jam in the classroom door, and a final big close-up of his face as he finally tells the truth and the shoes shrink with a pop.
Motion: every shot moves: a slow automatic push-in of 12 to 30 % of the distance (every 5th shot pulls out), punchy 12 % pushes on shots under 1 s; poses blend in 0.22 s; faces swap on the stressed word; close-ups at head height 4.4 units from the face, FOV 50.
Words on screen: rounded heavy white captions 66 px with a 12 px dark outline and a soft shadow, centred at 22 % of the height, 3 to 6 words each; no other text in the top 22 %.
Sound: fast deadpan narrator, a deep boom at the end of each punchline (6 total), pops when shoes grow, a riser ending on the twist, whooshes on big moves.
Checks: show me one test frame at 2.0 s and a 12-frame sheet before rendering.
~~~

#### P62 Hallway jaw-drop reveal
- Makes: a 4 s reveal sequence in a school hallway: walk, turn, shocked close-up, boom
- Route: three.js
- Settings: 1080x1920, 30 fps, 4 s, full resolution, indoor light rig, auto push-ins, captions on

~~~text
Make a 4 second vertical block-character sequence for the line [LINE: "You open your locker. It's full of frogs."].
Look: 1080x1920. Original block avatar Juno: torso 2x2x1, limbs 1x2x1, rounded head 1.25x1.2x1.2, skin #e0b48a, green shirt #2bb04a with long sleeves, black trousers #2a2a2a, a ponytail in #5a3a20. Face drawn in code as ink #111111 on a transparent 512 px texture. School hallway 12 units wide: tiles #f3f5f8 / #9fb8d8, wall #e9e6df, rows of lockers 1.9 x 6.4 in blue #3a6fd8 with every fourth one red #c83a3a, ceiling panels glowing white, warm point lights #fff4e0 at y 9, fog to the far end. Frogs are small green block animals (#5e9a3c body 0.6 x 0.4 x 0.8, white eye cubes with ink pupils).
Scene / Shots: (1) 0.0-1.2 s medium shot from 9 units away, camera height 4: Juno walks to the locker (walk pose, 1.6 steps a second) and stops; face smile. (2) 1.2-2.0 s close-up over her shoulder on the locker door swinging open 100 deg in 0.25 s. (3) 2.0-2.8 s insert: eight frogs tumble out with a fast camera punch of 12 %. (4) 2.8-4.0 s close-up of Juno's face, camera 4.4 units in front at height 4.6, FOV 50: face swaps to "shocked" (huge white eyes radius 62 px, tiny pupils, tiny o mouth) exactly on "frogs", a 0.3 unit camera shake decaying over 0.45 s.
Motion: automatic push-in on every shot, poses blend over 0.22 s, door and frogs on gravity.
Words on screen: captions "You open your locker." then "It's full of FROGS." in white 66 px with a 12 px dark outline at 22 % height.
Sound: a locker creak, a short whoosh on the door, a deep boom at the end of "frogs" plus 0.05 s, three quiet pops for frogs landing.
Checks: show me frames at 1.6 s and 3.4 s and confirm nothing sits between the camera and the face.
~~~

#### P63 Kitchen argument two-shot
- Makes: a 5 s kitchen exchange with alternating angry and sob faces and a cut to a wide
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 5 s, full resolution, indoor light rig, vignette 0.28

~~~text
Make a 5 second vertical block-character scene for the line [LINE: "Dad finds the empty cookie jar. Your little brother starts crying before anyone says a word."].
Look: 1080x1920. Original six-part block avatars with rounded edges (torso 2x2x1, limbs 1x2x1, head 1.25x1.2x1.2). Dad: skin #f7e0cc, white shirt #ffffff, grey trousers #3b3b44, a drawn moustache that stays on every face. Little brother Ozzie: scaled 0.75, skin #7a4a2e, orange shirt #e05a1a, spiky hair #111111. Faces are flat ink drawings made in code on a 512 px transparent texture. Kitchen 20 x 18 units: wall #f1e6cf, check tiles #f2efe8 / #d8d2c4, a counter 8 long, a fridge 3 x 7.5, a table 5 x 3.2 with a glass cookie jar (empty) on top, warm ceiling light #fff1d8, sun shadows, ACES tone mapping.
Scene / Shots: (1) 0.0-1.3 s low-angle medium on Dad lifting the jar to eye level (arm up pose), face neutral then angry (V brows, frown) on "empty". (2) 1.3-2.0 s insert on the empty jar turning in his hand. (3) 2.0-3.6 s close-up of Ozzie, camera at his head height (3.5), 3.3 units in front: face swaps to sob (squeezed eyes, wide mouth with a teeth band, two tear streams #7fc8ff) on "crying", cry pose with a fast shudder. (4) 3.6-5.0 s wide from 18 units: both in the kitchen, Dad holding the jar, Ozzie crying, a slow pull-out of 15 %.
Motion: automatic push-ins on shots 1 to 3, punch on the insert, faces swap on the stressed word, poses blend in 0.22 s.
Words on screen: white rounded captions 66 px with a 12 px dark outline at 22 % height, 3 to 5 words each, nothing else in the top band.
Sound: a glass clink, a "huh"-style confused sting on the empty jar, a sad wobbly sting and a deep boom at the end of "word".
Checks: show me frames at 0.9 s, 2.8 s and 4.5 s before rendering.
~~~

#### P64 Park poof payoff
- Makes: a 4 s outdoor payoff: a jump, a teleport puff and a big final face
- Route: three.js
- Settings: 1080x1920, 30 fps, 4 s, full resolution, day light rig with sky gradient and fog

~~~text
Make a 4 second vertical block-character payoff shot for the line [LINE: "So you jump one last time and land on the moon. Worth it."].
Look: 1080x1920. Original six-part block avatar Kip (torso 2x2x1, limbs 1x2x1, rounded head 1.25x1.2x1.2): skin #f2c99b, pink shirt #ff7aa8, navy trousers #1d2a44, a beanie in #7a1a2a. Faces are flat ink drawings made in code. Park: grass plane #5e9a3c, a concrete path #b9b9b4, round block trees (trunk 5 tall, sphere crowns radius 2.2 to 3), sky gradient #3d8ff0 to #9ccaf7, fog #cfe6fb from 60 to 160 units, sun #fff6e8 at 2.4 with soft shadows. Moon set 300 units away on x: a grey #c9c9c9 cratered block ground, black sky with stars, a blue-and-green planet sphere on the horizon, the night light rig (hemisphere #5a6fb0 at 0.55).
Scene / Shots: (1) 0.0-1.4 s low-angle wide from height 1.5: Kip crouches then jumps (arms straight up) and rises 6 units over 0.5 s. (2) 1.4-1.9 s white puff of 8 overlapping spheres where he was, a 0.25 s white flash. (3) 1.9-2.6 s wide on the moon: Kip lands in the jump pose, a dust puff, a 0.3 unit shake. (4) 2.6-4.0 s the payoff: a big close-up, camera 4.4 units in front at head height, the face filling the frame, swapping to "happy" (open D mouth, eye highlights) on "Worth", slow push-in of 20 %.
Motion: auto push-ins, poses blend in 0.22 s, the light rig switches at the cut to the moon.
Words on screen: captions white 66 px with a 12 px dark outline at 22 % height: "So you jump one last time", "and land on the moon.", "Worth it."
Sound: a power whoosh on the jump, a pop on the puff, a heavy landing thud, a deep boom at the end of "it".
Checks: show me frames at 1.0 s and 3.5 s; the final face must fill at least 45 % of the frame width.
~~~

### Known traps

| What went wrong | Do this instead |
|---|---|
| One avatar walked to a new location and slid across the cut, visible through walls | One avatar per character per location; hide it outside its time window |
| Locations built side by side leaked into each other's shots and light | Build locations at least 300 u apart on x and switch the whole light rig at every cut between them |
| The camera sat inside a wall, a prop or a car pillar | Test the camera position against every prop's box on each shot's first and last frame; move it before rendering |
| A character's face was hidden behind a chair back or another person | Raycast from the camera to the face centre; anything hit first is a HIDDEN finding to fix |
| Close-ups showed the back of the head | Put the camera on the face side of the character (in front, +z of its facing), 4.4 u away at head height |
| Static shots felt dead next to the references | Every shot moves: auto push-in of 12 to 30 %, a 12 % punch under 1 s, every 5th pulls out |
| Signs and labels collided with the captions | Keep the top 22 % of the frame free of any sign, label or title |
| The last shot was a wide of a tiny figure and the payoff fell flat | End on a big face or the gag filling the frame; tiny characters get a camera at their own size |
| Unseeded randomness gave a different frame on every render | Use a seeded PRNG for crowds, looks and puffs; the same t must give the same frame |
| Face decals flickered or showed dark fringes at distance | Polygon offset -2 on the face material, premultiplied alpha, mipmaps and max anisotropy; no semi-transparent grey leftovers in the drawings |
| Faces drawn with uneven weights looked like they came from different sets | One line weight family: brows 12, outlines 10, mouths 12 px at 512; same eye grid on every expression |
| Extras stood inside furniture or each other | Place crowds with a minimum 1.5 u spacing and test each against prop footprints |
| A sitting avatar's legs sank into the chair | Sit keys keep legs forward with the body 0.5 u down; seat heights about 1.5 u; check every seated still |
| Booms on every line stopped being funny | 5 to 10 booms per short, only on punchlines, at the word end + 0.05 s; one bass drop at most |
| A riser started on the twist instead of building to it | Align a riser's END to the twist moment (start = twist time - its length) |
| Shots longer than 2 s with one pose dragged | Split into 0.3 to 2.0 s shots; a longer shot only for one continuous action |

### Ship check

- [ ] 1080x1920, 30 fps, duration = last word end + about 0.5 s
- [ ] 25 to 45 shots for 30 to 50 s; no shot over 2.0 s unless it is one continuous action; median near 1.15 s
- [ ] Every cut lands on a word start (within 2 frames)
- [ ] Middle frame of every shot: subject in frame (head centre inside x 0.08 to 0.92, y 0.25 to 0.95), face readable, right location lit
- [ ] Clip check clean: no CAM, CUT or HIDDEN finding; no CLIP of 0.4 u or more
- [ ] No shot has a static camera (frame-to-frame camera position changes on every shot)
- [ ] Captions: 66 px white with a 12 px dark outline at 22 % of the height, at most 7 words, matching the spoken words
- [ ] Nothing but captions in the top 22 % of the frame
- [ ] The hero's face changes on most beats; each face matches the beat (shocked on reveals, sob on loss, smug on schemes)
- [ ] Every face, character, sign and prop is original; no platform logos, catalogue faces or real brand names anywhere
- [ ] 5 to 10 booms, each on a punchline word end; risers end on the twist; every effect has a visible event
- [ ] The final shot is a big readable face or gag, not a tiny wide
- [ ] Final mix about -14 LUFS, voice clear over effects, true peak below -1 dBTP

---

# Part 5. Bonus: editing kits

## B1. Talking-head recut

### What it does
Turns raw talking-head footage (one screen recording or main camera with the good mic, plus optional extra camera
clips of the same session) into a tight edit: only the sentences the video needs, each from its last clean take, no
restarts, stutters, inhales, fillers or dead air, joins that never click, picture frame-exact to the audio.
Inputs: the raw files, a one-line goal ("keep the tutorial, drop the warm-up"), optional spoken orders inside the
recording. Output: `edit.mp4` (or one file per camera angle on the same timeline), `edit.wav` (32-bit float master),
`script.md` (what was kept), a short report. Optional: captions or a lower third over the edit, YouTube chapters.

### Numbers
| Property | Value |
|---|---|
| Analysis audio | master track decoded to 48 kHz float (cuts) and 16 kHz mono 16-bit (transcriber); 8 kHz copies for sync |
| Loudness envelope | RMS per 10 ms frame, in dBFS |
| Speech threshold | -55 dBFS if the mic is noise-gated (20th percentile of frames <= -100 dB); otherwise min(-40, p20 + 15) dB |
| Utterances | regions above threshold; gaps < 300 ms merged; blips < 80 ms dropped |
| Transcription | each utterance on its own, 0.5 s padding, with forced alignment: about 20 ms word times |
| "Audible" in cut logic | -50 dBFS on the 10 ms envelope |
| Word start | soft onset (f, s, th, h at -60 to -45 dB) kept up to 150 ms before the aligned start; else last -50 dB moment within 100 ms; a steady hiss into the word kept up to 250 ms |
| Mouth click | burst <= 20 ms then a dip >= 8 dB to <= -45 dB before a non-plosive word: start at the dip (p t k b d g keep their burst) |
| Word end | over after >= 40 ms below -50 dB; a release burst <= 50 ms (the t of "can't") stays; new sound >= 60 ms rising >= 10 dB over the dip = cut at the dip |
| Drawn-out tail | followed up to 0.45 s past the aligned end, then until it drops under -45 dB; hard limit 0.8 s or 20 ms before the next word |
| Cut point | moved to the quietest 10 ms frame in the search window (100 ms before a word, +-30 to 50 ms after one) |
| Gaps inside a kept sentence | removed only if > 150 ms or holding >= 80 ms of sound that is no kept word |
| Joins | 20 ms equal-power (sine/cosine) crossfade, every join |
| Click scan | flag a join if the biggest sample step from 4 ms before to 25 ms after it exceeds 1.5 x the edit's 99.9th-percentile step |
| Numbers in speech | need >= 0.12 s per spoken syllable; shorter = the aligner lost them, take the sound between the neighbours |
| Last-take rule | a later take with >= 0.85 text similarity within the next 60 utterances wins |
| Playback kept on screen | 8 to 15 s, only what is shown; > 15 s needs a written reason; never > 25 s |
| Script check fail | >= 120 ms of audible sound that belongs to no kept word; any filler or doubled word heard on read-back |
| Camera sync | locate with 30 s envelope windows, refine with 3 s windows; reject points > 60 ms off the trend (speaker playback arrives 150 to 200 ms late) |
| Camera drift | fit only on clips with >= 600 s of points; typical -40 to -55 ppm (114 ms over 51 min seen) |
| Lipsync gate | 300 to 3400 Hz band-pass, 2 ms envelope, +-50 ms search, spans >= 2.5 s; every span within half a camera frame (16.7 ms at 29.97 fps); a constant 5 ms clip median is normal |
| Video | span i covers output frames round(o_i x fps) to round(o_(i+1) x fps) on one absolute grid; x264 CRF 16 (or hardware CQ 18), source fps and size; 24-bit PCM audio |
| Real results (for sanity) | 51:15 to 27:30; 39:07 to 20:04; 64:21 to 13:35; 25:41 to 13:56; lipsync within about +-14 ms |
| Chapters | first at 00:00, >= 10 s apart, times from the FINAL export; tags <= 500 characters |
| Overlay captions (optional) | 1080p: 2 to 4 words, bold sans 64 px, white `#FFFFFF`, 6 px stroke `#111111`, centre at 78 % of height (own choice); 4K: double |

### Method
1. Probe every file (`ffprobe`: duration, fps, variable frame rate, audio tracks, bitrate). List stray files. Never
   modify the originals; work in `work/`.
2. Extract the master audio (48 kHz float + 16 kHz mono). Build the 10 ms envelope, choose the threshold, cut the
   recording into utterances. A local voice-activity model is optional and only a second opinion: it mis-handles
   restarts and quiet word endings, the envelope decides.
3. Transcribe EVERY utterance on its own with the local Whisper-style transcriber (see K3) and word timestamps.
   Never trust one full-file pass: it silently drops whole passages and can repeat a sentence over silence.
   Load the model once for all utterances. Spell digits as spoken before aligning.
4. Extra cameras: find each clip in the master by envelope correlation, fit offset + drift per clip, mark warm-up
   clips that match nothing and report them.
5. Write `script.md` by reading the transcript in order (chunks of about 80 lines): one line per sentence the video
   needs, from its last clean take, only the words you mean. Select, never filter: anything not listed is gone.
   Apply the viewer test to every line (would the viewer miss it?): drop echoes, thinking aloud, waiting commentary,
   reactions that state nothing, fragments, a transition said twice. Never drop facts, numbers, prices, offers or
   calls to action. Spoken orders in the recording ("cut this whole part") are obeyed.
6. Turn the script into a cut list: find each line's words, read every edge from the waveform with the rules in
   the table, snap cuts to the quietest frame. Refuse earlier takes, reused words and out-of-order lines.
7. Render the audio with 20 ms crossfades, then read it back: transcribe the edit in chunks and compare with the
   script; scan for unaccounted sound and clicks. Fix only through `script.md`, never by hand-nudging joins.
8. Render the video per span on the absolute frame grid, concat losslessly, mux the edited audio. Frame count must
   equal round(duration x fps) exactly.
9. Lipsync gate per camera, then a contact sheet (4 points across the edit, plus 0.5 s either side of every camera
   switch). Look at it.
10. Optional overlays: transcribe the finished edit for word times (see K4), build an overlay page and composite it
   (step 11). Optional chapters from the final export.
11. Overlay compositing (no alpha output in the tools): for flat captions and lower thirds, the page fills the
   `film` canvas with key green `#00FF00` and draws solid shapes only (no soft shadows, no blur, a 6 px dark stroke
   instead); render it and key it over the edit with ffmpeg. For glass cards or soft shadows use the B2 plate
   method on just that time window.

Cut list shape (seconds in the source; `o` = start in the output, each join overlaps 0.020 s):
```json
{ "fps": 30, "xfade": 0.020,
  "spans": [ { "src": 12.415, "end": 19.880, "o": 0.000,  "line": "U18 | I built the whole deck in one night." },
             { "src": 23.105, "end": 27.640, "o": 7.445,  "line": "U21 | Then the real work started." } ] }
```
Per-span video on the absolute grid, then lossless concat and mux (frames k0 = round(o x fps), n = next k0 - k0):
```bash
ffmpeg -ss 12.415 -i raw.mp4 -frames:v 224 -an -c:v libx264 -crf 16 -pix_fmt yuv420p -r 30 seg/0001.mp4
printf "file 'seg/%s'\n" $(ls seg) > list.txt
ffmpeg -f concat -safe 0 -i list.txt -i edit.wav -map 0:v -map 1:a -c:v copy -c:a pcm_s24le edit.mov
```
Keying flat overlays over the edit:
```bash
ffmpeg -i edit.mov -i overlay.mp4 -filter_complex "[1:v]colorkey=0x00FF00:0.30:0.04[k];[0:v][k]overlay=0:0" -c:a copy edit_captioned.mov
```

### Shot cards

#### P65 Full tutorial recut
- Makes: a tight, verified edit of a raw tutorial recording with every restart and dead stretch removed
- Route: ffmpeg + overlay page
- Settings: source resolution and fps, 20 ms crossfades, -55 dBFS gated threshold, playback <= 15 s, no overlays

~~~text
Make a finished edit of my raw recording: [FILES: tutorial_raw.mp4 (screen + good mic) and cam_a.mp4, cam_b.mp4]. Goal: [GOAL: a 15 to 20 minute tutorial on building a budget spreadsheet, drop the warm-up chatter].
What to make: one edited screen file and one continuous facecam file, same length, same start, plus a 32-bit float WAV master and script.md.
Look: picture untouched, source resolution and frame rate, no zooms, no transitions, hard cuts only. Encode x264 CRF 16, 24-bit PCM audio.
Scene / Shots: build the edit script-first. Read the whole per-utterance transcript in order and list only the sentences the viewer needs, each from its LAST clean take, only the words I meant. Drop echoes, thinking aloud, waiting commentary, reactions that say nothing, fragments, transitions said twice, other-language lines, off-mic talk. Keep every fact, number, price and call to action. Obey spoken orders in the recording such as "cut this part". Keep screen playback only for what must be seen, 8 to 15 s each.
Motion: none. Every cut sits on the quietest 10 ms frame near a word edge; never clip a word ending or a soft first sound; remove in-sentence gaps over 150 ms; 20 ms equal-power crossfade at every join.
Words on screen: none.
Sound: speech threshold -55 dBFS if my mic is gated, else 15 dB over the noise floor. No music, no effects, no loudness change.
Checks: before rendering video, read the edit back against script.md and fail on any filler, doubled word or more than 120 ms of sound that is no kept word; scan every join for clicks. After rendering, frame counts must equal duration x fps exactly, lipsync of each camera within half a frame, and show me a contact sheet of 4 points plus every camera switch. Report raw length to edited length, takes used, playback kept, factual slips you noticed but did not fix.
~~~

#### P66 Short clip with captions
- Makes: a 45 to 60 s vertical clip cut from one long talk, with burned word captions and a name plate
- Route: ffmpeg + overlay page
- Settings: 1080x1920, 30 fps, 45 to 60 s, centre crop of the speaker, keyed caption overlay

~~~text
Make a 45 to 60 second vertical clip from my long recording [FILE: garden_talk.mp4] about [MOMENT: why I stopped watering my tomatoes every day].
What to make: 1080x1920 at 30 fps, the speaker centre-cropped from the 16:9 source (crop 608x1080 around the face, scale to 1080x1920), one MP4 with sound.
Look: footage untouched apart from the crop. Hard cuts only, no zoom bounce, no shake, no transitions.
Scene / Shots: find the strongest continuous answer to the moment above. Open on the sentence that states the point, then the reasons, then one closing line. Use each sentence's last clean take, only the words meant; remove restarts, ums, inhales and pauses over 150 ms with 20 ms crossfades at every join, cuts on the quietest 10 ms frame. Never cut a word ending.
Motion: captions swap instantly on each word group, no pop or bounce. A name plate enters at 1.0 s: a 260x10 px accent rule `#34C759` grows from the left in 0.6 s, the name slides up from a mask in 0.7 s, decelerating; it leaves upward at 5.0 s in 0.45 s, accelerating.
Words on screen: captions 2 to 4 words each, bold sans 64 px white `#FFFFFF` with a 6 px `#111111` stroke, centred at 78 % of the height, each group on screen 3 frames before its first word, held until the next group, cleared after a pause over 0.7 s. Name plate text: [NAME: Mara Ellison, allotment grower], 72 px bold over 40 px medium `#E5E5EA`, left edge at x 80, y 1500. No soft shadows, solid shapes only so the overlay keys cleanly.
Sound: original voice only, levelled to about -14 LUFS, true peak -1 dBTP. No music.
Checks: show me one test frame at 2.0 s with the plate and a caption before rendering, and a 12-frame sheet of the final. No caption may cover the mouth; no green fringe on caption edges.
~~~

### Known traps
| What went wrong | Do this instead |
|---|---|
| Whisper word stamps had no gaps; 51 min grouped into 38 "phrases" | Cut points come from the waveform envelope; the transcriber only supplies words |
| A full-file transcription repeated one sentence about 20 times over silence and dropped 488 words of a 64-min file | Transcribe every utterance separately; a full pass is only a coverage report |
| Restarts inside one breath survived a silence-based cut (5 to 9 per project) | Script-first: only listed words exist, then read the edit back against the script |
| The aligner showed one "their" for "their their" | End the kept word at the dip when new sustained sound (>= 10 dB rise) follows |
| "you can't" became "you can", "fix" lost its f | Read edges from waveform shape: keep release bursts <= 50 ms, soft onsets from -60 dB, tails up to 0.45 s |
| Numbers clipped in an approved edit ("five point five" became "five", 8 of 22 numbers) | Align numbers in spoken form; a number shorter than 0.12 s per syllable takes the sound between its neighbours |
| Needed sentences dropped because their numbers kept failing a check | Never trade content for a pass; stop and report the line with evidence |
| A lip smack kept before "So"; the long s of "super" lost 85 ms | Mouth-click rule (start at the dip after a <= 20 ms burst); keep a steady hiss into the word up to 250 ms |
| Clicks at joins inside continuous speech | Do not split a sentence unless the gap is > 150 ms or holds >= 80 ms of stray sound |
| One huge ffmpeg select expression with 448 terms failed to parse; trim + concat drifted half a frame per cut | Render each span on the absolute frame grid, concat losslessly, frame counts must match exactly |
| Cluster of sync points at a constant -170 ms | Desktop audio is recorded digitally while the camera hears speakers late: keep voice points only, reject > 60 ms off trend |
| Drift estimates from -79 to +17 ppm on short clips | Fit drift only on clips with >= 600 s of points; short clips take the median |
| Lipsync check showed +-100 ms on half the spans | It compared against a stale render; always regenerate the reference from the current audio |
| 89 s and 2 x 57 s playback blocks kept whole read as dead air | Playback 8 to 15 s, only what is shown; refuse > 25 s |
| A re-cut reused old segment files with a new span list | Sign the segment folder with a hash of the cut list and wipe it when the cut changes |

### Ship check
- [ ] Originals untouched (sizes and timestamps unchanged); everything written under `work/` and the output folder.
- [ ] `script.md` read as flowing text once more: no echo, no waiting talk, every fact and number still present.
- [ ] Cut list refused nothing silently: no earlier takes, no reused words, lines in recording order.
- [ ] Read-back of the edit: zero fillers, zero doubled words, no stretch >= 120 ms of sound outside kept words.
- [ ] Click scan: no flag inside any 20 ms crossfade.
- [ ] Every number in the script audible in full (spot-listen list in the report).
- [ ] Video frame count = round(audio duration x fps) exactly, for every output file.
- [ ] Each camera clip: lipsync spans within 16.7 ms (at 29.97 fps) of the clip median.
- [ ] Contact sheet read: facecam present where expected, same framing across switches, screen matches the words.
- [ ] Playback blocks 8 to 15 s each (any longer has a written reason, none over 25 s).
- [ ] Captions (if any): test frame at 2.0 s viewed, no green fringe, nothing over the mouth, groups 2 to 4 words.
- [ ] Final file probed: duration, fps, audio present, decodes end to end without errors.
- [ ] Report: raw to edited length and percent, takes used, playback kept, slips worth a listen.

## B2. Intro edit

### What it does
Turns a 20 to 75 s on-camera intro read into a remembered opening: small, clean animated graphics beside the
speaker that show each idea (cards, chips, counters, bars, a real waveform), landing on stressed words, with a
light camera zoom and a sound-effects pass keyed to every move. Inputs: the intro clip, optional brief and accent
colour. Output: `out/final.mp4` with voice + effects mixed, `storyboard.json`, a cue table.

### Numbers
| Property | Value |
|---|---|
| Canvas | 1920x1080 (or 3840x2160 for 4K sources; every px below doubles); source fps (30 default, 60 max) |
| Read clean-up | splice only false starts and dead air: keep 0.08 s before a kept range's first word and 0.15 s after its last; 20 ms equal-power crossfades; ranges >= 0.1 s |
| Safe zone | measured per clip from 8 stills; typical centred face + gestures x 675 to 1175, y 175 to 800 |
| Columns (1080p) | left x 130 to 650; right x 1280 to 1810; vertical anchor y 520 (eye line); chest band top y 860 |
| Edge margin | >= 100 px from every edge at maximum zoom |
| Type | Inter (any similar open-licence grotesque): headline 86 px 700, tracking -0.02 em, line-height 1.0; h2 66 px; sub 34 px 500 `#E5E5EA`; label 24 px 500 `#8E8E93`; big stat 150 px 700, tracking -0.04 em, tabular |
| Text shadow over footage | `0 3px 12px rgba(0,0,0,.45)`; none inside cards; no glow; sentence case |
| Palette | `#FFFFFF` text, `#E5E5EA` secondary, `#8E8E93` muted, `#3A3A3C` subtle UI, `#1C1C1E` dark card, accents `#007AFF` blue, `#34C759` green, `#FF9500` orange, `#FF3B30` red; ONE accent per video (warm light: orange, cool or neutral: blue) |
| Glass card | radius 20 px, fill `rgba(28,28,30,.78)` (or top-light gradient white .15 to .03 over `rgba(18,18,20,.34)`), backdrop blur 20 px, 1.5 px inner stroke `rgba(255,255,255,.18)`, shadow `0 12px 30px rgba(0,0,0,.35)`, padding 24/28, row gap >= 14 px; panels 25 to 75 % of frame width |
| Pill | radius 999, 36 px 700 text, leading 13 px accent dot |
| Ease: snapOut (every entrance) | cubic-bezier(0.08, 0.98, 0.18, 1) |
| Ease: mid (repositions, zoom-outs) | cubic-bezier(0.70, 0.00, 0.30, 1) |
| Ease: exitIn (every exit) | cubic-bezier(0.70, 0.00, 0.84, 0.00) |
| Ease: drift (holds) | cubic-bezier(0.30, 0.00, 0.70, 1) or linear |
| Durations (30 fps) | entrance 20 to 40 f (0.67 to 1.33 s); opacity helper 5 f (0.17 s) inside the move; reaction 10 f; exit 12 to 18 f (0.4 to 0.6 s); punch 12 to 15 f; zoom-out 20 to 24 f |
| Word ramp | per word y +0.9 em, opacity 0, blur 0.12 em to rest; 0.5 s, stagger 0.085 s; optional line scale 1.06 to 1.0 over 0.6 s |
| Card entrance | from x +-110 px, y +30 px, rotation +-3 deg, scale 0.96, opacity 0; 0.8 s snapOut; then drift 12 px along travel |
| Mask slide-up | y 115 % to 0, 0.7 s; mask side padding 200 px so sideways exits are not clipped |
| Exits | slide away 0.45 s exitIn, or scale 1.0 to 1.08 + fade 0.4 s for centred items |
| Overlap rule | next movement starts at the midpoint of the previous one: at = prevStart + 0.5 x prevDur |
| Hold rule | anything on screen > 1.5 s drifts (20 to 40 px at 4K, or +-1 % scale) |
| Zooms | punch 1.05 to 1.09 in 0.45 to 0.5 s, then drift to +1.5 to 2 % linearly over 2 to 3 s; zoom-out 0.7 to 0.8 s mid; opening push 1.00 to 1.03; final push to 1.12 into the cut; origin between face and active column |
| Peak travel | <= 7 px per frame at 1080p (no motion blur available; never fake it with big blurs) |
| Sync | entrance start = stressed word start - 0.08 s; rows on their own words; counters run the length of their phrase |
| Pace | one card per thought: about 5 s for dense reads, 8 to 12 s for reflective; >= 5 cards; empty frames on personal lines |
| SFX levels | whooshes -22 to -31 dB, clicks -20 to -28, ticks -28 to -32, blips -20 to -24; SFX median 12 to 20 dB under the voice |
| SFX density | <= 8 cues per 5 s; never the same sound twice within 1.5 s; pan left column -0.35, right +0.35 |
| Mix | voice + effects about -14 LUFS (K5) |

### Method
1. Make the project (K1) at the source size and fps, duration = clip length. Copy the clip; never modify the original.
2. Transcribe the read to `words.json` (K3/K4). If it has false starts or long dead air, splice them out first
   with ffmpeg (ranges and padding from the table, 20 ms crossfades) and transcribe again; never trim a good read.
3. Frame study: 8 stills across the clip into one sheet. Write `safeZone`, `columns` and `accent` into
   `storyboard.json`.
4. Plate: extract the clip's frames into `assets/plate/` at the project fps (snippet below). The page draws frame
   round(t x fps) + 1 into the `film` canvas, so glass blur and soft shadows composite correctly (the tools have no
   alpha output). Wait for the first plate image in `FILM.ready`.
5. Storyboard one card per spoken thought: id, start/end, column, content (kicker, headline <= 5 words per line,
   <= 2 lines, rows, pills, bars, counter), motion in/hold/out, zoom. Visualise, do not caption: a card is a small
   piece of UI that shows the idea, text is its label. A card that is only a kicker for more than 0.5 s is a bug.
6. Build `shots.js`: one table of named times at the top (from `words.json`), every element's transform a pure
   function of t through the four eases. Each moving thing gets its own wrapper per movement (entrance, drift,
   exit never fight over one transform). The camera zoom scales the plate and the graphics layer together.
7. Preview stills at every landing, every mid-transition and every zoom peak; fix collisions with the safe zone,
   clipped exits, crowding at zoom; re-preview. Then a 12-frame sheet.
8. Sound: write `cues.json` from the same named times. Whoosh on the fastest part of a move (start of an entrance,
   middle of a slide, end of an exit), click/blip on the landing frame, ticks for counters and rows, one `thud` or
   `riser` at most for the biggest moment. Silence on clean-footage moments and slow zooms. Mix voice + cues (K5).
9. Render with the mix as audio; probe; report a table time / card / motion / zoom / sound.

Plate extraction and the storyboard card shape:
```bash
ffmpeg -i intro.mp4 -vf fps=30,scale=1920:1080 -q:v 3 my-intro/assets/plate/%05d.jpg
```
```json
{ "id": "c3", "start": 7.37, "end": 13.10, "stressedWord": "nine", "column": "right",
  "content": { "kicker": "Last season", "counter": { "from": 0, "to": 9, "unit": "beds" } },
  "motion": { "in": ["cardIn", "count"], "hold": "drift y-12", "out": ["cardOut"] },
  "zoom": { "at": 7.45, "scale": 1.06, "origin": "40% 42%", "driftTo": 1.02, "outAt": 12.2 } }
```
Ease helper (cubic-bezier solved per frame, pure function of t):
```js
const bez = (x1, y1, x2, y2) => (p) => { let lo = 0, hi = 1, s = p;
  for (let i = 0; i < 24; i++) { s = (lo + hi) / 2; const x = 3*(1-s)*(1-s)*s*x1 + 3*(1-s)*s*s*x2 + s*s*s; x < p ? lo = s : hi = s; }
  return 3*(1-s)*(1-s)*s*y1 + 3*(1-s)*s*s*y2 + s*s*s; };
const snapOut = bez(.08,.98,.18,1), mid = bez(.7,0,.3,1), exitIn = bez(.7,0,.84,0);
const k = (t, t0, dur, ease) => ease(Math.min(1, Math.max(0, (t - t0) / dur)));
```

### Shot cards

#### P67 Full intro with glass cards
- Makes: a 30 to 45 s on-camera intro with 6 to 8 glass UI cards, one zoom per beat and a keyed sound pass
- Route: ffmpeg + overlay page
- Settings: 1920x1080, source fps, clip length, plate drawn in page, one accent, no music

~~~text
Make a finished intro from my on-camera read [FILE: intro_take3.mp4] for a video about [TOPIC: how I cut my grocery bill in half in three months].
What to make: the same length as the read (splice out false starts only, 20 ms crossfades), 1920x1080 at the clip's frame rate, footage untouched apart from zoom.
Look: graphics sit beside me, never on my face: measure the face-and-hands box from 8 stills first. Dark glass cards: radius 20 px, fill rgba(28,28,30,.78), 20 px backdrop blur, 1.5 px inner stroke rgba(255,255,255,.18), shadow 0 12px 30px rgba(0,0,0,.35). Inter: headlines 86 px bold, tracking -0.02 em; labels 24 px medium `#8E8E93`. White text, one accent: `#FF9500` if my room is warm, `#007AFF` if cool.
Scene / Shots: one card per spoken thought, 6 to 8 cards, each visualising the idea rather than captioning it: a receipt card whose total counts down from 412 to 198, chips for three habits, a bar that drains, a weekly calendar ticking off. Leave the frame clean on personal lines and the first second.
Motion: entrances cubic-bezier(0.08,0.98,0.18,1), 0.67 to 1.0 s, starting 0.08 s before the stressed word; exits cubic-bezier(0.70,0,0.84,0) in 0.45 s; repositions cubic-bezier(0.70,0,0.30,1). Word ramps: 0.5 s per word, 0.085 s stagger, 0.12 em blur only. The next card starts at the midpoint of the previous exit. Anything held over 1.5 s drifts 12 px. Zoom: punch to 106 % in 0.45 s on two key words, drift to 108 %, release in 0.7 s; final push to 112 % into the cut. No shake, no crossfades, no glow, no bounce.
Words on screen: headlines 5 words per line at most, 2 lines max, left-aligned in the free column, 100 px from every edge at full zoom.
Sound: my voice plus short effects on moves: whoosh on each card's fastest moment, click on each landing, ticks under the counter, one soft thud on the big number. Effects 12 to 20 dB under the voice. No music.
Checks: show me stills at every landing and every zoom peak before rendering; nothing inside my face box.
~~~

#### P68 Counter card beat
- Makes: a single 6 to 9 s beat: a stat card slides in, counts up on the spoken number, holds, exits
- Route: ffmpeg + overlay page
- Settings: 1920x1080, 30 fps, 6 to 9 s window of the clip, right column card 560 px wide, one punch-in

~~~text
Make one 6 to 9 second beat over my clip [FILE: intro_take3.mp4] from [WINDOW: 14.2 s to 22.0 s], where I say [LINE: "we went from zero to twelve hundred subscribers in one winter"].
What to make: 1920x1080 at 30 fps, exactly that window, my footage untouched apart from one gentle zoom.
Look: one dark glass card in the free right column (x 1280 to 1810, centred on y 520), 560 px wide, radius 20 px, fill rgba(28,28,30,.78), 20 px backdrop blur, 1.5 px inner stroke rgba(255,255,255,.18). Inside: a 24 px medium label "Subscribers" in `#8E8E93`, a 150 px bold tabular number in white, a 17 px tall progress bar track rgba(255,255,255,.14) filling in accent `#34C759`, and a small pill "one winter" with a 13 px green dot.
Scene / Shots: the card is the only graphic; my face box stays clear.
Motion: the card enters from the right 0.45 s before "zero": from x +110 px, y +30 px, rotation 3 deg, scale 0.96, 0.8 s with cubic-bezier(0.08,0.98,0.18,1), opacity only over the first 5 frames. The number counts 0 to 1200 with the same ease, running from "zero" to the end of "hundred". The bar fills with it. The pill slides up from a mask on "winter". While holding, the card drifts 12 px left. Exit right in 0.45 s with cubic-bezier(0.70,0,0.84,0) on the last word plus 0.3 s. Camera: punch to 105 % on "twelve" in 0.45 s, origin between my face and the card, drift to 106.5 %, release in 0.7 s before the exit.
Words on screen: only the card content; no captions.
Sound: whoosh peaking 0.1 s into the entrance at -26 dB, panned right; quiet ticks under the count, rising slightly, -30 dB; a click when the pill lands, -24 dB; a soft whoosh on the exit, -29 dB.
Checks: show me frames at the card landing, at "twelve" and mid-exit before rendering.
~~~

### Known traps
| What went wrong | Do this instead |
|---|---|
| Generic fades, back-out pops and 0.3 s crossfades looked like a template | Only the four eases; things move in and out, opacity is a 5-frame helper inside the move |
| 24 to 40 px blurs on whole panels looked messy | Per-word blur of 0.12 em is the only animated blur; a card's backdrop blur is a material and never animates |
| A tiny pause at the end of a move killed the smoothness | Start every chained move at the midpoint of the previous one, each on its own wrapper |
| Cards sat dead still for seconds | Every hold over 1.5 s drifts a few px or 1 % scale; never a wobble or loop |
| Camera shake (wiggle) rejected on sight | Zooms only: punch 5 to 9 %, drift 1.5 to 2 %, mid-ease release |
| Quick zoom jumps read as jarring | Slow and tasteful or clearly intended; dial amounts down, never up |
| Captions of the read felt corny | Visualise the idea (counter, bars, chips, waveform from the real envelope); text is a label |
| A lone 20 px chip or a kicker with nothing under it | Panels 25 to 75 % of the frame width; an empty card visible > 0.5 s is a bug |
| Text drifted into the face at zoom | Measure the safe zone per clip; bias the zoom origin toward the active column; keep 100 px margins at max zoom |
| Sideways exits clipped at the mask edge | Give masks 200 px side padding (negative margin to match) |
| A card arrived long before its first row | Card lands about 0.45 s before its first row's word |
| Tilted yellow "highlighter" jokes did not fit the house taste | No one-off tilted marker texts; nothing over the face |
| The same whoosh twice in a row sounded cheap | Never the same sound within 1.5 s; vary pitch rate 0.94 to 1.08 |
| Sounds on slow drifts and zooms cluttered the mix | Sound only where something moves fast or lands; silence on clean-footage moments |
| Changed animation times, old cue list | Cues read the same named times as the page; re-mix after every timing change |

### Ship check
- [ ] Original clip untouched; splice (if any) only removed false starts or dead air.
- [ ] Stills read at every landing, mid-transition and zoom peak; zero overlaps with the safe zone.
- [ ] Every entrance snapOut, every exit exitIn, every reposition mid; no other ease except a 10-frame reaction.
- [ ] Each chained move starts at the previous move's midpoint; every hold over 1.5 s drifts.
- [ ] No crossfade, no glow, no shake, no blur above 0.12 em.
- [ ] Each graphic starts 0.08 s before its stressed word (check 5 against `words.json`).
- [ ] Headlines <= 5 words per line, <= 2 lines; text >= 100 px from edges at max zoom.
- [ ] Zooms within 1.05 to 1.09 punch, final push <= 1.12.
- [ ] One accent colour only, from the palette.
- [ ] Cue list: <= 8 per 5 s, no repeat within 1.5 s, nothing on clean moments, nothing past the end.
- [ ] Effects 12 to 20 dB under the voice; mix about -14 LUFS.
- [ ] Final probed: size, fps, duration = clip (or spliced clip), audio present; 12-frame sheet read.

---

# Part 6. Ground rules and lessons paid for

These hold for every style and every route. Each rule is here because the opposite was tried and looked wrong. The
per-style lists ("Known traps" in each style file) go deeper; this file is what repeats across all of them.

### Ground rules

**Words first**

- The voice is locked before any picture is built. Every cut, caption and landing is timed from word starts.
- A picture change arrives 2 to 3 frames before the word it illustrates, never after it.
- One clause, one picture. If a sentence has no picture, cut the sentence.
- The first frame is a finished, lit, moving picture of the strongest moment. Nothing happens after the last word.

**Picture**

- One idea per shot. Reveal elements one after another, never all at once.
- Three depths in every 3D frame: something near, the subject, something behind. No empty floor, sky or ceiling
  filling a third of the frame.
- The subject is never hidden: not behind a prop, not under a hat brim, not behind another character, not inside the
  caption band, not cut by the frame edge.
- A vertical frame is narrow. Two people side by side barely fit; three do not. Stack things in depth or height.
- Real scale for people, seats and tables (person 1.6 to 1.9 m, seat 0.45 m, table 0.75 m) unless the style says
  otherwise. Wrong scale is the fastest way to look amateur.
- Dark styles stay readable: a subject lost in black is not moody, it is missing. Relight, never brighten in post.
- Colours come from the style's palette. Never invent an extra accent colour halfway through a film.

**Motion**

- Something moves in every frame: the camera, a character, an element. A frozen frame reads as a glitch.
- The camera always moves, slowly: a push, a drift or a small orbit. A push needs about 2.5 s to read.
- People act on the words: a gesture or a face change roughly every 1.2 s, landed just before the stressed word.
  An idle bob added "for life" is worse than a held pose.
- Ease everything. Linear moves look like a robot; overshoot (back ease) is for pops only.
- Loops close with sine and cosine, never with a modulo on a position.
- Feet do not slide, hands hold the thing they carry, bodies do not pass through chairs, tables or each other.

**Text on screen**

- One text animation at a time. The next starts after the last has settled.
- Text stays inside the frame for the whole camera move: check its first, middle and last frame.
- Every word on screen is spelled right, readable on a phone (26 px minimum on a 1080 frame) and held at least
  1.5 s after it settles.
- Numbers on screen equal the number being spoken, on the word it is spoken.
- Handwriting looks handwritten, pixel text uses a pixel font, counters use a monospace font so digits do not jitter.

**Sound**

- Every effect belongs to a visible event on that frame. No effect on a plain cut.
- The voice is never processed beyond level. Music and effects make room for it, not the other way round.
- No music unless asked or the style file says so.

**Originality and sources**

- Every logo, masthead, sign, product, name and character is an original invention. From a reference, take the
  style and leave the specifics. No real brands, no real private people, no likeness of a real person.
- Real public events, places and public figures may be shown when the film is about them; use public-domain or
  openly licensed pictures and record author, licence and source in `assets/credits.csv`.
- "PS1-style" and "Roblox-style" are descriptions of a look. Every character, face and asset is original geometry
  and original drawings; no platform logos, no catalogue items. This skill is not affiliated with any platform.
- Third-party models, sounds and fonts: CC0, public domain or permissive licences only, credited in the report.

**Working method**

- One test frame before any full render, on every route. Look at the picture yourself before the user sees it.
- Everything is deterministic: seeded random numbers, no clocks. The same time gives the same frame.
- Re-render only what changed. Draft at half size, final once.
- Time one frame before a long render and say how long the whole thing will take.
- Keep the machine usable: one render at a time, never a visible browser window, sound muted.
- Files go in the project folder; the report says exactly where the result is.
- Say what is true: what was checked, what fell short, what was estimated.

### Lessons paid for

Mistakes that were really made while building these styles, with the cure. Read this list before the first build
and again when a frame looks wrong.

| What went wrong | Do this instead |
|---|---|
| The scene looked like a 3D demo: abstract cubes on a grid standing in for an idea | Build a concrete little scene (a room, a machine, a person doing the thing) |
| The camera sat inside or just behind a prop and a flat block filled the frame | Test the camera position against the props on the first and last frame of each shot |
| The thing being talked about was hidden by a building, a chair back or another character | Raise or offset the camera; check a frame for every shot, not only the hero |
| A face slid into the caption band as the push-in moved the head down | Check each shot's LAST frame; reframe the shot, never move the captions |
| A close-up showed the back of the head | Put the camera on the side the character faces |
| Two people in a 9:16 frame were cut at both edges | Stand them within 1.2 m, staggered in depth, three-quarters to the lens |
| Legs went through chair seats, sitters sank into cushions or floated | Find the seat top, put the hips on it, check one still before copying the seating code |
| Chairs faced away from their table | A chair has the same yaw as its sitter and faces the table |
| A carried object floated beside the hand when the pose changed | Parent the prop to the hand or forearm end, not to a world position |
| Feet slid during walks | Move the body at the walk clip's own ground speed; planted foot slide under 3.5 cm |
| A dark look came out as plain underexposure | A key light that follows the subject, a rim, one practical; never fix it with brightness in post |
| White table tops, paper and walls blew out under bloom | Keep non-light surfaces under 0.8 brightness; tint paper cream; glow only on lamps and screens |
| Heavy grain, vignette, bloom and colour fringe made a clean look hazy | Finishing passes at the style's small numbers; if in doubt, less |
| Flat colours came out shifted (yellow turned orange) | Colour management mismatch: keep one colour space and exact hex colours for flat looks |
| A low-resolution render target without a depth buffer drew far walls over people | Always give the small target a depth buffer |
| Floors flickered where planes lay 1 to 3 mm apart | One floor per space; lift decals at least 1 cm; sensible near and far planes |
| Text and flash layers showed at t = 0 because their start values applied early | Every property is computed from t; look at frame 0 on the sheet |
| Random layouts changed between two renders of the same project | Seeded PRNG for everything random, built once at load time |
| A simulation broke when frames were rendered out of order | Make it a pure function of t: re-run from the start with a fixed step when t goes back |
| Fonts differed or failed on another machine | Bundle open-licence fonts in the project and await them before the first frame |
| A cue landed on the wrong occurrence of a repeated word | Search for a shot's words only after the previous shot's words |
| A count-up finished 0.6 s after the spoken number | Start counters their own length early so they land on the word |
| A counter showed 29,584 while the voice said "thirty thousand" | The number on screen is the number spoken |
| Captions collided with content in most scenes | Reserve the caption band from the first layout; nothing important under it |
| Two text animations ran at once and nobody knew where to look | One at a time |
| The previous picture stayed on screen through a skipped clause | Every clause gets a picture; no picture longer than the style's maximum |
| Everyone in a group shot moved at once | One person acts at a time; listeners hold still and blink |
| A new expression jumped on in one frame and read as a glitch | Change faces through a 2 to 3 frame in-between, on the word |
| A white flash on every lightning bolt strobed for two seconds | One flash, about 0.1 s, peaking at 70 % white |
| A script voiced much shorter than planned | Count words against the pace, and write the silent beats into the script |
| Shots ran 4 to 7 s with fades in a style that lives on hard cuts | Obey the style's shot length and transition table |
| The same transition three times in a row felt mechanical | Rotate through the style's transition set |
| A sound effect on every cut tired the ear in ten seconds | Effects on visible events only |
| Stand-in shapes and big words replaced pictures that could not be made | Never fake a picture with a box. Use a public-domain picture, draw it in code, or tell the user |
| Text inside downloaded or generated pictures was wrong and could not be fixed | Pictures carry no text; all type is drawn by the page |
| An encoded file dropped its audio track silently | Give ffmpeg an explicit duration (`-t`), not `-shortest`; verify the streams of the final file |
| A render ran for hours unannounced | Time one frame first, multiply, say it, then start |
| A fix was reported without looking at a new frame | Every fix is checked with a fresh frame before it is called fixed |

---

# Part 7. Prompt index

68 numbered prompts. Each sits in its style chapter under "Shot cards".

| No. | Prompt | Style | What it makes | Route | Where |
|---|---|---|---|---|---|
| P01 | Lighthouse lens explainer | Pixel art explainer | a complete 60 s pixel art explainer video with voiceover, HUD and sound | three.js | chapter S01 |
| P02 | Data pulses on a board | Pixel art explainer | a 10 s hardware close-up where a circuit board explains one data path | three.js | chapter S01 |
| P03 | Night city streaming reveal | Pixel art explainer | an 8 s establishing shot that rises from street level to reveal a whole night city | either (better: three.js) | chapter S01 |
| P04 | Real photo poster beat | Pixel art explainer | a 6 s b-roll beat that shows a real historic object as a pixel poster beside a counting stat | three.js | chapter S01 |
| P05 | Whole front-page explainer | Newspaper collage | a complete 60 s newspaper-collage explainer with a looping front-page finale | three.js | chapter S02 |
| P06 | Ransom hook opening | Newspaper collage | the first 6 s, a ransom-note hook beside a hero cut-out on kraft | three.js | chapter S02 |
| P07 | Quill writes, marker circles | Newspaper collage | a 7 s panel where a quill writes a line and a red marker circles one word | three.js | chapter S02 |
| P08 | Front-page finale loop | Newspaper collage | the closing 5 s, pull-back to the whole front page and a seamless loop push | three.js | chapter S02 |
| P09 | Whole flat science short | Flat explainer | a complete 40 s vertical flat-vector explainer with a recurring character | three.js | chapter S03 |
| P10 | Character jump with follow-through | Flat explainer | a 6 s shot of the main character jumping for joy with anticipation, squash and settle | three.js | chapter S03 |
| P11 | Hub of icons landing | Flat explainer | an 8 s hub-and-spoke diagram where icons land on the words that name them | three.js | chapter S03 |
| P12 | Inside the cell cutaway | Flat explainer | a 10 s inside-the-body shot where a colour change spreads from its cause | either (better: three.js) | chapter S03 |
| P13 | Whole paint-program history video | MS Paint stick figures | a complete 3 minute MS Paint stick-figure history explainer | three.js | chapter S04 |
| P14 | Reaction close-up punchline | MS Paint stick figures | a 3 s two-picture beat: a fact picture, then a huge shocked face | three.js | chapter S04 |
| P15 | Red route on a map | MS Paint stick figures | a 6 s map sequence with a date card, a route and a labelled destination | three.js | chapter S04 |
| P16 | Cross-section diagram picture | MS Paint stick figures | a 5 s diagram picture explaining layers underground, with beats | either (better: three.js) | chapter S04 |
| P17 | Bright clay full reconstruction | 3D reconstruction (bright clay tabletop and dark investigation) | a complete narrated 3D reconstruction of a real event in the bright clay tabletop look | either (better: three.js for the timeline and maps; people scenes may come from Blender) | chapter S05 |
| P18 | Dark investigation documentary | 3D reconstruction (bright clay tabletop and dark investigation) | a complete investigation-look documentary on any topic with mannequin dioramas, archive, documents and a network grid | three.js | chapter S05 |
| P19 | Mountain pass terrain flyover | 3D reconstruction (bright clay tabletop and dark investigation) | an 8 s establishing shot over real relief with a route that draws on | three.js (Blender also fine) | chapter S05 |
| P20 | Seated caller desk diorama | 3D reconstruction (bright clay tabletop and dark investigation) | a 6 s mannequin scene of a person taking a phone call at a desk, hands on real contacts | either (better: Blender MCP for the hand contacts) | chapter S05 |
| P21 | Tabletop photo evidence beat | 3D reconstruction (bright clay tabletop and dark investigation) | a 7 s bright clay shot of a clay scale model with a real archive photo in a print frame and a name tag | three.js | chapter S05 |
| P22 | Vertical dark route map | 3D reconstruction (bright clay tabletop and dark investigation) | a 10 s 9:16 dark map shot showing a journey between two real places with a date tag | three.js | chapter S05 |
| P23 | Whole vertical low-poly short | Low poly shorts (game-capture people, one shot per clause) | a complete 9:16 narrated low-poly game-capture short, one shot per clause | either (better: three.js) | chapter S06 |
| P24 | Moody casino number banner | Low poly shorts (game-capture people, one shot per clause) | one 3 s Moody shot where an 8-bit banner number pops next to a slot cabinet | three.js | chapter S06 |
| P25 | Bright clinic walk and track | Low poly shorts (game-capture people, one shot per clause) | a 4 s Bright tracking shot of a nurse walking a hospital corridor with a callout counter | either (better: three.js) | chapter S06 |
| P26 | Lab void explainer orbit | Low poly shorts (game-capture people, one shot per clause) | a 3.5 s symbolic void shot, one object orbiting with a pixel label | either (better: three.js) | chapter S06 |
| P27 | Office dutch insert pull-out | Low poly shorts (game-capture people, one shot per clause) | a 2.5 s office insert of a monitor that snaps out to the wide room | either (better: three.js) | chapter S06 |
| P28 | Whole cartoon explainer short | 3D cartoon shorts (three.js) | a complete 40 s vertical 3D cartoon explainer with a big-headed hero, dense sets, captions and sound effects | three.js | chapter S07 |
| P29 | Counter-top two-character dialogue | 3D cartoon shorts (three.js) | a 7 s two-shot where a shop owner answers the hero across a counter with one quoted line | either (better: three.js) | chapter S07 |
| P30 | Reaction close-up gag | 3D cartoon shorts (three.js) | a 4 s close-up where the hero's deadpan snaps to ring eyes on the punchline with a gag punch-in | three.js | chapter S07 |
| P31 | Number lands on word | 3D cartoon shorts (three.js) | a 6 s shot where a wall counter rolls and lands exactly on a spoken number while the hero reacts | three.js | chapter S07 |
| P32 | Dive into the machine | 3D cartoon shorts (three.js) | a 9 s travelling shot that pushes into a vending machine, flies through its opening panel and settles on the part that decides | either (better: three.js) | chapter S07 |
| P33 | Whole cartoon short | 3D cartoon shorts (Blender) | a complete 40 to 45 s vertical 3D cartoon short with narration, lip-synced quotes and captions | Blender MCP (three.js fallback: S07) | chapter S08 |
| P34 | Two on a bench | 3D cartoon shorts (Blender) | a 7 s seated two-character dialogue beat with lip-sync and one reaction take | Blender MCP | chapter S08 |
| P35 | Night laundromat interior | 3D cartoon shorts (Blender) | a 9 s lit night interior with a slow truck, practical lights and a lonely character | Blender MCP | chapter S08 |
| P36 | Doorway entrance reveal | 3D cartoon shorts (Blender) | a 6 s entrance: a character walks in through a real door, the camera flies from a wide to an MCU on the word | Blender MCP | chapter S08 |
| P37 | What-if face memory film | Stick stories ("What if you..." silhouette stories) | a complete 90 s letterboxed "What if you..." story with stick silhouettes, a running counter, a map and an end card | three.js | chapter S09 |
| P38 | Breakfast inserts with counter | Stick stories ("What if you..." silhouette stories) | a 6 s run of three hand inserts and one reaction close-up, with a counter landing on a spoken number | three.js | chapter S09 |
| P39 | Route across the map | Stick stories ("What if you..." silhouette stories) | an 8 s full-frame world-map graphic with pins, a drawn route, a distance pill and a cut to the hero's face | three.js | chapter S09 |
| P40 | Night street walk vertical | Stick stories ("What if you..." silhouette stories) | a 7 s vertical walk with a trucking camera, layered parallax and a corner label | three.js | chapter S09 |
| P41 | Whole desk-collage short | Editorial paper collage | a complete 30 s vertical editorial collage explainer | three.js | chapter S10 |
| P42 | Odometer stat on grid | Editorial paper collage | a 3.5 s stat shot, a huge number rolling in on an index card on graph paper | three.js | chapter S10 |
| P43 | Rack focus to cork board | Editorial paper collage | a 6 s sequence, a rack-focus change of topic into a cork board with pins and red string | either (better: three.js) | chapter S10 |
| P44 | Archive spotlight document | Editorial paper collage | a 5 s history shot, an old document under a spotlight on a wood desk with a wax-red highlight | either (better: Blender MCP for the lamp light, three.js for speed) | chapter S10 |
| P45 | Airport gate walk film | PS1-style low-poly film | a complete 50 s PS1-style low-poly film with voiceover, a small cast, pixel captions and sound | three.js | chapter S11 |
| P46 | Diner reaction close-up | PS1-style low-poly film | a 3.5 s close-up where one character's pixel face reacts on two words | three.js | chapter S11 |
| P47 | Hotel corridor whip chase | PS1-style low-poly film | a 4 s energetic chase shot with whip pans in and out and motion blur | three.js | chapter S11 |
| P48 | Token kiosk POV insert | PS1-style low-poly film | a 3 s first-person insert where a hand trades coins for a token and a counter pops | either (better: three.js) | chapter S11 |
| P49 | Whole PS1-style vertical short | PS1-style shorts (vertical, hard cuts, wobbling low-res 3D) | a complete 34 s 9:16 PS1-style explainer, one hard cut per clause | three.js | chapter S12 |
| P50 | POV hands hook shot | PS1-style shorts (vertical, hard cuts, wobbling low-res 3D) | a 2.5 s first-person opening shot with hands holding an object toward the lens | three.js | chapter S12 |
| P51 | Concept void number reveal | PS1-style shorts (vertical, hard cuts, wobbling low-res 3D) | a 3 s abstract beat, one object over an animated liquid background with a 3D callout | three.js | chapter S12 |
| P52 | Same-framing state change dissolve | PS1-style shorts (vertical, hard cuts, wobbling low-res 3D) | a 3.5 s locked-off shot where one object changes state through a 0.35 s match-dissolve | three.js | chapter S12 |
| P53 | Whole ink-and-wash essay | Hand-drawn ink and watercolour | a complete 90 s hand-drawn ink and watercolour explainer on paper | three.js | chapter S13 |
| P54 | Growing ink tree diagram | Hand-drawn ink and watercolour | a 10 s shot of a recursive tree drawing itself as the narrator lists its parts | three.js | chapter S13 |
| P55 | Flock of ink birds | Hand-drawn ink and watercolour | an 8 s shot of a flocking simulation drawn in ink and wash | three.js | chapter S13 |
| P56 | Illustrated navy night chart | Hand-drawn ink and watercolour | a 9 s illustrated-variant shot on a dark navy ground with hatching and pencil construction lines | either (better: three.js) | chapter S13 |
| P57 | Whole mind reel | Editorial mind reel (monochrome kinetic print) | a complete 20 s monochrome kinetic-print reel with 3 worlds and seams | three.js (HTML/canvas page) | chapter S14 |
| P58 | Hero word squash-in | Editorial mind reel (monochrome kinetic print) | a 4 s paper-world beat, lead-in then a huge hero word landing on the voice | three.js (HTML/canvas page) | chapter S14 |
| P59 | Eye dive seam | Editorial mind reel (monochrome kinetic print) | a 5 s beat, a procedural eye with saccades, then a dive through the pupil into a dark world | three.js (HTML/canvas page) | chapter S14 |
| P60 | Pull-back board reveal | Editorial mind reel (monochrome kinetic print) | a 6 s dark-world ending, a spotlight cone then a pull-back that reveals the whole board | three.js (HTML/canvas page) | chapter S14 |
| P61 | Lie-growing shoes short | Roblox-style story shorts (block characters) | a complete 40 s vertical block-character story short with captions, booms and a payoff close-up | three.js | chapter S15 |
| P62 | Hallway jaw-drop reveal | Roblox-style story shorts (block characters) | a 4 s reveal sequence in a school hallway: walk, turn, shocked close-up, boom | three.js | chapter S15 |
| P63 | Kitchen argument two-shot | Roblox-style story shorts (block characters) | a 5 s kitchen exchange with alternating angry and sob faces and a cut to a wide | either (better: three.js) | chapter S15 |
| P64 | Park poof payoff | Roblox-style story shorts (block characters) | a 4 s outdoor payoff: a jump, a teleport puff and a big final face | three.js | chapter S15 |
| P65 | Full tutorial recut | Talking-head recut | a tight, verified edit of a raw tutorial recording with every restart and dead stretch removed | ffmpeg + overlay page | Part 5, B1 |
| P66 | Short clip with captions | Talking-head recut | a 45 to 60 s vertical clip cut from one long talk, with burned word captions and a name plate | ffmpeg + overlay page | Part 5, B1 |
| P67 | Full intro with glass cards | Intro edit | a 30 to 45 s on-camera intro with 6 to 8 glass UI cards, one zoom per beat and a keyed sound pass | ffmpeg + overlay page | Part 5, B2 |
| P68 | Counter card beat | Intro edit | a single 6 to 9 s beat: a stat card slides in, counts up on the spoken number, holds, exits | ffmpeg + overlay page | Part 5, B2 |

---

# Appendix T. The tool scripts

Small Node scripts written for this skill (Node 18 or newer, ffmpeg; the one npm dependency is puppeteer, plus three for the pages). Save each block under its file name in a folder named `tools`; `starter/` files go in `tools/starter/`.

## tools/lib.mjs

~~~~js
// Abhyuday 3D tools: shared helpers. Node 18+ and ffmpeg. One npm dependency: puppeteer.
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const TOOLS_DIR = path.dirname(fileURLToPath(import.meta.url));
// shared folder for the one-time npm install and the remembered pack paths (ABHYUDAY_HOME moves it)
export const SHARED_DIR = process.env.ABHYUDAY_HOME || path.join(os.homedir(), '.abhyuday-3d');
const WIN = process.platform === 'win32';

// ---------- arguments ----------
// parseArgs(['my-video','--t','2','--draft']) -> { _: ['my-video'], t: '2', draft: true }
export function parseArgs(argv = process.argv.slice(2)) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      if (eq > 2) { out[a.slice(2, eq)] = a.slice(eq + 1); continue; }
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) out[key] = true;
      else { out[key] = next; i++; }
    } else out._.push(a);
  }
  return out;
}

export function fail(msg) {
  console.error('ERROR: ' + msg);
  process.exit(1);
}

export function projectDir(args) {
  const dir = path.resolve(args._[0] || '.');
  if (!fs.existsSync(path.join(dir, 'index.html')) && !fs.existsSync(path.join(dir, 'project.json'))) {
    fail(`no index.html or project.json in ${dir}. Make a project first: node new.mjs <folder>  (or: node engine.mjs new <engine> <folder>)`);
  }
  return dir;
}

export function parseSize(s) {
  if (!s) return null;
  const m = /^(\d+)x(\d+)$/i.exec(String(s));
  if (!m) fail(`--size must look like 1080x1920, got "${s}"`);
  return { width: +m[1], height: +m[2] };
}

// ---------- ffmpeg ----------
let ffmpegPath = null;
export function findFfmpeg() {
  if (ffmpegPath) return ffmpegPath;
  const names = [process.env.FFMPEG, 'ffmpeg', '/opt/homebrew/bin/ffmpeg', '/usr/local/bin/ffmpeg',
    '/usr/bin/ffmpeg', 'C:\\ffmpeg\\bin\\ffmpeg.exe'].filter(Boolean);
  for (const n of names) {
    const r = spawnSync(n, ['-version'], { encoding: 'utf8' });
    if (r.status === 0) { ffmpegPath = n; return n; }
  }
  fail('ffmpeg not found. Install it (macOS: brew install ffmpeg, Windows: winget install ffmpeg) or set FFMPEG=/path/to/ffmpeg');
}

export function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'], ...opts });
    let out = '', err = '';
    p.stdout && p.stdout.on('data', (d) => { out += d; });
    p.stderr && p.stderr.on('data', (d) => { err += d; });
    p.on('error', reject);
    p.on('close', (code) => {
      if (code === 0 || opts.allowFail) resolve({ code, out, err });
      else reject(new Error(`${path.basename(cmd)} exited ${code}\n${err.split('\n').slice(-12).join('\n')}`));
    });
  });
}

export async function ffmpeg(args, opts) {
  return run(findFfmpeg(), ['-hide_banner', '-y', ...args], opts);
}

// duration in seconds of any media file (parsed from ffmpeg's own report, so ffprobe is not needed)
export async function mediaDuration(file) {
  const r = await run(findFfmpeg(), ['-hide_banner', '-i', file], { allowFail: true });
  const m = /Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(r.err);
  if (!m) fail(`cannot read duration of ${file}`);
  return (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]);
}

// ---------- npm packages (three, puppeteer) ----------
function resolveFrom(base, name) {
  try { return createRequire(path.join(base, 'noop.js')).resolve(name); } catch { return null; }
}

// Find a package starting at the project folder (walks up through parents), then the tools folder, then ~/.abhyuday-3d
export function findPackageDir(name, dir) {
  for (const base of [dir, TOOLS_DIR, SHARED_DIR].filter(Boolean)) {
    // three hides its package.json behind "exports", so look for the folder itself while walking up
    let cur = path.resolve(base);
    for (;;) {
      const cand = path.join(cur, 'node_modules', name);
      if (fs.existsSync(path.join(cand, 'package.json'))) return cand;
      const up = path.dirname(cur);
      if (up === cur) break;
      cur = up;
    }
  }
  return null;
}

export async function loadPuppeteer(dir) {
  for (const name of ['puppeteer', 'puppeteer-core']) {
    for (const base of [dir, TOOLS_DIR, SHARED_DIR]) {
      const entry = resolveFrom(base, name);
      if (entry) {
        const mod = await import(pathToFileURL(entry).href);
        return { puppeteer: mod.default || mod, name };
      }
    }
  }
  fail('puppeteer is not installed. Run: node new.mjs <folder>  (it installs three and puppeteer), or  npm install puppeteer  inside the project folder.');
}

export function npmInstall(dir, pkgs) {
  // only the small headless shell is needed, not the full test browser (saves about 400 MB on the first run)
  const env = { ...process.env, PUPPETEER_CHROME_SKIP_DOWNLOAD: process.env.PUPPETEER_CHROME_SKIP_DOWNLOAD || 'true' };
  const r = spawnSync(WIN ? 'npm.cmd' : 'npm', ['install', '--no-audit', '--no-fund', ...pkgs],
    { cwd: dir, stdio: 'inherit', shell: WIN, env });
  return r.status === 0;
}

// ---------- the engines pack ----------
// Looked for in this order: ABHYUDAY_ENGINES, the path saved by "engine.mjs setup", the pack inside the plugin,
// then a separately unzipped abhyuday-3d-engines folder in the usual places.
export const PACK_MARK = path.join(SHARED_DIR, 'engines-path.txt');
export const isPack = (d) => !!d && fs.existsSync(path.join(d, 'host', 'host.html')) && fs.existsSync(path.join(d, 'engines'));
export function findPack() {
  const home = os.homedir();
  const cands = [process.env.ABHYUDAY_ENGINES];
  try { cands.push(fs.readFileSync(PACK_MARK, 'utf8').trim()); } catch {}
  cands.push(path.join(TOOLS_DIR, '..', '..', '..', 'pack'), path.join(TOOLS_DIR, '..', 'pack'));
  const names = ['abhyuday-3d-engines', 'abhyuday-3d-engines-main'];
  const spots = [path.join(TOOLS_DIR, '..', '..', '..', '..'), home, path.join(home, 'Downloads'), path.join(home, 'Documents'),
    path.join(home, 'Desktop'), process.cwd(), path.join(process.cwd(), '..')];
  for (const s of spots) for (const n of names) { cands.push(path.join(s, n)); cands.push(path.join(s, n, n)); cands.push(path.join(s, n, 'pack')); }
  for (const c of cands) if (isPack(c)) return path.resolve(c);
  return null;
}
export const ENGINE_ALIAS = { 'pixel-art': 'pixel', collage: 'newspaper-collage', blender: 'toon-blender', paper: 'paper-editorial' };
// the runtime folder of the engine a project names in project.json ("engine"), or null
export function engineRuntime(dir) {
  try {
    const P = JSON.parse(fs.readFileSync(path.join(dir, 'project.json'), 'utf8'));
    const id = ENGINE_ALIAS[P.engine || P.style] || P.engine || P.style;
    const pack = findPack();
    const rt = id && pack ? path.join(pack, 'engines', id) : null;
    return rt && fs.existsSync(rt) ? rt : null;
  } catch { return null; }
}

// ---------- local static server (ES modules do not load from file://) ----------
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream',
  '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.mp4': 'video/mp4',
  '.webm': 'video/webm', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.txt': 'text/plain; charset=utf-8', '.wasm': 'application/wasm', '.hdr': 'application/octet-stream',
  '.ktx2': 'image/ktx2', '.srt': 'text/plain; charset=utf-8',
};

export function startServer(dir) {
  const threeDir = findPackageDir('three', dir);
  const runtime = engineRuntime(dir);
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let p = decodeURIComponent((req.url || '/').split('?')[0]);
      if (p === '/') p = '/index.html';
      if (p === '/favicon.ico') { res.writeHead(204); res.end(); return; }
      let root = dir;
      if (p.startsWith('/__three/')) {
        if (!threeDir) { res.writeHead(404); res.end('three is not installed'); return; }
        root = threeDir; p = p.slice('/__three'.length);
      }
      let file = path.normalize(path.join(root, p));
      if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
      if (runtime && root === dir && !fs.existsSync(file)) {          // an engine project: engine.js, models.js, faces, fonts, vendor ...
        const alt = path.normalize(path.join(runtime, p));
        if (alt.startsWith(runtime) && fs.existsSync(alt)) file = alt;
      }
      fs.stat(file, (e, st) => {
        if (e || !st.isFile()) { res.writeHead(404); res.end('not found: ' + p); return; }
        res.writeHead(200, {
          'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
          'Content-Length': st.size, 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*',
        });
        fs.createReadStream(file).pipe(res);
      });
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port, hasThree: !!threeDir }));
  });
}

// Optional queue for busy machines: set ABHYUDAY_RENDER_LOCK=<folder path> and only one render or preview runs at a time.
export async function renderLock() {
  const lock = process.env.ABHYUDAY_RENDER_LOCK;
  if (!lock) return;
  const pidFile = path.join(lock, 'pid');
  for (let i = 0; i < 3600; i++) {
    try { fs.mkdirSync(lock); fs.writeFileSync(pidFile, String(process.pid)); break; }
    catch {
      let alive = true;
      try { process.kill(+fs.readFileSync(pidFile, 'utf8'), 0); } catch (e) { alive = e.code === 'EPERM'; }
      if (!alive) { try { fs.rmSync(lock, { recursive: true, force: true }); } catch {} continue; }
      if (i % 30 === 0) console.log('waiting for another render to finish ...');
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  const free = () => { try { if (+fs.readFileSync(pidFile, 'utf8') === process.pid) fs.rmSync(lock, { recursive: true, force: true }); } catch {} };
  process.on('exit', free);
  for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { free(); process.exit(1); });
}

// ---------- the headless browser ----------
// Never opens a visible window. The small "headless shell" build is tried first (it starts in background
// sessions where the full browser cannot); the full test browser in headless mode is the fallback.
const BROWSER_FLAGS = () => {
  const flags = ['--mute-audio', '--hide-scrollbars', '--force-device-scale-factor=1', '--ignore-gpu-blocklist',
    '--enable-webgl', '--enable-gpu', '--enable-unsafe-swiftshader', '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding', '--autoplay-policy=no-user-gesture-required', '--font-render-hinting=none'];
  if (process.platform === 'darwin') flags.push('--use-angle=metal');
  if (process.platform === 'linux') flags.push('--no-sandbox');
  return flags;
};
async function tryLaunch(puppeteer) {
  let lastErr;
  for (const mode of process.env.ABHYUDAY_CHROME ? [true] : ['shell', true]) {
    const launch = { headless: mode, args: BROWSER_FLAGS() };
    if (process.env.ABHYUDAY_CHROME) launch.executablePath = process.env.ABHYUDAY_CHROME;
    try { return { browser: await puppeteer.launch(launch) }; } catch (e) { lastErr = e; }
  }
  return { error: lastErr };
}

// Make sure the npm packages a project needs can be found; install the missing ones ONCE into the shared folder
// (~/.abhyuday-3d), so projects stay small. Then make sure the headless test browser is there.
export async function ensureDeps(dir, pkgs = ['puppeteer']) {
  const have = (p) => !!findPackageDir(p, dir) || (p === 'puppeteer' && !!findPackageDir('puppeteer-core', dir));
  const need = pkgs.filter((p) => !have(p));
  if (need.length) {
    ensureDir(SHARED_DIR);
    const pj = path.join(SHARED_DIR, 'package.json');
    if (!fs.existsSync(pj)) fs.writeFileSync(pj, JSON.stringify({ name: 'abhyuday-3d-shared', private: true }, null, 2) + '\n');
    console.log(`installing ${need.join(' + ')} once into ${SHARED_DIR} (puppeteer brings its own small test browser) ...`);
    if (!npmInstall(SHARED_DIR, need)) fail(`npm install failed. Check that Node and npm work, then run:  npm install ${need.join(' ')}   inside ${SHARED_DIR}`);
  }
  if (!pkgs.includes('puppeteer') || process.env.ABHYUDAY_CHROME) return;
  const { puppeteer } = await loadPuppeteer(dir);
  let t = await tryLaunch(puppeteer);
  if (t.browser) { await t.browser.close(); return; }
  // newer npm versions may skip the package's own download step: fetch the browser explicitly
  const where = findPackageDir('puppeteer', dir) ? path.dirname(path.dirname(findPackageDir('puppeteer', dir))) : SHARED_DIR;
  console.log('fetching the headless test browser (one time) ...');
  spawnSync(WIN ? 'npx.cmd' : 'npx', ['--yes', 'puppeteer', 'browsers', 'install', 'chrome-headless-shell'], { cwd: where, stdio: 'inherit', shell: WIN });
  t = await tryLaunch(puppeteer);
  if (t.browser) { await t.browser.close(); return; }
  fail('the headless browser does not start: ' + String(t.error && t.error.message).split('\n')[0] +
    '\nSet ABHYUDAY_CHROME to a Chrome for Testing or chrome-headless-shell binary and try again.');
}

export async function launchBrowser(dir) {
  if (!findPackageDir('puppeteer', dir) && !findPackageDir('puppeteer-core', dir)) await ensureDeps(dir, ['puppeteer']);
  const { puppeteer } = await loadPuppeteer(dir);
  await renderLock();
  const t = await tryLaunch(puppeteer);
  if (!t.browser) {
    fail('could not start the headless browser: ' + String(t.error && t.error.message).split('\n')[0] +
      '\nIf the browser is missing run:  npx puppeteer browsers install chrome-headless-shell   (in the folder where puppeteer is installed)' +
      '\nor set ABHYUDAY_CHROME to a Chrome for Testing / chrome-headless-shell binary.');
  }
  return t.browser;
}

// ---------- the page ----------
// Opens index.html headless and waits for window.FILM and window.renderAt.
export async function openFilm(dir, { size, fps, quiet } = {}) {
  const browser = await launchBrowser(dir);
  const { server, port } = await startServer(dir);
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.message || e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); else if (!quiet && m.type() === 'warning') { /* ignore */ } });
  page.on('requestfailed', (r) => errors.push('request failed: ' + r.url().replace(/^http:\/\/127\.0\.0\.1:\d+/, '')));
  await page.setViewport({ width: size?.width || 1080, height: size?.height || 1920, deviceScaleFactor: 1 });
  const q = new URLSearchParams();
  if (size) { q.set('w', size.width); q.set('h', size.height); }
  if (fps) q.set('fps', fps);
  const url = `http://127.0.0.1:${port}/index.html${[...q].length ? '?' + q : ''}`;
  const close = async () => { try { await browser.close(); } catch {} server.close(); };
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction('window.FILM && typeof window.renderAt === "function"', { timeout: 60000 });
  } catch (e) {
    await close();
    fail('the page did not define window.FILM and window.renderAt(t).\n' + errors.slice(0, 8).join('\n'));
  }
  const film = await page.evaluate(async () => {
    if (window.FILM.ready && typeof window.FILM.ready.then === 'function') await window.FILM.ready;
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const F = window.FILM;
    return { width: Math.round(F.width), height: Math.round(F.height), fps: +F.fps, duration: +F.duration };
  });
  for (const k of ['width', 'height', 'fps', 'duration']) {
    if (!(film[k] > 0)) { await close(); fail(`window.FILM.${k} must be a positive number`); }
  }
  await page.setViewport({ width: film.width, height: film.height, deviceScaleFactor: 1 });
  const frameAt = async (t) => {
    await page.evaluate(async (time) => {
      await window.renderAt(time);
      // one animation frame so the compositor shows what was just drawn
      await new Promise((r) => requestAnimationFrame(() => r()));
    }, t);
    return page.screenshot({ type: 'png', optimizeForSpeed: true,
      clip: { x: 0, y: 0, width: film.width, height: film.height } });
  };
  return { page, film, frameAt, close, errors };
}

export function ensureDir(d) { fs.mkdirSync(d, { recursive: true }); return d; }
export function fmtTime(s) { return (Math.round(s * 100) / 100).toFixed(2); }
~~~~

## tools/new.mjs

~~~~js
#!/usr/bin/env node
// Make a new video project folder.
//   node new.mjs my-video --size 1080x1920 --fps 30 --dur 40
// Creates index.html + shots.js (a working starter scene). The first run installs three and puppeteer once
// into a shared folder (~/.abhyuday-3d), so every later project starts instantly and stays small.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs, parseSize, fail, ensureDeps, findFfmpeg, ensureDir, TOOLS_DIR } from './lib.mjs';

const args = parseArgs();
if (!args._[0] || args.help) {
  console.log('usage: node new.mjs <folder> [--size 1080x1920] [--fps 30] [--dur 10] [--no-install]');
  process.exit(args.help ? 0 : 1);
}
const dir = path.resolve(args._[0]);
const size = parseSize(args.size) || { width: 1080, height: 1920 };
const fps = +(args.fps || 30);
const dur = +(args.dur || 10);
if (![24, 25, 30, 50, 60].includes(fps)) fail('--fps should be 24, 25, 30, 50 or 60');
if (!(dur > 0)) fail('--dur must be a positive number of seconds');

ensureDir(dir);
for (const sub of ['assets', 'audio', 'out']) ensureDir(path.join(dir, sub));

const starter = path.join(TOOLS_DIR, 'starter');
const put = (name, text) => {
  const file = path.join(dir, name);
  if (fs.existsSync(file)) { console.log(`kept   ${name} (already there)`); return; }
  fs.writeFileSync(file, text);
  console.log(`wrote  ${name}`);
};
put('index.html', fs.readFileSync(path.join(starter, 'index.html'), 'utf8'));
put('shots.js', fs.readFileSync(path.join(starter, 'shots.js'), 'utf8')
  .replace('__WIDTH__', size.width).replace('__HEIGHT__', size.height)
  .replace('__FPS__', fps).replace('__DURATION__', dur));
put('package.json', JSON.stringify({ name: path.basename(dir).toLowerCase().replace(/[^a-z0-9-]+/g, '-') || 'video',
  private: true, type: 'module' }, null, 2) + '\n');
put('cues.json', '[]\n');
put('captions.json', '[]\n');
put('words.json', '[]\n');

if (!args['no-install']) await ensureDeps(dir, ['three', 'puppeteer']);
findFfmpeg();
console.log(`\nproject ready: ${dir}`);
console.log(`  ${size.width}x${size.height}, ${fps} fps, ${dur} s`);
console.log('next: edit shots.js, then   node preview.mjs <folder> --t 1.0');
~~~~

## tools/preview.mjs

~~~~js
#!/usr/bin/env node
// One frame, or a sheet of frames, before any full render.
//   node preview.mjs my-video --t 2.0          -> out/preview_2.00.png
//   node preview.mjs my-video --sheet 12       -> out/sheet.png (12 frames, evenly spaced, time stamped)
//   node preview.mjs my-video --times 0.5,3,7  -> one png per listed second
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs, parseSize, projectDir, openFilm, ffmpeg, ensureDir, fmtTime, fail } from './lib.mjs';

const args = parseArgs();
if (args.help) { console.log('usage: node preview.mjs <folder> [--t 2.0 | --times 1,2,3 | --sheet 12] [--size WxH] [--cols 4]'); process.exit(0); }
const dir = projectDir(args);
const out = ensureDir(path.join(dir, 'out'));
const film = await openFilm(dir, { size: parseSize(args.size), fps: args.fps && +args.fps });
const { duration, width, height } = film.film;

try {
  if (args.sheet) {
    const n = Math.max(2, Math.min(60, +args.sheet || 12));
    const cols = +args.cols || (width > height ? Math.min(4, n) : Math.min(6, n));
    const rows = Math.ceil(n / cols);
    const tmp = ensureDir(path.join(out, '.sheet'));
    const times = [];
    for (let i = 0; i < n; i++) {
      const t = Math.min(duration - 1 / film.film.fps, (i + 0.5) * duration / n);
      times.push(t);
      await film.page.evaluate((txt) => {
        let d = document.getElementById('__stamp');
        if (!d) {
          d = document.createElement('div'); d.id = '__stamp';
          d.style.cssText = 'position:fixed;left:14px;top:14px;z-index:99999;font:700 ' + Math.round(innerWidth * 0.05) +
            'px monospace;color:#fff;background:rgba(0,0,0,.7);padding:6px 14px;border-radius:8px';
          document.body.appendChild(d);
        }
        d.textContent = txt;
      }, fmtTime(t) + ' s');
      const png = await film.frameAt(t);
      fs.writeFileSync(path.join(tmp, String(i).padStart(3, '0') + '.png'), png);
    }
    const cellW = Math.round(Math.min(480, 1920 / cols) / 2) * 2;
    const cellH = Math.round(cellW * height / width / 2) * 2;
    const dest = path.join(out, 'sheet.png');
    await ffmpeg(['-framerate', '1', '-i', path.join(tmp, '%03d.png'),
      '-vf', `scale=${cellW}:${cellH},tile=${cols}x${rows}:padding=6:margin=6:color=0x101014`,
      '-frames:v', '1', '-update', '1', dest]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(`sheet: ${dest}`);
    console.log(`frames (left to right, top to bottom) at seconds: ${times.map(fmtTime).join(', ')}`);
  } else {
    const list = args.times ? String(args.times).split(',').map(Number) : [args.t !== undefined ? +args.t : duration / 2];
    for (const t of list) {
      if (!(t >= 0) || t > duration) fail(`time ${t} is outside 0..${duration}`);
      const png = await film.frameAt(t);
      const dest = path.join(out, `preview_${fmtTime(t)}.png`);
      fs.writeFileSync(dest, png);
      console.log(`frame at ${fmtTime(t)} s: ${dest}`);
    }
  }
  if (film.errors.length) console.log('page errors:\n  ' + [...new Set(film.errors)].slice(0, 10).join('\n  '));
} finally {
  await film.close();
}
~~~~

## tools/render.mjs

~~~~js
#!/usr/bin/env node
// Render the whole film: headless browser -> PNG frames -> ffmpeg -> mp4 (H.264, yuv420p).
//   node render.mjs my-video                          -> out/final.mp4 (silent)
//   node render.mjs my-video --audio out/mix.m4a      -> out/final.mp4 with sound
//   node render.mjs my-video --from 3 --to 6 --scale 0.5   -> a half-size draft of seconds 3 to 6
// Options: --size WxH  --fps 30|60  --from s  --to s  --scale 0.5  --crf 16  --out file.mp4  --keep-frames
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { parseArgs, parseSize, projectDir, openFilm, findFfmpeg, ensureDir, fmtTime, fail } from './lib.mjs';

const args = parseArgs();
if (args.help) { console.log('usage: node render.mjs <folder> [--audio file] [--size WxH] [--fps 30|60] [--from s] [--to s] [--scale 0.5] [--crf 16] [--out file.mp4] [--keep-frames]'); process.exit(0); }
const dir = projectDir(args);
const out = ensureDir(path.join(dir, 'out'));
const film = await openFilm(dir, { size: parseSize(args.size), fps: args.fps && +args.fps });
const { width, height, fps, duration } = film.film;
const from = Math.max(0, +(args.from || 0));
const to = Math.min(duration, args.to !== undefined ? +args.to : duration);
if (!(to > from)) { await film.close(); fail('--to must be greater than --from'); }
const first = Math.round(from * fps);
const count = Math.round((to - from) * fps);
const scale = args.scale ? +args.scale : 1;
const partial = from > 0 || to < duration || scale !== 1;
const dest = path.resolve(dir, args.out || path.join('out', partial ? 'draft.mp4' : 'final.mp4'));
const audio = args.audio ? path.resolve(dir, args.audio) : null;
if (audio && !fs.existsSync(audio)) { await film.close(); fail(`audio file not found: ${audio}`); }
const framesDir = args['keep-frames'] ? ensureDir(path.join(out, 'frames')) : null;

const ff = ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', 'pipe:0'];
if (audio) ff.push('-ss', String(from), '-i', audio);
const vf = [];
if (scale !== 1) vf.push(`scale=trunc(iw*${scale}/2)*2:trunc(ih*${scale}/2)*2:flags=lanczos`);
else if (width % 2 || height % 2) vf.push('scale=trunc(iw/2)*2:trunc(ih/2)*2');
if (vf.length) ff.push('-vf', vf.join(','));
ff.push('-c:v', 'libx264', '-preset', 'medium', '-crf', String(args.crf || 16), '-pix_fmt', 'yuv420p',
  '-r', String(fps), '-movflags', '+faststart');
if (audio) ff.push('-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', String(count / fps));
ff.push(dest);

const enc = spawn(findFfmpeg(), ff, { stdio: ['pipe', 'inherit', 'pipe'] });
let encErr = '';
enc.stderr.on('data', (d) => { encErr += d; });
const encDone = new Promise((res) => enc.on('close', res));
enc.stdin.on('error', () => {});

console.log(`rendering ${count} frames (${fmtTime(from)} to ${fmtTime(to)} s) at ${width}x${height}, ${fps} fps`);
const started = Date.now();
let lastLog = 0;
try {
  for (let i = 0; i < count; i++) {
    const t = (first + i) / fps;
    const png = await film.frameAt(t);
    if (framesDir) fs.writeFileSync(path.join(framesDir, String(first + i).padStart(6, '0') + '.png'), png);
    if (!enc.stdin.write(png)) await new Promise((r) => enc.stdin.once('drain', r));
    const now = Date.now();
    if (now - lastLog > 5000 || i === count - 1) {
      lastLog = now;
      const per = (now - started) / (i + 1);
      console.log(`  frame ${i + 1}/${count}  ${(per / 1000).toFixed(2)} s per frame  about ${Math.round(per * (count - i - 1) / 1000)} s left`);
    }
    if (enc.exitCode !== null) break;
  }
} finally {
  enc.stdin.end();
  await film.close();
}
const code = await encDone;
if (code !== 0) fail('ffmpeg failed:\n' + encErr.split('\n').slice(-10).join('\n'));
if (film.errors.length) console.log('page errors:\n  ' + [...new Set(film.errors)].slice(0, 10).join('\n  '));
const mb = (fs.statSync(dest).size / 1048576).toFixed(1);
console.log(`done: ${dest}  (${mb} MB, ${fmtTime(count / fps)} s, ${Math.round((Date.now() - started) / 1000)} s to render)`);
~~~~

## tools/captions.mjs

~~~~js
#!/usr/bin/env node
// Word-timed captions from a voiceover, with a local transcriber (nothing is uploaded).
//   node captions.mjs my-video --audio audio/voice.wav --script script.txt --max-words 3
// Writes words.json, captions.json and captions.srt into the project folder.
// Transcribers it knows (first one found is used): whisper-cli / whisper-cpp (whisper.cpp), whisper-ctranslate2,
// mlx_whisper, whisper (openai-whisper). Pick one with --engine, name the model with --model.
// No transcriber installed: add --estimate (needs --script). Timing is then spread over the spoken parts of the
// audio by word length. Good enough for a draft; say so in the report and re-time before publishing.
// Already have word timings: --words my-words.json (same shape as words.json) skips transcription.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { parseArgs, projectDir, ffmpeg, run, findFfmpeg, mediaDuration, fail } from './lib.mjs';

const args = parseArgs();
if (args.help) { console.log('usage: node captions.mjs <folder> --audio audio/voice.wav [--script script.txt] [--max-words 3] [--max-chars 18] [--engine name] [--model name] [--lang en] [--estimate] [--words file.json]'); process.exit(0); }
const dir = projectDir(args);
const maxWords = Math.max(1, +(args['max-words'] || 3));
const maxChars = +(args['max-chars'] || 18);
const lang = args.lang || 'en';
const scriptText = args.script ? fs.readFileSync(path.resolve(dir, args.script), 'utf8') : null;
const audio = args.audio ? path.resolve(dir, args.audio) : null;
if (!args.words && (!audio || !fs.existsSync(audio))) fail('give the voiceover: --audio audio/voice.wav');

const norm = (w) => w.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '');
const has = (cmd) => spawnSync(cmd, ['--help'], { stdio: 'ignore' }).error === undefined;
const round = (x) => Math.round(x * 1000) / 1000;

// ---------- 1. get word timings ----------
async function toWav16k(src, dest) {
  await ffmpeg(['-i', src, '-ac', '1', '-ar', '16000', '-c:a', 'pcm_s16le', dest]);
}

function findCppModel() {
  if (args.model && fs.existsSync(args.model)) return path.resolve(args.model);
  if (process.env.WHISPER_MODEL && fs.existsSync(process.env.WHISPER_MODEL)) return process.env.WHISPER_MODEL;
  const names = [args.model, 'ggml-small.en.bin', 'ggml-small.bin', 'ggml-base.en.bin', 'ggml-base.bin',
    'ggml-medium.en.bin', 'ggml-medium.bin', 'ggml-large-v3-turbo.bin', 'ggml-large-v3.bin', 'ggml-tiny.en.bin', 'ggml-tiny.bin'].filter(Boolean);
  const dirs = [dir, path.join(dir, 'models'), path.join(os.homedir(), '.abhyuday-3d', 'models'),
    path.join(os.homedir(), '.cache', 'whisper.cpp'), path.join(os.homedir(), 'whisper.cpp', 'models'),
    '/opt/homebrew/share/whisper-cpp', '/usr/local/share/whisper-cpp'];
  for (const d of dirs) for (const n of names) { const f = path.join(d, n); if (fs.existsSync(f)) return f; }
  return null;
}

async function transcribe() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'abhyuday-cap-'));
  const wav = path.join(tmp, 'voice.wav');
  await toWav16k(audio, wav);
  const order = args.engine ? [args.engine] : ['whisper-cli', 'whisper-cpp', 'whisper-ctranslate2', 'mlx_whisper', 'whisper'];
  for (const eng of order) {
    if (!has(eng)) continue;
    console.log(`transcribing locally with ${eng} ...`);
    let words = [];
    if (eng === 'whisper-cli' || eng === 'whisper-cpp') {
      const model = findCppModel();
      if (!model) { console.log('  whisper.cpp found but no model file. Pass --model /path/to/ggml-small.en.bin or set WHISPER_MODEL.'); continue; }
      await run(eng, ['-m', model, '-f', wav, '-l', lang, '-ml', '1', '-sow', '-oj', '-of', path.join(tmp, 'out')]);
      const j = JSON.parse(fs.readFileSync(path.join(tmp, 'out.json'), 'utf8'));
      for (const seg of j.transcription || []) {
        const w = String(seg.text || '').trim();
        if (!w || /^\[.*\]$/.test(w)) continue;
        const s = seg.offsets.from / 1000, e = seg.offsets.to / 1000;
        // whisper.cpp splits some words into pieces: glue a piece without a leading space onto the previous word
        if (words.length && !/^\s/.test(seg.text) && !/^[\p{L}\p{N}]/u.test(w) ) { words[words.length - 1].w += w; words[words.length - 1].e = e; }
        else words.push({ w, s, e });
      }
    } else {
      const common = eng === 'mlx_whisper'
        ? [wav, '--word-timestamps', 'True', '--output-format', 'json', '--output-dir', tmp, '--language', lang]
        : [wav, '--word_timestamps', 'True', '--output_format', 'json', '--output_dir', tmp, '--language', lang];
      if (args.model) common.push('--model', args.model);
      else if (eng !== 'mlx_whisper') common.push('--model', 'small');
      await run(eng, common);
      const j = JSON.parse(fs.readFileSync(path.join(tmp, 'voice.json'), 'utf8'));
      for (const seg of j.segments || []) for (const w of seg.words || []) {
        const text = String(w.word || '').trim();
        if (text) words.push({ w: text, s: +w.start, e: +w.end });
      }
    }
    fs.rmSync(tmp, { recursive: true, force: true });
    if (words.length) return { words, engine: eng };
    console.log(`  ${eng} returned no words, trying the next one`);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  return null;
}

// spoken stretches of the audio, from ffmpeg silencedetect
async function voicedSpans() {
  const total = await mediaDuration(audio);
  const r = await run(findFfmpeg(), ['-hide_banner', '-i', audio, '-af', 'silencedetect=noise=-35dB:d=0.22', '-f', 'null', '-'], { allowFail: true });
  const sil = [];
  const re = /silence_start:\s*(-?[\d.]+)[\s\S]*?silence_end:\s*([\d.]+)/g;
  let m; while ((m = re.exec(r.err))) sil.push([Math.max(0, +m[1]), +m[2]]);
  const tail = /silence_start:\s*(-?[\d.]+)(?![\s\S]*silence_end)/.exec(r.err);
  if (tail) sil.push([Math.max(0, +tail[1]), total]);
  const spans = []; let cur = 0;
  for (const [a, b] of sil) { if (a - cur > 0.08) spans.push([cur, a]); cur = b; }
  if (total - cur > 0.08) spans.push([cur, total]);
  return spans.length ? spans : [[0, total]];
}

async function estimate(tokens) {
  const spans = await voicedSpans();
  const weight = (w) => Math.max(2, norm(w).length) + (/[.,!?;:]$/.test(w) ? 2 : 0);
  const totalW = tokens.reduce((a, w) => a + weight(w), 0);
  const speech = spans.reduce((a, [s, e]) => a + (e - s), 0);
  const words = []; let si = 0, pos = spans[0][0];
  for (const tok of tokens) {
    let need = weight(tok) / totalW * speech;
    const start = pos;
    while (need > 1e-6) {
      const room = spans[si][1] - pos;
      if (need <= room + 1e-6 || si === spans.length - 1) { pos += need; need = 0; }
      else { need -= room; si++; pos = spans[si][0]; }
    }
    const end = pos;
    words.push({ w: tok, s: start, e: Math.max(end, start + 0.06) });
    if (spans[si][1] - pos < 0.03 && si < spans.length - 1) { si++; pos = spans[si][0]; }
  }
  return words;
}

// put the script's own spelling on the recognised timings (global alignment, then fill the gaps)
function alignToScript(tokens, heard) {
  const a = tokens.map(norm), b = heard.map((h) => norm(h.w));
  const n = a.length, m = b.length;
  const W = m + 1;
  const score = new Int32Array((n + 1) * W), move = new Uint8Array((n + 1) * W);
  for (let i = 1; i <= n; i++) { score[i * W] = -i; move[i * W] = 1; }
  for (let j = 1; j <= m; j++) { score[j] = -j; move[j] = 2; }
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    const same = a[i - 1] === b[j - 1] ? 2 : (a[i - 1] && b[j - 1] && (a[i - 1].startsWith(b[j - 1]) || b[j - 1].startsWith(a[i - 1])) ? 1 : -1);
    const d = score[(i - 1) * W + j - 1] + same, u = score[(i - 1) * W + j] - 1, l = score[i * W + j - 1] - 1;
    if (d >= u && d >= l) { score[i * W + j] = d; move[i * W + j] = 0; }
    else if (u >= l) { score[i * W + j] = u; move[i * W + j] = 1; }
    else { score[i * W + j] = l; move[i * W + j] = 2; }
  }
  const hit = new Array(n).fill(null);
  let i = n, j = m;
  while (i > 0 || j > 0) {
    const mv = move[i * W + j];
    if (i > 0 && j > 0 && mv === 0) { hit[i - 1] = heard[j - 1]; i--; j--; }
    else if (i > 0 && (j === 0 || mv === 1)) i--;
    else j--;
  }
  const out = tokens.map((w, k) => (hit[k] ? { w, s: hit[k].s, e: hit[k].e } : { w, s: null, e: null }));
  const lastEnd = heard.length ? heard[heard.length - 1].e : 0;
  for (let k = 0; k < out.length; k++) {
    if (out[k].s !== null) continue;
    let q = k; while (q < out.length && out[q].s === null) q++;
    const left = k > 0 ? out[k - 1].e : 0;
    const right = q < out.length ? out[q].s : Math.max(lastEnd, left + 0.25 * (q - k));
    const step = (right - left) / (q - k);
    for (let r = k; r < q; r++) { out[r].s = left + step * (r - k); out[r].e = left + step * (r - k + 1); }
    k = q - 1;
  }
  const matched = hit.filter(Boolean).length;
  return { words: out, matched };
}

let words, how;
if (args.words) {
  words = JSON.parse(fs.readFileSync(path.resolve(dir, args.words), 'utf8'));
  how = 'given word timings';
} else {
  const tokens = scriptText ? scriptText.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean) : null;
  const heard = args.estimate ? null : await transcribe();
  if (heard) {
    how = `transcribed with ${heard.engine}`;
    if (tokens) {
      const al = alignToScript(tokens, heard.words);
      words = al.words;
      const pct = Math.round(100 * al.matched / tokens.length);
      how += `, aligned to the script (${pct}% of script words matched)`;
      if (pct < 80) console.log(`WARNING: only ${pct}% of the script matched the audio. Is this the right script?`);
    } else words = heard.words;
  } else {
    if (!tokens) fail('no local transcriber found (looked for whisper-cli, whisper-cpp, whisper-ctranslate2, mlx_whisper, whisper).\nInstall one, or pass --script script.txt --estimate for draft timing.');
    if (!args.estimate) console.log('no local transcriber found: using estimated timing from the script (draft quality).');
    words = await estimate(tokens);
    how = 'ESTIMATED from the script and the pauses in the audio (draft quality, not transcribed)';
  }
}
// tidy: sort, no overlaps, no zero-length words
words = words.filter((w) => w && w.w).map((w) => ({ w: String(w.w), s: +w.s, e: +w.e })).sort((x, y) => x.s - y.s);
for (let k = 0; k < words.length; k++) {
  if (words[k].e <= words[k].s) words[k].e = words[k].s + 0.08;
  if (k && words[k].s < words[k - 1].e) words[k - 1].e = Math.max(words[k - 1].s + 0.04, words[k].s);
  words[k].s = round(words[k].s); words[k].e = round(words[k].e);
}

// ---------- 2. group words into captions ----------
// A caption closes at: the word limit, the character limit, sentence punctuation, or a pause longer than 0.45 s.
const caps = []; let cur = [];
const flush = () => { if (cur.length) { caps.push(cur); cur = []; } };
for (let k = 0; k < words.length; k++) {
  const w = words[k];
  const len = cur.reduce((a, x) => a + x.w.length + 1, 0) + w.w.length;
  if (cur.length && (cur.length >= maxWords || len > maxChars || w.s - cur[cur.length - 1].e > 0.45)) flush();
  cur.push(w);
  if (/[.!?;:]["')\]]?$/.test(w.w) || (/,$/.test(w.w) && cur.length >= 2)) flush();
}
flush();
const captions = caps.map((c, k) => {
  const next = caps[k + 1];
  const start = c[0].s;
  let end = c[c.length - 1].e + 0.18;                 // linger a little after the last word
  if (next) end = Math.min(end, next[0].s);            // never overlap the next caption
  if (end - start < 0.3) end = next ? Math.min(start + 0.3, Math.max(next[0].s, end)) : start + 0.3;
  return { text: c.map((x) => x.w).join(' '), start: round(start), end: round(end), words: c };
});

const srtTime = (t) => { const ms = Math.round(t * 1000); const p = (n, l = 2) => String(n).padStart(l, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
fs.writeFileSync(path.join(dir, 'words.json'), JSON.stringify(words) + '\n');
fs.writeFileSync(path.join(dir, 'captions.json'), JSON.stringify(captions, null, 1) + '\n');
fs.writeFileSync(path.join(dir, 'captions.srt'), captions.map((c, k) => `${k + 1}\n${srtTime(c.start)} --> ${srtTime(c.end)}\n${c.text}\n`).join('\n'));
const last = words.length ? words[words.length - 1].e : 0;
console.log(`${words.length} words, ${captions.length} captions, speech ends at ${last.toFixed(2)} s`);
console.log(`timing: ${how}`);
console.log('wrote words.json, captions.json, captions.srt');
~~~~

## tools/mix.mjs

~~~~js
#!/usr/bin/env node
// Simple, repeatable audio mix: voice (untouched) + music bed (ducked under the voice) + sound effects on cues.
//   node mix.mjs my-video --voice audio/voice.wav --music audio/music.mp3 --cues cues.json --dur 40
//   node mix.mjs my-video --voice audio/voice.wav --cues cues.json --mux out/final.mp4     (also puts the mix on a video)
// Output: out/mix.m4a (48 kHz stereo AAC), levelled to --lufs (default -14 for shorts; use -16 for long 16:9 films).
// cues.json: [{ "t": 1.20, "sfx": "pop", "gain": -8 }, { "t": 3.0, "sfx": "assets/sfx/door.wav" }]
//   built-in sounds (synthesized here, no downloads): pop click tick blip ding thud whoosh riser
//   t is the moment of the picture event: a whoosh PEAKS at t, a riser ENDS at t, every other sound STARTS at t.
// Options: --music-gain -14 (dB)  --duck 4 (ratio, 1 = no ducking)  --lufs -14  --tp -1.5  --dur seconds  --mux video.mp4
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs, projectDir, ffmpeg, findFfmpeg, run, mediaDuration, ensureDir, fail } from './lib.mjs';

const args = parseArgs();
if (args.help) { console.log('usage: node mix.mjs <folder> [--voice file] [--music file] [--cues cues.json] [--dur s] [--music-gain -14] [--duck 4] [--lufs -14] [--tp -1.5] [--mux video.mp4] [--out out/mix.m4a]'); process.exit(0); }
const dir = projectDir(args);
const out = ensureDir(path.join(dir, 'out'));
const inProject = (p) => (p ? path.resolve(dir, p) : null);
const voice = inProject(args.voice);
const music = inProject(args.music);
for (const f of [voice, music]) if (f && !fs.existsSync(f)) fail(`file not found: ${f}`);
const cuesFile = args.cues ? inProject(args.cues) : path.join(dir, 'cues.json');
let cues = [];
if (fs.existsSync(cuesFile)) {
  try { cues = JSON.parse(fs.readFileSync(cuesFile, 'utf8')); } catch (e) { fail(`cues file is not valid JSON: ${e.message}`); }
}
if (!Array.isArray(cues)) fail('cues.json must be a list: [{ "t": 1.2, "sfx": "pop" }]');
if (!voice && !music && !cues.length) fail('nothing to mix: give --voice, --music or a cues.json with cues');

// ---------- built-in sound effects (48 kHz, made with ffmpeg's own signal sources) ----------
// lead = seconds from the start of the sound to the moment that should sit on the cue time
const SYNTH = {
  pop:   { lead: 0, src: "aevalsrc='0.9*sin(2*PI*(900*t-3200*t*t))*exp(-38*t)':d=0.09:s=48000" },
  click: { lead: 0, src: "aevalsrc='0.5*sin(2*PI*1050*t)*exp(-140*t)+0.18*sin(2*PI*1585*t)*exp(-140*t)+0.35*sin(2*PI*70*t)*exp(-55*t)':d=0.08:s=48000" },
  tick:  { lead: 0, src: "aevalsrc='0.7*sin(2*PI*9000*t)*exp(-600*t)+0.25*sin(2*PI*4500*t)*exp(-300*t)':d=0.07:s=48000" },
  blip:  { lead: 0, src: "aevalsrc='0.6*sin(2*PI*1318.5*t)*exp(-30*t)*lt(t,0.075)+0.6*sin(2*PI*1975.5*(t-0.075))*exp(-22*(t-0.075))*gte(t,0.075)':d=0.3:s=48000" },
  ding:  { lead: 0, src: "aevalsrc='(0.6*sin(2*PI*880*t)+0.24*sin(2*PI*1320*t)+0.09*sin(2*PI*1768.8*t))*exp(-5.5*t)*min(1,t/0.003)':d=0.9:s=48000" },
  thud:  { lead: 0, src: "aevalsrc='0.95*sin(2*PI*(70*t-45*t*t))*exp(-9*t)*min(1,t/0.004)':d=0.5:s=48000" },
  whoosh: { lead: 0.275, src: "anoisesrc=d=0.55:c=pink:r=48000:a=1:seed=7",
    af: "bandpass=f=1100:width_type=h:w=1800,volume='7*pow(sin(PI*t/0.55),2.5)':eval=frame,alimiter=limit=0.7:level=false" },
  riser: { lead: 1.4, src: "aevalsrc='(0.5*(random(0)*2-1)+0.25*sin(2*PI*(180*t+330*t*t)))*pow(t/1.4,2.6)':d=1.4:s=48000",
    af: 'highpass=f=150,afade=t=out:st=1.37:d=0.03' },
};
const sfxDir = ensureDir(path.join(out, '.sfx'));
const made = new Map();
async function builtin(name) {
  if (made.has(name)) return made.get(name);
  const file = path.join(sfxDir, name + '.wav');
  const a = ['-f', 'lavfi', '-i', SYNTH[name].src];
  if (SYNTH[name].af) a.push('-af', SYNTH[name].af);
  a.push('-ac', '1', '-ar', '48000', '-c:a', 'pcm_s16le', file);
  await ffmpeg(a);
  made.set(name, file);
  return file;
}

const placed = [];
for (const c of cues) {
  if (!c || typeof c.t !== 'number' || !c.sfx) fail(`bad cue ${JSON.stringify(c)}: each cue needs a number "t" and a name or path "sfx"`);
  let file, lead = 0;
  if (SYNTH[c.sfx]) { file = await builtin(c.sfx); lead = SYNTH[c.sfx].lead; }
  else { file = inProject(c.sfx); if (!fs.existsSync(file)) fail(`cue sound not found: ${c.sfx} (built-in names: ${Object.keys(SYNTH).join(', ')})`); }
  placed.push({ file, at: Math.max(0, c.t - lead), gain: typeof c.gain === 'number' ? c.gain : -10 });
}

// ---------- length ----------
let dur = args.dur ? +args.dur : 0;
if (!dur) {
  if (voice) dur = await mediaDuration(voice) + 0.6;
  for (const p of placed) dur = Math.max(dur, p.at + 1.5);
  if (!dur && music) dur = await mediaDuration(music);
}
if (!(dur > 0)) fail('could not work out the length: pass --dur <seconds>');
const D = dur.toFixed(3);

// ---------- the mix graph ----------
const inputs = [];
const parts = [];
const mixIn = [];
let idx = 0;
if (voice) {
  inputs.push('-i', voice);
  parts.push(`[${idx}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,apad=whole_dur=${D},atrim=0:${D}${music ? ',asplit=2[v][vsc]' : '[v]'}`);
  mixIn.push('[v]'); idx++;
}
if (music) {
  const g = args['music-gain'] !== undefined ? +args['music-gain'] : -14;
  const ratio = args.duck !== undefined ? Math.max(1, +args.duck) : 4;
  const fo = Math.min(2.5, dur / 4);
  inputs.push('-stream_loop', '-1', '-i', music);
  parts.push(`[${idx}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,atrim=0:${D},loudnorm=I=-16:TP=-2:LRA=11,aresample=48000,volume=${g}dB,` +
    `afade=t=in:d=1.2,afade=t=out:st=${(dur - fo).toFixed(3)}:d=${fo.toFixed(3)},apad=whole_dur=${D},atrim=0:${D}[m0]`);
  if (voice && ratio > 1) parts.push(`[m0][vsc]sidechaincompress=threshold=0.03:ratio=${ratio}:attack=80:release=900[m]`);
  else if (voice) parts.push('[vsc]anullsink', '[m0]anull[m]');
  else parts.push('[m0]anull[m]');
  mixIn.push('[m]'); idx++;
}
placed.forEach((p, k) => {
  inputs.push('-i', p.file);
  const ms = Math.round(p.at * 1000);
  parts.push(`[${idx}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=${p.gain}dB,adelay=${ms}:all=1[s${k}]`);
  mixIn.push(`[s${k}]`); idx++;
});
const I = args.lufs !== undefined ? +args.lufs : -14;
const TP = args.tp !== undefined ? +args.tp : -1.5;
const pre = mixIn.length > 1
  ? `${mixIn.join('')}amix=inputs=${mixIn.length}:normalize=0:duration=longest,atrim=0:${D}[pre]`
  : `${mixIn[0]}atrim=0:${D}[pre]`;
const graph = (tail) => [...parts, pre, `[pre]${tail}[out]`].join(';');

// pass 1 measures the loudness, pass 2 applies one fixed gain (no pumping); if measuring fails, one adaptive pass
let norm = `loudnorm=I=${I}:TP=${TP}:LRA=11`;
let measured = null;
try {
  const r = await run(findFfmpeg(), ['-hide_banner', '-y', ...inputs, '-filter_complex', graph(norm + ':print_format=json'),
    '-map', '[out]', '-f', 'null', '-'], { allowFail: true });
  const j = /\{[^{}]*"input_i"[^{}]*\}/.exec(r.err);
  if (j) measured = JSON.parse(j[0]);
} catch { /* fall through */ }
if (measured && isFinite(+measured.input_i)) {
  norm += `:measured_I=${measured.input_i}:measured_TP=${measured.input_tp}:measured_LRA=${measured.input_lra}` +
    `:measured_thresh=${measured.input_thresh}:offset=${measured.target_offset}:linear=true`;
}
const dest = path.resolve(dir, args.out || path.join('out', 'mix.m4a'));
const r2 = await ffmpeg([...inputs, '-filter_complex', graph(norm + ':print_format=summary,aresample=48000'),
  '-map', '[out]', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-t', D, dest]);
const outI = /Output Integrated:\s*(-?[\d.]+)/.exec(r2.err);
const outTP = /Output True Peak:\s*([+-]?[\d.]+)/.exec(r2.err);
console.log(`mix: ${dest}`);
console.log(`  ${D} s, ${voice ? 'voice' : 'no voice'}${music ? ' + music bed' : ''}${placed.length ? ` + ${placed.length} effects` : ''}`);
if (outI) console.log(`  loudness ${outI[1]} LUFS integrated (target ${I}), true peak ${outTP ? outTP[1] : '?'} dBTP (limit ${TP})`);

if (args.mux) {
  const video = inProject(args.mux);
  if (!fs.existsSync(video)) fail(`video not found: ${video}`);
  const final = path.join(out, 'final.mp4');
  const tmp = path.join(out, '.mux.mp4');
  await ffmpeg(['-i', video, '-i', dest, '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'copy', '-movflags', '+faststart', tmp]);
  fs.renameSync(tmp, final);
  console.log(`video with sound: ${final}`);
}
~~~~

## tools/engine.mjs

~~~~js
#!/usr/bin/env node
// Run the shipped style engines without any app: a local page server + a headless browser + ffmpeg.
//   node engine.mjs setup <path-to-abhyuday-3d-engines>     remember where the engines pack was unzipped
//   node engine.mjs where | list                          show the pack folder / the engines inside it
//   node engine.mjs new <engine> <folder> [--format portrait|landscape]   start a project from the engine's sample
//   node engine.mjs timeline <folder>                     words.json / captions.json -> audio/timeline.json (for cue())
//   node engine.mjs info <folder>                         what the engine sees: size, length, shots, errors
//   node engine.mjs frame <folder> --t 1.5 [--scale 0.5]  one still -> out/frame_1.50.png
//   node engine.mjs sheet <folder> [--n 12]               a time stamped sheet of stills -> out/sheet.png
//   node engine.mjs check <folder> [--layout]             draw every frame once, list the shots that throw (and layout findings)
//   node engine.mjs events <folder>                       sound events -> out/events.json + a draft cues.engine.json
//   node engine.mjs render <folder> [--from s] [--to s] [--fps 30] [--audio out/mix.m4a]   -> out/final.mp4
// A project is a folder with project.json ("engine", "scenes", "end", "settings"), scenes/*.js and audio/timeline.json.
// The engine's own files (engine.js, models.js, lib, fonts, vendor) are served from the pack: nothing is copied.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { spawnSync } from 'node:child_process';
import { parseArgs, fail, ffmpeg, launchBrowser, ensureDir, fmtTime, findFfmpeg, TOOLS_DIR, SHARED_DIR, findPack, isPack, PACK_MARK, ENGINE_ALIAS, ensureDeps } from './lib.mjs';

const args = parseArgs();
const cmd = args._.shift();
const MARK = PACK_MARK;
function needPack() {
  const p = findPack();
  if (!p) fail('the engines pack was not found.\n  1. Download abhyuday-3d-engines.zip and unzip it (anywhere, for example your home folder).\n' +
    '  2. Run:  node engine.mjs setup <the unzipped abhyuday-3d-engines folder>\n  3. Run your command again.\n' +
    'Without the pack the skill still works: it builds the style from its guide with plain three.js or Blender.');
  return p;
}
const ALIAS = ENGINE_ALIAS;
function readProject(dir) {
  const f = path.join(dir, 'project.json');
  if (!fs.existsSync(f)) fail(`no project.json in ${dir}. Start one with: node engine.mjs new <engine> <folder>`);
  let P; try { P = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { fail('project.json is not valid JSON: ' + e.message); }
  const id = ALIAS[P.engine || P.style] || P.engine || P.style;
  if (!id) fail('project.json needs "engine": the name of a shipped engine (see: node engine.mjs list)');
  return { P, id };
}
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.css': 'text/css', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf', '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json', '.mp4': 'video/mp4', '.bin': 'application/octet-stream', '.txt': 'text/plain; charset=utf-8', '.wasm': 'application/wasm' };

// /p/x/            the project folder, then the engine's own runtime files
// /p/x/__suite/    the host page;  POST /p/x/__suite/append/<name> receives the engine's encoded video
// /p/x/__lib/      the project's own library folder, then the low poly asset library
// /p/x/__library/  the shared library of reusable modules
function serve(dir, pack, id, sinkFile) {
  const runtime = path.join(pack, 'engines', id);
  if (!fs.existsSync(path.join(runtime, 'engine.js'))) fail(`engine "${id}" is not in the pack (${path.join(pack, 'engines')}). See: node engine.mjs list`);
  const roots = (url) => {
    if (url.startsWith('/p/x/__suite/')) return [[path.join(pack, 'host'), url.slice(13)]];
    if (url.startsWith('/p/x/__lib/')) return [[path.join(dir, 'library'), url.slice(11)], [path.join(pack, 'engines', 'lowpoly', 'library'), url.slice(11)]];
    if (url.startsWith('/p/x/__library/')) return [[path.join(dir, 'library'), url.slice(15)], [path.join(pack, 'library'), url.slice(15)]];
    if (url.startsWith('/p/x/assets/sprites/')) return [[dir, url.slice(5)], [path.join(runtime, 'sprites'), url.slice(20)]];   // seed sprites that ship with an engine
    if (url.startsWith('/p/x/')) return [[dir, url.slice(5)], [runtime, url.slice(5)]];
    return [];
  };
  const state = { posts: 0, bytes: 0, missing: [] };
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    if (req.method === 'POST') {
      const chunks = []; req.on('data', (c) => chunks.push(c));
      req.on('end', () => {
        const body = Buffer.concat(chunks);
        if (/\/__suite\/append\/[\w-]+$/.test(url) && sinkFile) {
          if ((req.url || '').includes('reset=1')) fs.writeFileSync(sinkFile, body); else fs.appendFileSync(sinkFile, body);
          state.posts++; state.bytes += body.length;
        }
        res.writeHead(204); res.end();
      });
      return;
    }
    for (const [root, rel] of roots(url)) {
      const f = path.normalize(path.join(root, rel));
      if (!f.startsWith(root)) continue;
      if (fs.existsSync(f) && fs.statSync(f).isFile()) {
        res.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
        if (req.method === 'HEAD') return res.end();
        return fs.createReadStream(f).pipe(res);
      }
    }
    state.missing.push(url); res.writeHead(404); res.end();
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port, state })));
}

async function openHost(dir, { sink } = {}) {
  const pack = needPack();
  const { P, id } = readProject(dir);
  const { server, port, state } = await serve(dir, pack, id, sink);
  const browser = await launchBrowser(dir);
  const page = await browser.newPage();
  const logs = [];
  page.on('console', (m) => { const t = m.text(); if (!/^(PROGRESS|CZKEY)/.test(t)) logs.push(t); else if (args.verbose) console.log('  ' + t); });
  page.on('pageerror', (e) => logs.push('PAGE ERROR ' + (e.message || e)));
  const close = async () => { try { await browser.close(); } catch {} server.close(); };
  try {
    await page.goto(`http://127.0.0.1:${port}/p/x/__suite/host.html?mode=render`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction('window.suite && typeof window.suite.info === "function"', { timeout: 120000 });
    let ok = false;                      // engines with big libraries boot slowly: wait until info() answers
    for (let i = 0; i < 360 && !ok; i++) {
      ok = await page.evaluate(() => { try { window.suite.info(); return true; } catch { return false; } });
      if (!ok) { const dead = await page.evaluate(() => window.bootError || null); if (dead) throw new Error(dead); await new Promise((r) => setTimeout(r, 500)); }
    }
    if (!ok) throw new Error('the engine did not finish loading');
    // info() answers before slow engines have built their shots (stills would be black): wait for the host's ready flag
    await page.waitForFunction('window.ready === true || !!window.bootError', { timeout: 240000 }).catch(() => {});
    const dead = await page.evaluate(() => window.bootError || null);
    if (dead) throw new Error(dead);
  } catch (e) {
    await close();
    fail(`the ${id} engine did not start: ${String(e.message).split('\n')[0]}\n` + logs.slice(-12).join('\n') +
      (state.missing.length ? '\nmissing files: ' + [...new Set(state.missing)].slice(0, 12).join(', ') : ''));
  }
  const info = await page.evaluate(() => { try { return window.suite.info(); } catch (e) { return { error: String(e) }; } });
  return { page, info, P, id, close, logs, state };
}
const pngOf = (dataUrl) => Buffer.from(String(dataUrl).split(',')[1], 'base64');
const endOf = (h) => +(h.P.end || h.info.end || h.info.END || 0);
function report(h) {
  const bad = h.logs.filter((l) => /error|fail|throw/i.test(l) && !/Failed to load resource/.test(l));
  if (args.verbose && h.state.missing.length) console.log('files asked for but not found: ' + [...new Set(h.state.missing)].join(', '));
  if (bad.length) console.log('engine messages:\n  ' + [...new Set(bad)].slice(0, 12).join('\n  '));
}

// ---------- commands ----------
if (!cmd || args.help) {
  console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 13).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exit(0);
}
if (cmd === 'setup') {
  const p = path.resolve(args._[0] || '');
  const real = isPack(p) ? p : (isPack(path.join(p, 'abhyuday-3d-engines')) ? path.join(p, 'abhyuday-3d-engines') : null);
  if (!real) fail(`${p} is not the engines pack (it should contain the folders host and engines)`);
  ensureDir(SHARED_DIR); fs.writeFileSync(MARK, real + '\n');
  console.log(`engines pack remembered: ${real}`);
} else if (cmd === 'where') {
  const p = findPack();
  console.log(p ? p : 'not found. Unzip abhyuday-3d-engines.zip, then run: node engine.mjs setup <folder>');
  process.exit(p ? 0 : 1);
} else if (cmd === 'list') {
  const pack = needPack();
  for (const e of fs.readdirSync(path.join(pack, 'engines')).sort()) {
    const d = path.join(pack, 'engines', e);
    if (!fs.statSync(d).isDirectory()) continue;
    const own = fs.existsSync(path.join(pack, 'samples', e, 'index.html'));
    const runs = !fs.existsSync(path.join(d, 'engine.js')) ? 'runs in Blender (blender-engine.mjs)' : own ? 'page engine with its own runner page' : 'page engine (host page)';
    console.log(`${e.padEnd(20)} ${runs}${fs.existsSync(path.join(pack, 'samples', e)) ? ', sample project included' : ''}`);
  }
} else if (cmd === 'new') {
  const pack = needPack();
  const id = ALIAS[args._[0]] || args._[0];
  const dir = path.resolve(args._[1] || '');
  if (!id || !args._[1]) fail('usage: node engine.mjs new <engine> <folder>');
  const sample = path.join(pack, 'samples', id);
  if (!fs.existsSync(sample)) fail(`no sample project for "${id}". Engines with samples: ${fs.existsSync(path.join(pack, 'samples')) ? fs.readdirSync(path.join(pack, 'samples')).join(', ') : 'none'}`);
  if (fs.existsSync(path.join(dir, 'project.json'))) fail(`${dir} already has a project.json`);
  fs.cpSync(sample, dir, { recursive: true });
  for (const sub of ['audio', 'assets', 'out', 'scenes']) ensureDir(path.join(dir, sub));
  await ensureDeps(dir, ['puppeteer']);          // one shared install; the engines bring their own three.js
  if (args.format) {
    const f = path.join(dir, 'project.json'); const P = JSON.parse(fs.readFileSync(f, 'utf8'));
    // engines name the 9:16 format differently: some read 'portrait', others only 'vertical'
    let fmt = String(args.format);
    const src = fs.existsSync(path.join(pack, 'engines', id, 'engine.js')) ? fs.readFileSync(path.join(pack, 'engines', id, 'engine.js'), 'utf8') : '';
    if (/^(portrait|vertical|9:16)$/i.test(fmt)) fmt = /'portrait'/.test(src) ? 'portrait' : 'vertical';
    if (/^(landscape|horizontal|16:9)$/i.test(fmt)) fmt = 'landscape';
    P.settings = { ...(P.settings || {}), format: fmt }; fs.writeFileSync(f, JSON.stringify(P, null, 2) + '\n');
  }
  console.log(`project ready: ${dir}  (engine: ${id})`);
  console.log(`the engine skill folders (read the matching SKILL.md first): ${path.join(pack, 'engine-skills')}`);
  console.log(id === 'toon-blender' ? 'next: node blender-engine.mjs frame <folder> --t 1.0' : 'next: node engine.mjs frame <folder> --t 1.0');
} else if (cmd === 'timeline') {
  const dir = path.resolve(args._[0] || '.');
  const capF = path.join(dir, 'captions.json'), wordF = path.join(dir, 'words.json');
  let phrases = [];
  const words = fs.existsSync(wordF) ? JSON.parse(fs.readFileSync(wordF, 'utf8')) : [];
  if (!words.length) fail('words.json is empty: run captions.mjs first');
  // phrases = stretches of speech between real pauses (0.28 s, or 0.18 s after a sentence end)
  let cur = [];
  const flush = () => { if (cur.length) { phrases.push({ text: cur.map((w) => w.w).join(' '), s: cur[0].s, e: cur[cur.length - 1].e, start: cur[0].s, end: cur[cur.length - 1].e, words: cur }); cur = []; } };
  words.forEach((w, i) => {
    cur.push(w);
    const gap = i + 1 < words.length ? words[i + 1].s - w.e : 9;
    if (gap >= 0.28 || (gap >= 0.18 && /[.!?]["')\]]?$/.test(w.w)) || cur.length >= 14) flush();
  });
  flush();
  ensureDir(path.join(dir, 'audio'));
  fs.writeFileSync(path.join(dir, 'audio', 'timeline.json'), JSON.stringify(phrases, null, 1) + '\n');
  fs.writeFileSync(path.join(dir, 'audio', 'script_timed.txt'), phrases.map((p) => `[${p.s.toFixed(2)}-${p.e.toFixed(2)}] ${p.text}`).join('\n') + '\n');
  console.log(`wrote audio/timeline.json (${phrases.length} phrases, ${words.length} words) and audio/script_timed.txt`);
} else if (['frame', 'sheet', 'render'].includes(cmd) && fs.existsSync(path.join(path.resolve(args._[0] || '.'), 'index.html'))) {
  // an engine that brings its own page (window.FILM + window.renderAt, for example roblox): the page tools drive it;
  // the engine's files are served from the pack, nothing is copied
  const dir = path.resolve(args._[0] || '.');
  const tool = cmd === 'render' ? 'render.mjs' : 'preview.mjs';
  const pass = process.argv.slice(3).filter((a) => a !== args._[0]);
  const extra = cmd === 'sheet' ? ['--sheet', String(args.n || 12)] : [];
  const r = spawnSync(process.execPath, [path.join(TOOLS_DIR, tool), dir, ...pass.filter((a, i, l) => !(cmd === 'sheet' && (a === '--n' || l[i - 1] === '--n'))), ...extra], { stdio: 'inherit' });
  process.exit(r.status ?? 1);
} else if (['info', 'frame', 'sheet', 'check', 'render', 'events'].includes(cmd)) {
  const dir = path.resolve(args._[0] || '.');
  const out = ensureDir(path.join(dir, 'out'));
  if (cmd === 'events') {
    // shot starts, hits and cards as the engine sees them: the raw material for cues.json (K5)
    const h = await openHost(dir);
    try {
      const ev = await h.page.evaluate(() => window.suite.events());
      fs.writeFileSync(path.join(out, 'events.json'), JSON.stringify(ev, null, 1) + '\n');
      // the scenes' own sound events become a first draft of cues.json for mix.mjs (review it, then copy it over cues.json)
      const MAP = [[/swish|slide|whip|whoosh|wipe|pan/, 'whoosh'], [/impact|door|paper|thud|land|drop|slam/, 'thud'], [/marker|typ|tick|count/, 'tick'],
        [/sparkle|glint|ding|chime|bell|coin/, 'ding'], [/pin|tape|click|snap/, 'click'], [/riser|rise|swell/, 'riser'], [/blip|beep|ui/, 'blip']];
      const sfx = Array.isArray(ev && ev.sfx) ? ev.sfx : [];
      if (sfx.length) {
        const cues = sfx.filter((e) => typeof e.t === 'number').map((e) => ({ t: +e.t.toFixed(3), sfx: (MAP.find(([re]) => re.test(String(e.type || e.name || ''))) || [0, 'pop'])[1], gain: typeof e.gain === 'number' && e.gain < 0 ? e.gain : -12, was: e.type || e.name || '' }));
        fs.writeFileSync(path.join(dir, 'cues.engine.json'), JSON.stringify(cues, null, 1) + '\n');
        console.log(`wrote cues.engine.json (${cues.length} cues mapped to the built-in sounds)`);
      }
      console.log(`wrote out/events.json (${Object.entries(ev || {}).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.length : typeof v}`).join(', ')})`);
      report(h);
    } finally { await h.close(); }
  } else
  if (cmd === 'info') {
    const h = await openHost(dir);
    console.log(JSON.stringify(h.info, null, 1).slice(0, 6000)); report(h); await h.close();
  } else if (cmd === 'frame' || cmd === 'sheet') {
    const h = await openHost(dir);
    try {
      const end = endOf(h);
      if (cmd === 'frame') {
        const times = args.times ? String(args.times).split(',').map(Number) : [args.t !== undefined ? +args.t : end / 2];
        const shots = await h.page.evaluate((ts, sc) => window.suite.stills(ts, sc), times, +(args.scale || 1));
        shots.forEach((u, i) => {
          if (!u) { console.log(`frame at ${fmtTime(times[i])} s: the shot threw an error (see engine messages)`); return; }
          const f = path.join(out, `frame_${fmtTime(times[i])}.png`); fs.writeFileSync(f, pngOf(u)); console.log(`frame at ${fmtTime(times[i])} s: ${f}`);
        });
      } else {
        const n = Math.max(2, Math.min(60, +(args.n || args.sheet || 12)));
        const times = Array.from({ length: n }, (_, i) => +((i + 0.5) * end / n).toFixed(3));
        const shots = await h.page.evaluate((ts, sc) => window.suite.stills(ts, sc), times, 0.5);
        const tmp = ensureDir(path.join(out, '.sheet'));
        let w = 0, hh = 0;
        shots.forEach((u, i) => { if (u) fs.writeFileSync(path.join(tmp, String(i).padStart(3, '0') + '.png'), pngOf(u)); });
        const dims = await h.page.evaluate(() => { const i = window.suite.info(); return [i.FW || i.width || 0, i.FH || i.height || 0]; }).catch(() => [0, 0]);
        w = dims[0] || 1080; hh = dims[1] || 1920;
        const cols = +args.cols || (w > hh ? Math.min(4, n) : Math.min(6, n)), rows = Math.ceil(n / cols);
        const cw = Math.round(Math.min(480, 1920 / cols) / 2) * 2, ch = Math.round(cw * hh / w / 2) * 2;
        const dest = path.join(out, 'sheet.png');
        await ffmpeg(['-framerate', '1', '-i', path.join(tmp, '%03d.png'), '-vf', `scale=${cw}:${ch},tile=${cols}x${rows}:padding=6:margin=6:color=0x101014`, '-frames:v', '1', '-update', '1', dest]);
        fs.rmSync(tmp, { recursive: true, force: true });
        console.log(`sheet: ${dest}\nframes (left to right, top to bottom) at seconds: ${times.map(fmtTime).join(', ')}`);
      }
      report(h);
    } finally { await h.close(); }
  } else if (cmd === 'check') {
    const h = await openHost(dir);
    try {
      const r = await h.page.evaluate((f) => window.suite.sweep(f), +(args.fps || 10));
      console.log(`${r.frames} frames drawn, ${r.errors.length} problems`);
      for (const e of r.errors) console.log(`  at ${fmtTime(e.t)} s ${e.where}: ${e.message}`);
      if (args.layout) {                                  // the engine's own layout pass (text off frame, overlaps, hidden faces ...)
        const lay = await h.page.evaluate(async () => (typeof window.suite.layout === 'function' ? await window.suite.layout() : null));
        const issues = lay && (lay.issues || lay.findings || (Array.isArray(lay) ? lay : null));
        if (!lay) console.log('layout: this engine has no layout check');
        else { console.log(`layout: ${issues ? issues.length : 0} findings`); for (const i of (issues || []).slice(0, 60)) console.log('  ' + (typeof i === 'string' ? i : JSON.stringify(i))); if (issues && issues.length) process.exitCode = 1; }
      }
      report(h);
      if (r.errors.length) process.exitCode = 1;
    } finally { await h.close(); }
  } else {
    const sink = path.join(out, '.video.h264');
    if (fs.existsSync(sink)) fs.rmSync(sink);
    const h = await openHost(dir, { sink });
    const fps = +(args.fps || 30);
    const end = endOf(h);
    const from = Math.max(0, +(args.from || 0)), to = args.to !== undefined ? Math.min(+args.to, end || +args.to) : end;
    if (!(to > from)) { await h.close(); fail('nothing to render: project.json needs "end" (seconds), or pass --to'); }
    console.log(`rendering ${fmtTime(from)} to ${fmtTime(to)} s at ${fps} fps with the ${h.id} engine ...`);
    const started = Date.now();
    try { await h.page.evaluate((o) => window.suite.exportVideo(o), { name: 'video', fps, from, to }); }
    catch (e) { await h.close(); fail('the export stopped: ' + String(e.message).split('\n')[0] + '\n' + h.logs.slice(-10).join('\n')); }
    report(h);
    await h.close();
    if (!fs.existsSync(sink) || !fs.statSync(sink).size) fail('the engine produced no video data');
    const partial = from > 0 || (end && to < end);
    const dest = path.resolve(dir, args.out || path.join('out', partial ? 'draft.mp4' : 'final.mp4'));
    const audio = args.audio ? path.resolve(dir, args.audio) : null;
    if (audio && !fs.existsSync(audio)) fail(`audio file not found: ${audio}`);
    const a = ['-fflags', '+genpts', '-r', String(fps), '-i', sink];
    if (audio) a.push('-ss', String(from), '-i', audio);
    a.push('-map', '0:v:0');
    if (audio) a.push('-map', '1:a:0', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000');
    a.push('-c:v', 'copy', '-t', (to - from).toFixed(3), '-movflags', '+faststart', dest);   // -t, not -shortest: -shortest can drop the sound
    await ffmpeg(a);
    fs.rmSync(sink, { force: true });
    console.log(`done: ${dest}  (${(fs.statSync(dest).size / 1048576).toFixed(1)} MB, ${fmtTime(to - from)} s, ${Math.round((Date.now() - started) / 1000)} s to render)`);
  }
} else fail(`unknown command "${cmd}". Run: node engine.mjs --help`);
~~~~

## tools/blender-engine.mjs

~~~~js
#!/usr/bin/env node
// Run the toon-blender engine (3D cartoon shorts rendered by Blender) without any app: Blender in background mode,
// the engine's own engine/run.py per shot, ffmpeg for the video. Blender never opens a window.
//   node blender-engine.mjs setup <folder>                              remember where the optional Blender pack was unzipped
//   node blender-engine.mjs where                                       show the Blender, the Python and the engine found
//   node blender-engine.mjs frame <project> --t 1.5 [--scale 0.5] [--samples 16]      one still -> <project>/out/frame_1.50.png
//   node blender-engine.mjs check <project>                             build every shot, print the contact report, no frames
//   node blender-engine.mjs render <project> [--from s] [--to s] [--scale 1] [--samples 48] [--audio file]  -> <project>/out/final.mp4
// Options for every command:
//   --blender <path>   the Blender binary (or env ABHYUDAY_BLENDER; default: the usual install places for this OS)
//   --python <path>    a Python 3 with Pillow, used by the engine to draw the faces (or env CZ_PY; default: python3 / python on PATH)
//   --dry              print the Blender command lines and stop (nothing is rendered)
//   --verbose          print Blender's whole log (it is always kept in <project>/out/.blender/*.log)
// A project is a folder with project.json ("engine": "toon-blender"), audio/timeline.json (the words), and the shot files
// (s01.py, s02.py ...: each has a line "F0, F1 = <first>, <last>" and a build(ctx) function) next to helpers like cast.py.
// Frames are global: 30 fps, frame 1 = 0.0 s. The engines pack is found like engine.mjs finds it.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { parseArgs, fail, ffmpeg, ensureDir, fmtTime, TOOLS_DIR, SHARED_DIR, findPack, renderLock } from './lib.mjs';

const args = parseArgs();
const cmd = args._.shift();
const WIN = process.platform === 'win32';
const FPS = 30;
const ENGINE_ID = 'toon-blender';
// ---------- where the Blender cartoon engine is ----------
// Inside the engines pack (engines/toon-blender), or in the optional Blender pack unzipped on its own:
// ABHYUDAY_BLENDER_PACK, the path saved by "blender-engine.mjs setup <folder>", or a abhyuday-3d-blender-pack folder in the usual places.
const BMARK = path.join(SHARED_DIR, 'blender-pack-path.txt');
const hasEngine = (d) => !!d && fs.existsSync(path.join(d, 'engines', ENGINE_ID, 'engine', 'run.py'));
function findBlenderPack() {
  const home = os.homedir();
  const cands = [process.env.ABHYUDAY_BLENDER_PACK, findPack()];
  try { cands.push(fs.readFileSync(BMARK, 'utf8').trim()); } catch {}
  const spots = [path.join(TOOLS_DIR, '..', '..', '..'), path.join(TOOLS_DIR, '..', '..', '..', '..'), home, path.join(home, 'Downloads'),
    path.join(home, 'Documents'), path.join(home, 'Desktop'), process.cwd(), path.join(process.cwd(), '..')];
  for (const sp of spots) for (const n of ['abhyuday-3d-blender-pack', 'pack']) { cands.push(path.join(sp, n)); cands.push(path.join(sp, n, n)); }
  for (const c of cands) if (hasEngine(c)) return path.resolve(c);
  return null;
}
function needEngine() {
  const pack = findBlenderPack();
  if (!pack) fail('the Blender cartoon engine was not found.\n  1. Download abhyuday-3d-blender-pack.zip and unzip it (anywhere).\n' +
    '  2. Run:  node blender-engine.mjs setup <the unzipped abhyuday-3d-blender-pack folder>\n  3. Run your command again.\n' +
    'Without it, build the Blender cartoon style from its style guide (Route B) through a Blender MCP connection.');
  return path.join(pack, 'engines', ENGINE_ID);
}

// ---------- Blender ----------
const exists = (p) => { try { return fs.statSync(p).isFile(); } catch { return false; } };
function onPath(name) {
  for (const d of (process.env.PATH || '').split(path.delimiter)) {
    if (!d) continue;
    for (const ext of WIN ? ['.exe', ''] : ['']) { const p = path.join(d, name + ext); if (exists(p)) return p; }
  }
  return null;
}
const verKey = (s) => (String(s).match(/\d+/g) || []).map(Number);
const byVersionDesc = (a, b) => { const x = verKey(a), y = verKey(b); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (y[i] || 0) - (x[i] || 0); if (d) return d; } return 0; };
function findBlender() {
  const given = args.blender || process.env.ABHYUDAY_BLENDER || process.env.CZ_BLENDER;
  if (given) return exists(given) ? given : null;
  const c = [];
  if (process.platform === 'darwin') {
    c.push('/Applications/Blender.app/Contents/MacOS/Blender', path.join(os.homedir(), 'Applications', 'Blender.app', 'Contents', 'MacOS', 'Blender'));
  } else if (WIN) {
    for (const root of [process.env.ProgramFiles || 'C:\\Program Files', 'C:\\Program Files']) {
      const base = path.join(root, 'Blender Foundation');
      let dirs = []; try { dirs = fs.readdirSync(base).filter((d) => /^Blender/i.test(d)).sort(byVersionDesc); } catch {}
      for (const d of dirs) c.push(path.join(base, d, 'blender.exe'));
    }
  } else {
    const p = onPath('blender'); if (p) c.push(p);
    c.push('/snap/bin/blender', '/usr/bin/blender', '/usr/local/bin/blender');
    try { for (const d of fs.readdirSync('/opt').filter((d) => /^blender/i.test(d)).sort(byVersionDesc)) c.push(path.join('/opt', d, 'blender')); } catch {}
  }
  return c.find(exists) || null;
}
function needBlender() {
  const given = args.blender || process.env.ABHYUDAY_BLENDER || process.env.CZ_BLENDER;
  const hit = findBlender();
  if (!hit && given) fail(`Blender not found at ${given}`);
  if (!hit) fail('Blender was not found. Install Blender 5.x (blender.org), or pass --blender <path to the Blender binary>' +
    ' (or set ABHYUDAY_BLENDER). macOS: /Applications/Blender.app/Contents/MacOS/Blender, Windows: C:\\Program Files\\Blender Foundation\\Blender 5.x\\blender.exe');
  return hit;
}

// The engine draws the faces with an outside Python + Pillow (Blender's own Python has no Pillow): CZ_PY
function findPython() {
  const given = args.python || process.env.CZ_PY;
  const cands = given ? [given] : ['python3', 'python', '/opt/homebrew/bin/python3', '/usr/local/bin/python3', '/usr/bin/python3'];
  for (const p of cands) {
    const r = spawnSync(p, ['-c', 'import PIL'], { encoding: 'utf8', windowsHide: true });
    if (r.status === 0) return p;
  }
  return null;
}

// ---------- the project ----------
const SHOT_FILE = /^[a-z]+\d+\.py$/;
function readProject(dir) {
  const f = path.join(dir, 'project.json');
  if (!fs.existsSync(f)) fail(`no project.json in ${dir}. Start from the sample: node engine.mjs new ${ENGINE_ID} <folder>`);
  let P; try { P = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { fail('project.json is not valid JSON: ' + e.message); }
  const id = P.engine || P.style;
  if (id && id !== ENGINE_ID && id !== 'blender') console.log(`note: project.json says engine "${id}", running it as ${ENGINE_ID} anyway`);
  if (!fs.existsSync(path.join(dir, 'audio', 'timeline.json'))) console.log('note: no audio/timeline.json: scenes that call cz.words() will fail');
  let A = {}; try { A = JSON.parse(fs.readFileSync(path.join(dir, 'assemble.json'), 'utf8')); } catch {}
  // shot order: assemble.json "shots", else project.json "scenes", else every sNN.py in the folder
  let names = A.shots || P.scenes;
  if (!names) names = fs.readdirSync(dir).filter((n) => SHOT_FILE.test(n)).sort().map((n) => n.slice(0, -3));
  const shots = names.map((n) => String(n).replace(/\.py$/, '')).map((name) => {
    const file = path.join(dir, name + '.py');
    if (!fs.existsSync(file)) fail(`shot file missing: ${file}`);
    const m = /^F0\s*,\s*F1\s*=\s*(\d+)\s*,\s*(\d+)/m.exec(fs.readFileSync(file, 'utf8'));
    if (!m) fail(`${name}.py has no line "F0, F1 = <first>, <last>" (literal frame numbers at the start of a line)`);
    return { name, file, f0: +m[1], f1: +m[2], r0: +m[1], r1: +m[2] };
  });
  if (!shots.length) fail('no shot files (s01.py ...) in ' + dir);
  const dissolves = (A.dissolves || []).map(([a, b, d0, d1]) => ({ a, b, d0: +d0, d1: +d1 }));
  // a dissolve renders the outgoing shot past its F1 and the incoming one before its F0 (the shot must bake those frames)
  for (const d of dissolves) for (const s of shots) {
    if (s.name === d.a) s.r1 = Math.max(s.r1, d.d1);
    if (s.name === d.b) s.r0 = Math.min(s.r0, d.d0);
  }
  const lastF = Math.max(...shots.map((s) => s.f1));
  const end = +P.end > 0 ? +P.end : (lastF - 1) / FPS;
  return { P, A, shots, dissolves, lastF, end };
}
const frameOf = (t) => Math.round(t * FPS) + 1;
const ownerOf = (shots, f) => { let o = null; for (const s of shots) if (s.f0 <= f && f <= s.f1) o = s; return o; };
function spans(fr) {
  const out = []; let s = null, e = null;
  for (const f of [...fr].sort((a, b) => a - b)) {
    if (s === null) { s = e = f; } else if (f === e + 1) e = f; else { out.push(e > s ? `${s}-${e}` : `${s}`); s = e = f; }
  }
  if (s !== null) out.push(e > s ? `${s}-${e}` : `${s}`);
  return out.join(',');
}

// ---------- one Blender run: engine/run.py on one shot ----------
// The lines worth showing from the log (the engine's own markers, see its skill's engine_api.md)
const NOTE = /^(CZ (built|rendered|CHECKED|CLIP|SITCHECK|CLIPCHECK|PROP FAILED|PLACEHOLDER|DRESS FAILED|FACES MISSING|POSTER MISSING|PICTURE FAILED|SIT|CAM)\b|Traceback|Error:|.*Shadow buffer full)/;
function blenderRun(ctx, shot, extra, logName) {
  const { blender, engine, python, dir } = ctx;
  const logDir = ensureDir(path.join(dir, 'out', '.blender'));
  const log = path.join(logDir, logName + '.log');
  // -b: background, no window. --factory-startup: no user add-ons or prefs. --python-exit-code 1: a Python error ends
  // Blender with exit code 1 (without it Blender exits 0 even when the scene throws).
  const argv = ['-b', '--factory-startup', '--python-exit-code', '1', '-P', path.join(engine, 'engine', 'run.py'), '--', shot.file, ...extra];
  const env = { ...process.env };
  if (python) env.CZ_PY = python;
  if (args.dry) {
    const q = (a) => (/[\s"']/.test(a) ? JSON.stringify(a) : a);
    console.log(`  ${python ? `CZ_PY=${q(python)} ` : ''}${[blender, ...argv].map(q).join(' ')}`);
    return Promise.resolve({ code: 0, notes: [], bad: false, log, dry: true });
  }
  return new Promise((resolve) => {
    const out = fs.createWriteStream(log);
    const p = spawn(blender, argv, { cwd: dir, env, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
    const notes = []; let buf = '', bad = false;
    const onData = (d) => {
      out.write(d); buf += d;
      let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i).replace(/\r$/, ''); buf = buf.slice(i + 1);
        const note = NOTE.test(line);
        if (note) notes.push(line);
        if (args.verbose || note) console.log('  ' + line);
        if (/Traceback|CZ FACES MISSING/.test(line)) bad = true;
      }
    };
    p.stdout.on('data', onData); p.stderr.on('data', onData);
    p.on('error', (e) => { out.end(); fail(`could not start Blender (${blender}): ${e.message}`); });
    p.on('close', (code) => { out.end(); resolve({ code, notes, bad, log }); });
  });
}

function common(dir) {
  const engine = needEngine();
  const blender = needBlender();
  const python = findPython();
  if (!python) console.log('WARNING: no Python 3 with Pillow found (pass --python or set CZ_PY). The engine draws the faces with it:' +
    ' without it the log says "CZ FACES MISSING" and the heads have no faces. Install: python3 -m pip install pillow');
  return { engine, blender, python, dir };
}

function projectArg() {
  const dir = path.resolve(args._[0] || '.');
  if (!fs.existsSync(dir)) fail(`no folder ${dir}`);
  return dir;
}

// ---------- commands ----------
if (!cmd || cmd === 'help' || args.help) {
  console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n'));
  process.exit(0);
} else if (cmd === 'setup') {
  const p = path.resolve(args._[0] || '');
  const real = [p, path.join(p, 'abhyuday-3d-blender-pack'), path.join(p, 'pack')].find(hasEngine);
  if (!real) fail(`${p} does not hold the Blender cartoon engine (it should contain engines/${ENGINE_ID}/engine/run.py)`);
  ensureDir(SHARED_DIR); fs.writeFileSync(BMARK, real + '\n');
  console.log(`Blender pack remembered: ${real}`);
} else if (cmd === 'where') {
  const pack = findBlenderPack();
  console.log('engine:       ' + (pack ? path.join(pack, 'engines', ENGINE_ID) : 'not found (unzip abhyuday-3d-blender-pack.zip, then: node blender-engine.mjs setup <folder>)'));
  console.log('blender:      ' + (findBlender() || 'not found (pass --blender or set ABHYUDAY_BLENDER)'));
  console.log('python+PIL:   ' + (findPython() || 'not found (pass --python or set CZ_PY)'));
} else if (cmd === 'frame') {
  const dir = projectArg();
  const { shots, end } = readProject(dir);
  const t = args.t !== undefined ? +args.t : 0;
  if (!(t >= 0)) fail('--t must be a time in seconds');
  if (t > end + 1e-6) console.log(`note: ${t}s is past the project's end (${end}s)`);
  const f = frameOf(t);
  const shot = ownerOf(shots, f) || shots.find((s) => s.r0 <= f && f <= s.r1);
  if (!shot) fail(`no shot covers ${t}s (frame ${f}). Shots: ` + shots.map((s) => `${s.name} ${s.f0}-${s.f1}`).join(', '));
  const ctx = common(dir);
  await renderLock();
  const tmp = path.join(dir, 'out', '.blender', `frame_${f}`);
  fs.rmSync(tmp, { recursive: true, force: true });
  const scale = String(args.scale || 0.5), samples = String(args.samples || 16);
  console.log(`${shot.name}: frame ${f} (${fmtTime(t)}s) at scale ${scale}, ${samples} samples ...`);
  const r = await blenderRun(ctx, shot, ['--frames', String(f), '--scale', scale, '--samples', samples, '--out', tmp], `frame_${f}`);
  if (r.dry) process.exit(0);
  const png = path.join(tmp, String(f).padStart(4, '0') + '.png');
  if (r.code !== 0 || !exists(png)) fail(`Blender did not write the frame (exit ${r.code}). Log: ${r.log}`);
  const dst = path.join(ensureDir(path.join(dir, 'out')), `frame_${fmtTime(t)}.png`);
  fs.copyFileSync(png, dst);
  if (r.bad) console.log(`WARNING: problems in the log (see above). Log: ${r.log}`);
  console.log(dst);
} else if (cmd === 'check') {
  const dir = projectArg();
  const { shots } = readProject(dir);
  const ctx = common(dir);
  await renderLock();
  let problems = 0;
  for (const s of shots) {
    console.log(`${s.name} (frames ${s.f0}-${s.f1}):`);
    const r = await blenderRun(ctx, s, ['--check', '1'], `check_${s.name}`);
    if (r.dry) continue;
    const clean = r.notes.some((l) => /CZ CLIPCHECK clean/.test(l)) || !r.notes.some((l) => /CZ (CLIP|SITCHECK|CLIPCHECK)\b/.test(l));
    if (r.code !== 0 || r.bad || !clean) { problems++; console.log(`  -> needs a look. Log: ${r.log}`); }
  }
  if (args.dry) process.exit(0);
  console.log(problems ? `${problems} shot(s) with problems` : 'all shots built, contact report clean');
  process.exit(problems ? 1 : 0);
} else if (cmd === 'render') {
  const dir = projectArg();
  const { A, shots, dissolves, lastF, end } = readProject(dir);
  const fa = args.from !== undefined ? frameOf(+args.from) : 1;
  const fb = args.to !== undefined ? Math.min(frameOf(+args.to), lastF) : Math.min(lastF, Math.max(fa, frameOf(end)));
  if (!(fb >= fa)) fail('--to must be after --from');
  const ctx = common(dir);
  await renderLock();
  const scale = String(args.scale || 1), samples = String(args.samples || 48);
  const work = path.join(dir, 'out', '.blender', 'render');
  fs.rmSync(work, { recursive: true, force: true });
  const shotDir = ensureDir(path.join(work, 'shots')), frames = ensureDir(path.join(work, 'frames'));
  console.log(`frames ${fa}-${fb} (${fmtTime((fa - 1) / FPS)}-${fmtTime((fb - 1) / FPS)}s), ${shots.length} shot(s), scale ${scale}, ${samples} samples`);
  // each shot renders its own frames in the range, dissolve pads included; one Blender at a time
  for (const s of shots) {
    const want = []; for (let f = Math.max(fa, s.r0); f <= Math.min(fb, s.r1); f++) want.push(f);
    if (!want.length) continue;
    const t0 = Date.now();
    console.log(`${s.name}: ${want.length} frames (${spans(want)}) ...`);
    const r = await blenderRun(ctx, s, ['--frames', spans(want), '--scale', scale, '--samples', samples, '--out', path.join(shotDir, s.name)], `render_${s.name}`);
    if (r.dry) continue;
    if (r.code !== 0) fail(`${s.name}: Blender exited ${r.code}. Log: ${r.log}`);
    if (r.bad) console.log(`  WARNING: problems in the log. Log: ${r.log}`);
    console.log(`  ${s.name} done in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  if (args.dry) process.exit(0);
  const has = (s, f) => exists(path.join(shotDir, s, String(f).padStart(4, '0') + '.png'));
  // the cut: the engine's assemble.py when there are dissolves or match cuts (needs the Pillow Python), else plain cuts here
  if ((dissolves.length || (A.matchcuts || []).length) && ctx.python) {
    const r = spawnSync(ctx.python, [path.join(ctx.engine, 'tools', 'assemble.py'), dir, '--dir', shotDir, '--out', frames],
      { encoding: 'utf8', windowsHide: true });
    if (r.status !== 0) fail('assemble.py failed:\n' + (r.stderr || r.stdout).split('\n').slice(-12).join('\n'));
    console.log('  ' + (r.stdout || '').trim().split('\n').pop());
  } else {
    if (dissolves.length) console.log('note: no Pillow Python, so the dissolves become plain cuts');
    const missing = [];
    for (let f = fa; f <= fb; f++) {
      let own = null; for (const s of shots) if (s.f0 <= f && f <= s.f1 && has(s.name, f)) own = s.name;
      if (!own) own = [...shots].reverse().find((s) => has(s.name, f))?.name;
      if (!own) { missing.push(f); continue; }
      fs.copyFileSync(path.join(shotDir, own, String(f).padStart(4, '0') + '.png'), path.join(frames, String(f).padStart(4, '0') + '.png'));
    }
    if (missing.length) fail(`no shot rendered frames ${spans(missing)}: every frame needs a shot whose F0..F1 covers it`);
  }
  const n = fb - fa + 1;
  const outDir = ensureDir(path.join(dir, 'out'));
  const final = path.join(outDir, 'final.mp4');
  const ff = ['-framerate', String(FPS), '-start_number', String(fa), '-i', path.join(frames, '%04d.png')];
  if (args.audio) ff.push('-ss', ((fa - 1) / FPS).toFixed(3), '-i', path.resolve(String(args.audio)));
  ff.push('-frames:v', String(n), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2');
  if (args.audio) ff.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
  ff.push('-movflags', '+faststart', final);
  await ffmpeg(ff);
  console.log(final);
} else {
  fail(`unknown command "${cmd}". Commands: where, frame, check, render (node blender-engine.mjs help)`);
}
~~~~

## tools/starter/index.html

~~~~html
<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>film</title>
<style>
  html, body { margin: 0; padding: 0; background: #000; overflow: hidden; }
  #stage { position: relative; }
  #film, #overlay { position: absolute; left: 0; top: 0; display: block; }
</style>
<!-- the tools serve three.js at /__three/, so these two names always resolve -->
<script type="importmap">
{ "imports": { "three": "/__three/build/three.module.js", "three/addons/": "/__three/examples/jsm/" } }
</script>
</head>
<body>
<div id="stage">
  <canvas id="film"></canvas>     <!-- the picture (WebGL or 2D) -->
  <canvas id="overlay"></canvas>  <!-- captions and titles (2D), captured with the picture -->
</div>
<script type="module" src="./shots.js"></script>
</body>
</html>
~~~~

## tools/starter/shots.js

~~~~js
// Starter scene for the Abhyuday 3D skill. Replace the scene, keep the contract:
//   window.FILM = { width, height, fps, duration }   and   window.renderAt(t)   (t in seconds)
// Everything on screen is a pure function of t. No clocks, no unseeded random numbers.
import * as THREE from 'three';

const q = new URLSearchParams(location.search);
const FILM = window.FILM = {
  width: +q.get('w') || __WIDTH__,
  height: +q.get('h') || __HEIGHT__,
  fps: +q.get('fps') || __FPS__,
  duration: __DURATION__,
};

// ---------- helpers ----------
export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = {
  inOut: (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
  out: (k) => 1 - Math.pow(1 - k, 3),
  back: (k) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); },
};
// progress of t between a and b, clamped to 0..1
export const span = (t, a, b) => clamp01((t - a) / (b - a));
// seeded random numbers (mulberry32): const rnd = seeded(7); rnd() -> 0..1, same every run
export function seeded(seed) {
  let s = seed >>> 0;
  return () => { s += 0x6D2B79F5; let r = Math.imul(s ^ (s >>> 15), 1 | s);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
}

// ---------- canvases ----------
const stage = document.getElementById('stage');
const canvas = document.getElementById('film');
const overlay = document.getElementById('overlay');
stage.style.width = FILM.width + 'px';
stage.style.height = FILM.height + 'px';
overlay.width = FILM.width; overlay.height = FILM.height;
const ctx = overlay.getContext('2d');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(FILM.width, FILM.height, true);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// ---------- scene ----------
const scene = new THREE.Scene();
scene.background = new THREE.Color('#0b0b0e');
scene.fog = new THREE.Fog('#0b0b0e', 9, 22);

const camera = new THREE.PerspectiveCamera(35, FILM.width / FILM.height, 0.1, 100);

const key = new THREE.DirectionalLight('#fff1d6', 2.6);
key.position.set(4, 7, 5);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = -6; key.shadow.camera.right = 6;
key.shadow.camera.top = 6; key.shadow.camera.bottom = -6;
scene.add(key);
const rim = new THREE.DirectionalLight('#8f87ff', 1.8);
rim.position.set(-5, 4, -6);
scene.add(rim);
scene.add(new THREE.HemisphereLight('#c9c2ff', '#1b1f5c', 0.55));

const floor = new THREE.Mesh(
  new THREE.CircleGeometry(12, 64),
  new THREE.MeshStandardMaterial({ color: '#1d1e23', roughness: 0.95 }));
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const hero = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1, 0),
  new THREE.MeshStandardMaterial({ color: '#8f87ff', roughness: 0.35, metalness: 0.1, flatShading: true }));
hero.castShadow = true;
scene.add(hero);

const rnd = seeded(11);
const bits = [];
for (let i = 0; i < 24; i++) {
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.18, 0.18),
    new THREE.MeshStandardMaterial({ color: i % 5 === 0 ? '#d9a952' : '#c9c2ff', roughness: 0.6 }));
  m.userData = { a: rnd() * Math.PI * 2, r: 1.9 + rnd() * 1.6, y: 0.4 + rnd() * 2.4, s: 0.3 + rnd() * 0.6 };
  m.castShadow = true;
  bits.push(m); scene.add(m);
}

// ---------- captions (optional): captions.json made by the captions tool ----------
let captions = [];
FILM.ready = fetch('./captions.json').then((r) => (r.ok ? r.json() : [])).then((c) => { captions = c; }).catch(() => {});

function drawCaption(t) {
  ctx.clearRect(0, 0, FILM.width, FILM.height);
  const cap = captions.find((c) => t >= c.start && t < c.end);
  if (!cap) return;
  const size = Math.round(FILM.width * 0.074);
  ctx.font = `800 ${size}px "Arial Black", "Helvetica Neue", Arial, sans-serif`;
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  const words = cap.words && cap.words.length ? cap.words : [{ w: cap.text, s: cap.start, e: cap.end }];
  const gap = size * 0.28;
  const widths = words.map((w) => ctx.measureText(w.w.toUpperCase()).width);
  let x = (FILM.width - (widths.reduce((a, b) => a + b, 0) + gap * (words.length - 1))) / 2;
  const y = FILM.height * 0.72;
  words.forEach((w, i) => {
    const pop = ease.back(span(t, w.s, w.s + 0.12));
    const spoken = t >= w.s;
    ctx.save();
    ctx.translate(x + widths[i] / 2, y);
    ctx.scale(lerp(0.86, 1, pop), lerp(0.86, 1, pop));
    ctx.lineWidth = size * 0.16; ctx.strokeStyle = '#0b0b0e';
    ctx.fillStyle = spoken ? '#ffffff' : 'rgba(255,255,255,0.45)';
    if (spoken && t < w.e) ctx.fillStyle = '#f2cf83';
    ctx.textAlign = 'center';
    ctx.strokeText(w.w.toUpperCase(), 0, 0);
    ctx.fillText(w.w.toUpperCase(), 0, 0);
    ctx.restore();
    x += widths[i] + gap;
  });
}

// ---------- the film ----------
window.renderAt = (t) => {
  const k = t / FILM.duration;
  hero.position.y = 1.25 + Math.sin(t * 1.4) * 0.12;
  hero.rotation.set(t * 0.5, t * 0.8, 0);
  const s = lerp(0.2, 1, ease.back(span(t, 0, 0.6)));
  hero.scale.setScalar(s);
  for (const m of bits) {
    const u = m.userData;
    const a = u.a + t * u.s;
    m.position.set(Math.cos(a) * u.r, u.y + Math.sin(t * 2 + u.a) * 0.15, Math.sin(a) * u.r);
    m.rotation.set(a, a * 1.3, 0);
  }
  // slow push-in with a small orbit: the camera always moves
  const ang = lerp(-0.35, 0.35, ease.inOut(k));
  const dist = lerp(9.5, 7.2, ease.inOut(k));
  camera.position.set(Math.sin(ang) * dist, 2.2, Math.cos(ang) * dist);
  camera.lookAt(0, 1.2, 0);
  renderer.render(scene, camera);
  drawCaption(t);
};
~~~~

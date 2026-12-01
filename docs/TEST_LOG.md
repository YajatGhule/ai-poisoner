# Test log

Run on 1 December 2026 with SENTINEL 0.5.0, on a ThinkPad T490 (CPU only, no GPU), with every model running on the
laptop. The files are the demo set in `testing files` (credits are in its `CREDITS.txt`). Each file was checked once
through the desktop app's own check, exactly as a user would check it.

How a verdict is made: an image or song is **AI** from a score of 0.80, **Human** below 0.40, and **Unsure** in
between. A voice recording is checked in windows, and a verdict also says whether only parts of it sound AI.
**Unsure is not an error**: it means the evidence is weak.

These sets are small. Read the counts as what happened on these files, not as an accuracy figure for the app.

## Summary

| Kind | Test files | Called AI | Unsure | Called Human | Result |
|---|---|---|---|---|---|
| AI images | 4 | 3 | 1 | 0 | 3 of 4 called AI, none called Human |
| Real images | 5 | 1 | 1 | 3 | 3 of 5 called Human, 1 real photo wrongly called AI |
| AI songs | 3 | 3 | 0 | 0 | 3 of 3 called AI |
| Real songs | 2 | 0 | 1 | 1 | 1 of 2 called Human, none called AI |
| AI voice | 1 | 1 | 0 | 0 | 1 of 1 called AI |
| Real voice | 1 | 0 | 0 | 1 | 1 of 1 called Human |
| Real speech with an AI part spliced in | 1 | partly | | | The AI stretch was found (see below) |

Out of the 9 test images, 6 got the right confident answer (3 of 4 AI images called AI, and 3 of 5 real images called
Human), 2 were Unsure, and 1 was wrong: one of our own real photos was called AI. Nothing was wrongly called Human.

## Images (9 files)

| File | Truth | Verdict | Score | Right? |
|---|---|---|---|---|
| ai_01.jpg | AI | AI | 0.99 | yes |
| ai_02.png | AI | AI | 0.99 | yes |
| ai_05.png | AI | Unsure | 0.75 | not confident |
| ai_08.png | AI | AI | 0.86 | yes |
| real_01.jpg | Real | Human | 0.30 | yes |
| real_02.jpg | Real | Unsure | 0.78 | not confident |
| real_03.jpg | Real | Human | 0.49 | yes |
| real_05.jpg | Real | Human | 0.59 | yes |
| Original.jpg (our own photo of a cat) | Real | AI | 0.85 | **no** |

The last row is the one to remember: a real photograph taken by the author was called AI. This is why a verdict is a
hint and never proof, and why the phone overlay only says AI at 0.95 or more.

## Music (5 files)

| File | Truth | Verdict | Score | Right? |
|---|---|---|---|---|
| AI song 1 (Suno) | AI | AI | 0.95 | yes |
| AI song 2 (Suno) | AI | AI | 0.94 | yes |
| AI song 3 (Udio) | AI | AI | 0.92 | yes |
| Real song 1 (Dorian Concept) | Real | Human | 0.11 | yes |
| Real song 2 (Hash) | Real | Unsure | 0.45 | not confident |

## Voices (3 files)

| File | Truth | Verdict | Right? |
|---|---|---|---|
| AI voice (Kokoro) | AI | Likely an AI voice | yes |
| Real voice (audiobook speakers) | Real | Likely a human voice | yes |
| Real speech with an AI voice from 0:57 to 1:23 | Part AI | Parts sound AI, 9 of 58 windows flagged, found at 0:58 to 1:24 | yes |

## Other results kept for the record

- Voice model on an engine it had never heard (Meta MMS): 9 of 29 clips were called AI.
- Phone overlay test: a real photograph of a boat rescue was called AI.
- Picture protection (Standard, Cloak) on the cat photo: PSNR 36.3 dB, SSIM 0.961, a largest change of 8 of 255, and a
  latent shift 4.0 times that of random noise of the same size. Measured at the Stable Diffusion encoder only.

## Not tested

Commercial voice cloning, mainstream commercial music, and the picture protection against a full image generator were
not tested. There was no GPU.

---
layout: post
title: "Siftshot: every card, once, and the twelve frames that matter"
description: "Siftshot imports camera cards once into folders by the day you shot them, culls bursts, soft frames and closed eyes with their reasons, searches by any phrase with an AI that runs on your computer, and develops raws matched to the camera's colour. Free and open source for Mac and Windows, with Lightroom Classic round trips and no account."
excerpt: "Put the card in and every shot lands in a folder for the day you took it, verified, and never copied twice. Then Siftshot culls four hundred frames to the twelve that matter, finds photos by what's in them, develops the raws and sends them out the door. On your own computer, with nothing to sign up for. Free, private and open source."
image: /images/blog/siftshot.jpg
image_alt: Strips of colour negatives on a light table under a loupe, beside camera lenses, a film camera and a rocket blower
date: 2026-12-05
last_modified_at: 2026-12-05
categories: [open-source, ai]
repo: isaacrowntree/siftshot
tags: [rust, tauri, svelte, typescript, photography, raw, culling, lightroom, xmp, siglip, mlx, onnx, webgpu, sony, hdr, open-source, claude-code]
---

**[Siftshot](https://isaacrowntree.com/siftshot/)** imports your camera cards **once**, into folders by **the day you shot them**, then culls four hundred frames to the twelve that matter and develops them from the raw. Search finds photos by what's in them, with an AI that runs on your computer.

It's free, has no account and no cloud, and runs on **Mac and Windows**, with a `siftshot` command for everything else.

<div class="hero-cta-row" style="margin: 1.5rem 0;">
  <a href="https://isaacrowntree.com/siftshot/" target="_blank" rel="noopener" class="btn btn-primary btn-lg">Get Siftshot</a>
  <a href="https://github.com/isaacrowntree/siftshot" target="_blank" rel="noopener" class="btn btn-outline-primary btn-lg">Source on GitHub</a>
</div>

![Siftshot's day view: the day's photos in a grid, bursts stacked, picks flagged and suggested picks marked, with the sidebar of days](/images/blog/siftshot/day.jpg)

<!-- more -->

## What you get

- **Every card, once.** Filed by shot date, matched by content, every copy re-read and checked. The card is only ever read.
- **A cull that explains itself.** Bursts stack with the best frame on top. Soft frames, misfires and closed eyes step aside, each with its reason.
- **Search by any phrase.** *"Sharp picks at the beach, 85mm, last summer."* Nothing is uploaded.
- **Developed from the raw**, matched to your camera's colour, previewed live on the GPU and rendered the same on export.
- **Lightroom Classic stays in the loop.** Flags, stars, keywords and edits go into the sidecars it reads.
- **It's private.** No account, no tracking, no cloud. The AI and the faces stay on your computer.

*The screenshots show the test suite's synthetic photos, not anyone's real shoot.*

## Put the card in. That's the workflow.

Siftshot waits in the menu bar (Mac) or the tray (Windows). Insert a card and it opens on every shot, grouped by day: **what's new, what's already in your library, and where each will go.**

![The import view: a card's shots grouped by day, with what's new, what's already in the library and the folder each day goes to](/images/blog/siftshot/import.jpg)

A few rules do the rest:

| The rule | What it means |
|---|---|
| **Shot date, not file name** | Everything goes to `2026/2026-11-08`, from the camera's own time. Shots before 5 am count as the night before, so a late gig stays together. |
| **Never twice** | Re-insert the card and only the new shots copy, even after a reformat. Matching is by content, not name. |
| **Never overwrite, always verify** | Every copy is re-read and checksummed. An interrupted import picks up where it stopped. |
| **Rename days freely** | `2026-11-08` → `2026-11-08 Fiesta del Sol`, and later imports for that day still land in it. |
| **Photos and clips apart** | Each has its own drive and layout, and a clip's day folder can carry the event's name. |

Sony, Canon, Fujifilm, Nikon, DJI, GoPro and phone cards all work, several at once. Away with a laptop, it hands everything to your main library when you're home, over the local network, paired and verified.

## Four hundred frames. The twelve that matter.

Culling is where the hours go, so Siftshot does the first pass and tells you why:

- **Bursts and brackets stack** from the shot times, with the best frame on top.
- **Soft, misfired, eyes closed**: each set aside with its reason and its numbers, including *"focused on the ear, not the eye"*.
- **Group shots** get each person's best face, and frames ranked by how many people look good.
- **Suggested picks learn your taste** from the photos you've kept before. Start over whenever you like.
- **Lightroom's shortcuts**: P, X, U to flag, 0–5 for stars, 6–9 for colours, Z to zoom.

![Compare: two frames of the day side by side, the pick on the left and a candidate on the right](/images/blog/siftshot/cull.jpg)

### New today: HDR and NR sets, merged on the sensor data

Sony's A7 V can shoot **Shooting for HDR** and **NR Shooting**: 4 to 16 raws at 30 frames a second, meant to be merged into one picture later in Sony's Imaging Edge. Siftshot spots them from the camera's own notes and **merges them itself**, so you don't need Sony's software:

- **One tile, not sixteen.** A set shows as one photo, *"HDR ×4"* or *"NR ×4"*, everywhere: the grid, the loupe, Edit, exports and galleries.
- **Lined up first.** Frames are matched tile by tile to a fraction of a pixel, so a hand-held set still lines up.
- **NR sets are merged as Google's HDR+ does it.** Each frame is compared with the first one detail by detail, against a noise model fitted from the frames themselves. What differs only by noise is averaged away; what actually moved is left out. Four frames give **about half the noise of one**, and someone walking through the shot leaves **no ghost**.
- **HDR sets get back the sky**: what the normal exposure clipped comes from the darker frames and is rolled into the picture.
- **Its own sliders.** Edit's Merge section has Highlights, Shadows and Ghosting for HDR sets, and Smoothness and Ghosting for NR.

## Developed from the raw

Every export starts from the **sensor's own data**, and is **matched to your camera's colour**: Siftshot fits a colour and tone match to the picture the camera made, for each photo, so a raw looks like your camera intended before you touch a slider. Sony, Canon, Fujifilm (X-Trans included), Nikon, Panasonic, Olympus, Pentax, Samsung and DNG raws are all read.

![Edit: the photo beside the Edit panel, with the histogram at the top and Looks below it](/images/blog/siftshot/edit.jpg)

- **Light, colour, crop and straighten**, with Lightroom's histogram and clipping warnings where you'd expect them.
- **Looks**, as a list like Lightroom's presets: Club, Club soft and Natural built in, and your own saved beside them. Applied in one step, undone in one.
- **Vignette** with Lightroom's shape and its Highlight Priority, read from and written to Lightroom's sidecars.
- **Lens corrections** from the file's own data, and **sensor dust**: specks found by stacking a camera body's photos.
- **The same maths twice.** The editor previews on the GPU, and the export runs identical maths in Rust, so what you see is what you get.

## Ask for what's in it

One search box reads people, places, cameras, lenses, dates and flags, and finds the rest by **what the picture shows**:

| You type | Siftshot finds |
|---|---|
| `sharp picks of anna at the beach, 85mm` | Picks that are in focus, with Anna, shot at 85mm, that look like a beach |
| `in Lisbon, last year` | Photos taken in Lisbon, from their GPS and offline place names |
| `red label, 2025` | Exactly that |
| `sunset` | Clips too, opened at the moment that matches |

The AI is Google's **SigLIP 2**, running on your GPU: MLX on Apple silicon, CUDA or DirectML on Windows. Text in pictures is searchable too, and **People** (off until you turn it on) groups faces by person, with "forget all" in one step.

![Search results for the word fiesta: the day's photos with picks, stars and RAW and JPEG badges](/images/blog/siftshot/search.jpg)

## Out the door

- **Export** for sharing, Instagram, the web or print, with your watermarks, in **sRGB or Display P3**, or as **HDR** for screens that show it.
- **Publish** picks straight to a client's gallery, and replace a photo there when you re-edit it.
- **Copy, share or drag out** the edited picture, or the originals with their sidecars.

![The Export sheet over Edit: presets for sharing, Instagram, web, full size and print, with size, quality and HDR](/images/blog/siftshot/export.jpg)

## Cull here. Finish in Lightroom.

Everything you mark is written into the **XMP sidecars Lightroom Classic reads**, merged byte for byte with what Lightroom wrote. Its catalog follows every rename and move.

| In Siftshot | Lightroom Classic sees |
|---|---|
| Pick, reject | Its flag |
| Stars, colour labels | Rating, label |
| Keywords, title, caption, place | Keyword hierarchy and IPTC |
| Crop, straighten, exposure, white balance | Its develop settings |
| Lightroom's own edit | Read back as your starting point |

GPS, masks and everything else Lightroom wrote stay untouched, and `siftshot xmp --dry-run` shows every write first.

## At the shoot, and on your phone

Turn on your camera's **FTP transfer** and each shot lands in today's folder as you take it. The day on screen fills in live, and **picks can go to a gallery while you're still shooting**.

- **Wi-Fi, LAN or USB**, with no tether software or driver swaps. A phone can be the camera too.
- **Your library on your phone**: scan a code once, then browse days, collections and search, and share through the phone's share sheet. Read-only, paired per phone, revocable.

![Tethered shooting: the camera connected over Wi-Fi and the day filling in as shots arrive](/images/blog/siftshot/tether.jpg)

## Scripts and agents, too

The **`siftshot` command** does what the app does, from any terminal. Every command speaks JSON, never asks a question without a terminal to answer it, and has `--dry-run` on everything that writes:

```sh
siftshot import --dry-run                    # the card found, every shot planned, nothing copied
siftshot search "sharp picks of anna at the beach, 85mm"
siftshot cull 2026-11-08 --json
siftshot looks apply club DSC09813.ARW --amount 80 --dry-run
siftshot xmp ~/Pictures/2026 --dry-run       # what Lightroom will read, before a byte is written
```

An AI assistant can suggest edits through it, and they arrive as **suggestions you apply**, never changes behind your back. The [command reference](https://isaacrowntree.com/siftshot/cli.html) lists the rest.

## Free, open and yours

Siftshot is **MIT or Apache-2.0**, written in **Rust** with **Tauri 2** and a **Svelte 5** frontend. It has no server, no subscription and no analytics, and your library's state lives beside your photos on the drive, so it travels with them. The only downloads are the parts it needs, offered on first run: ffmpeg, the AI model, and place names if you want them.

## Get it

**Mac** (Apple silicon, macOS 14 or later): until notarised builds exist, you build your own copy with one command. The script checks for Xcode's tools, Rust, Node and CMake, offers what's missing, and puts Siftshot in Applications:

```sh
git clone https://github.com/isaacrowntree/siftshot
cd siftshot && ./build-mac.sh
```

Update with `git pull && ./build-mac.sh`.

**Windows** (10 and 11, x64): a per-user installer that needs no admin and updates itself, on the [releases page](https://github.com/isaacrowntree/siftshot/releases) from the first public release.

**Linux**: the command line builds today, with `cargo install --path . --locked` from the same folder. The desktop app is tested on Linux but not packaged yet.

The [website](https://isaacrowntree.com/siftshot/) covers the rest, every [shortcut](https://isaacrowntree.com/siftshot/shortcuts.html) is listed, and issues are welcome on [GitHub](https://github.com/isaacrowntree/siftshot/issues).

*Header photo by [Jakub Żerdzicki](https://unsplash.com/@jakubzerdzicki) on [Unsplash](https://unsplash.com).*

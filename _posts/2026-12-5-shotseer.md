---
layout: post
title: "Shotseer: photo processing for Claude and agents"
description: "Shotseer is a free, open source Swiss army knife for photos: cull, develop and publish a shoot yourself or through Claude and other agents, with full control of your Lightroom processing. Written in Rust, built on the best tools there are, for Mac and Windows."
excerpt: "Lightroom is a slow subscription, its look-alikes copy it, and the rest cost money. Shotseer is free and open source: cull, develop and publish your shoot yourself or through Claude and other agents, with full control of your Lightroom processing. Fast because it's Rust, and yours to fork."
image: /images/blog/shotseer.jpg
image_alt: Strips of colour negatives on a light table under a loupe, beside camera lenses, a film camera and a rocket blower
date: 2026-12-05
last_modified_at: 2026-12-06
categories: [open-source, ai]
repo: isaacrowntree/shotseer
redirect_from:
  - /siftshot/
tags: [rust, tauri, svelte, typescript, photography, raw, culling, lightroom, xmp, siglip, mlx, onnx, webgpu, sony, hdr, open-source, claude-code]
---

**[Shotseer](https://isaacrowntree.com/shotseer/)** is photo processing for Claude and agents. **Made for AI. Written in Rust. Yours to make your own.**

It's your Swiss army knife for photos: cull, develop and publish your shoot yourself or through Claude and other agents, with **full control of your Lightroom processing**. It's fast because it's Rust, built on the best there is, and open source so the community can make it better. Free, for Mac and Windows.

<div class="hero-cta-row" style="margin: 1.5rem 0;">
  <a href="https://isaacrowntree.com/shotseer/" target="_blank" rel="noopener" class="btn btn-primary btn-lg">Get Shotseer</a>
  <a href="https://github.com/isaacrowntree/shotseer" target="_blank" rel="noopener" class="btn btn-outline-primary btn-lg">Source on GitHub</a>
</div>

![Shotseer's day view: the day's photos in a grid, picks flagged and suggested picks marked, with the sidebar of days](/images/blog/shotseer/day.jpg)

*Shotseer was called Siftshot until 6 December 2026.*

<!-- more -->

## What sets it apart

- **Works with AI.** Every command speaks `--json` with stable exit codes, and anything that writes has a dry run, so an agent can do your cull and your edits.
- **Fast.** Rust from the card to the export: a phrase search over 50,000 photos in 28 ms, an HDR set merged in under a second.
- **The best of the best.** Google's SigLIP 2 for search and its HDR+ merge for noise, Apple Vision for faces, LightCraft's raw libraries, ffmpeg, and Lightroom itself when you want it.
- **Free and open.** No subscription, ever. MIT or Apache-2.0: fork it, change it, and send what you build back.

## Not another Lightroom

Lightroom is a subscription that feels its age: slow, and buggy when you need it most. Most of what replaces it copies it panel for panel, and the AI cullers that save you the hours charge for it every month. Shotseer is the Swiss army knife beside it.

| | |
|---|---|
| **Free, for good** | No subscription, no account, no seats, no paid tier. Everything Shotseer does costs nothing. |
| **Cull, develop, publish** | What usually takes Lightroom, a paid AI culler and a gallery service is one fast app on your own computer. |
| **Your processing, your rules** | Flags, stars, keywords and edits go both ways through Lightroom's own sidecars and catalog. Keep using it, or don't. |
| **Build it with us** | Add a camera, a look or a tool, and send it back so every photographer gets it. Nobody can put it behind a paywall. |

*The screenshots show a morning at the Bristol Balloon Fiesta by mattbuck, from Wikimedia Commons, under CC BY-SA 3.0.*

## Made for Claude and agents

The **`shotseer` command** does what the app does, from any terminal. Every command speaks JSON, never asks a question without a terminal to answer it, and has `--dry-run` on everything that writes:

```sh
shotseer import --dry-run                    # the card found, every shot planned, nothing copied
shotseer search "sharp picks of anna at the beach, 85mm"
shotseer cull 2026-11-08 --json
shotseer suggest-edit DSC09813.ARW --auto --dry-run --json
shotseer xmp ~/Pictures/2026 --dry-run       # what Lightroom will read, before a byte is written
```

Ask Claude to grade a night's picks and it works through those commands: it looks at each frame, suggests an edit, renders it to check, and suggests again until it's right. Its edits arrive as **suggestions you apply**, and your crop is never touched. The [command reference](https://isaacrowntree.com/shotseer/cli.html) lists the rest.

## Put the card in. That's the workflow.

Shotseer waits in the tray or the menu bar. Insert a card and it opens on every shot, grouped by day: **what's new, what's already in your library, and where each will go.** The card is only ever read. Re-insert it and only the new shots copy, even after a reformat. Sony, Canon, Fujifilm, Nikon, DJI, GoPro and phone cards all work, several at once.

![The import view: a card's shots grouped by day, with what's new, what's already in the library and the folder each day goes to](/images/blog/shotseer/import.jpg)

## Four hundred frames. The twelve that matter.

Bursts stack with the best frame on top. Soft frames, misfires and closed eyes step aside, **each with its reason**, down to *"focused on the ear, not the eye"*. Group shots get each person's best face. Suggested picks learn from the photos you've kept before. Two bodies on one shoot? Line their clocks up from one moment both saw, and their frames fall into the same bursts.

![Compare: two frames of the day side by side, the pick on the left and a candidate on the right](/images/blog/shotseer/cull.jpg)

## From the sensor up

Every export starts from the **sensor's own data**, matched to your camera's colour, so a raw looks like your camera intended before you touch a slider. Then the tools you'd reach for, previewed live on the GPU with **the same maths as the export**, and Lightroom's histogram, clipping warnings and shortcuts where you'd expect them.

![Edit: the photo beside the Edit panel, with the histogram at the top and Looks below it](/images/blog/shotseer/edit.jpg)

- **HDR and NR sets, merged.** The Sony A7 V's Shooting for HDR and NR Shooting sets are one photo, merged on the sensor data with no Imaging Edge: noise sets as Google's HDR+ does it, about half the noise of one frame from four; HDR sets bring back what the middle exposure clipped.
- **Looks**: Club, Club soft, Natural and your own, in a list like Lightroom's presets. A click makes the look for that photo and applies it, with an amount from 0 to 200% and one undo.
- **Lightroom's vignette**: Post-Crop Vignetting in Highlight Priority, with Lightroom's own shape, read from and written to its sidecars.
- **Pop, Mist and Halation**: local contrast on the people and never on faces, a Black Pro-Mist bloom with deep blacks, and CineStill 800T's warm glow around the brightest lights.
- **Lens and dust**: corrections from the file's own data, your Adobe lens profiles or lensfun, and sensor dust found by stacking a camera body's photos.

Sony, Canon, Fujifilm (X-Trans included), Nikon, Panasonic, Olympus, Pentax, Samsung and DNG raws are all read.

## Ask for what's in it

*"Sharp picks at the beach, 85mm, last summer."* Search reads people, places, cameras and dates, and finds the rest by **what the picture shows**, with an AI that runs on your computer:

| You type | Shotseer finds |
|---|---|
| `sharp picks of anna at the beach, 85mm` | Picks in focus, with Anna, at 85mm, that look like a beach |
| `in Lisbon, last year` | Photos taken in Lisbon, from their GPS and offline place names |
| `red label, 2025` | Exactly that |
| `sunset` | Clips too, opened at the moment that matched |

Text in the picture, a sign or a race number, is found too. **People** (off until you turn it on) groups faces by person, and the faces stay home.

![Search results for the word fiesta: the day's photos with picks, stars and RAW and JPEG badges](/images/blog/shotseer/search.jpg)

## Out the door

Export for sharing, Instagram, the web or print, with your watermarks, in **sRGB or Display P3**, or as **HDR** for screens that show it. Or publish picks straight to a client's gallery on [Nexxara](https://nexxara.media), and send a re-edit to replace the photo already there.

![The Export sheet over Edit: presets for sharing, Instagram, web, full size and print, with size, quality and HDR](/images/blog/shotseer/export.jpg)

## Cull here. Finish in Lightroom.

Everything you mark is written into the **sidecars Lightroom Classic reads**, merged byte for byte with what Lightroom wrote. Its catalog follows every rename and move, and your catalog's picks and collections come across.

| In Shotseer | Lightroom Classic sees |
|---|---|
| Pick, reject | Its flag |
| Stars, colour labels | Rating, label |
| Keywords, title, caption, place | Keyword hierarchy and IPTC |
| Crop, straighten, exposure, white balance | Its develop settings |
| Lightroom's own edit | Read back as your starting point |

GPS, masks and everything else Lightroom wrote stay untouched, and `shotseer xmp --dry-run` shows every write first.

## Shoot straight into it

Tethered with no tether software. Each frame is filed as it lands, called sharp or soft against its burst while the camera's still in your hand, and the day on screen fills in live.

- **The camera's own FTP** over Wi-Fi, LAN or USB-LAN, with your login and a lockout after wrong passwords.
- **Plugged in over USB**, through Windows' and macOS's own camera stack: no driver swaps.
- **A phone as the camera**, with [Shutterdrop](https://github.com/isaacrowntree/shutterdrop) on iPhone or Android.
- **Live to the gallery**: flag a pick and it's on its way to the client while the shoot's still going. A reject never goes.

![Tethered shooting: the camera connected over Wi-Fi and the day filling in as shots arrive](/images/blog/shotseer/tether.jpg)

## Your library, in your pocket

Every photo and clip, newest first, as an app on your phone's home screen: days, collections and search, picks first, and the phone's own share sheet to Instagram, WhatsApp or AirDrop. Scan a code once per phone. It's read-only, and each phone has its own key you can revoke.

Travelling with a laptop? Import on the road as usual. Back home, it finds your main library on the network and hands it everything, paired once, every byte re-read and verified, flags and edits along.

## Free, open and yours

Shotseer is **MIT or Apache-2.0**, written in **Rust** with **Tauri 2** and a **Svelte 5** frontend. It has no server, no subscription and no analytics, and your library's state lives beside your photos on the drive, so it travels with them.

It's open source because I want it to get better with every photographer who uses it. Fork it and make it do what your shoots need, and if it would help anyone else, [send it back](https://github.com/isaacrowntree/shotseer/blob/main/CONTRIBUTING.md).

## The rest of the kit

Made by the same hands, and made to work with Shotseer:

- **[Nexxara](https://nexxara.media)**: event galleries for your attendees, password-protected and watermarked. Shotseer publishes to it from the library, and live while you shoot.
- **[Minicine](/minicine/)**: your downloads, ready to watch, on your laptop and your phone.
- **[focalcut](/focalcut/)**: cuts event and dance footage by who the camera follows, into per-subject clips, recap reels and editor timelines.
- **[Shutterdrop](https://github.com/isaacrowntree/shutterdrop)**: your phone as a wireless tethered camera.
- **[clean-backdrop](https://github.com/isaacrowntree/clean-backdrop)**: removes wrinkles, seams and uneven light from studio backdrops, keeping the subject.
- **[color-grade-ai](https://github.com/isaacrowntree/color-grade-ai)**: targeted .cube LUTs for DaVinci Resolve and Premiere, as a Claude Code skill.

## Get it

**Mac** (Apple silicon, macOS 14 or later): until notarised builds exist, you build your own copy with one command. The script checks for Xcode's tools, Rust, Node and CMake, offers what's missing, and puts Shotseer in Applications:

```sh
git clone https://github.com/isaacrowntree/shotseer
cd shotseer && ./build-mac.sh
```

Update with `git pull && ./build-mac.sh`.

**Windows** (10 and 11, x64): a per-user installer that needs no admin and updates itself, on the [releases page](https://github.com/isaacrowntree/shotseer/releases) from the first public release.

**Linux**: the command line builds today, with `cargo install --path . --locked` from the same folder. The desktop app is tested on Linux but not packaged yet.

The [website](https://isaacrowntree.com/shotseer/) covers the rest, every [shortcut](https://isaacrowntree.com/shotseer/shortcuts.html) is listed, and issues are welcome on [GitHub](https://github.com/isaacrowntree/shotseer/issues).

*Header photo by [Jakub Żerdzicki](https://unsplash.com/@jakubzerdzicki) on [Unsplash](https://unsplash.com).*

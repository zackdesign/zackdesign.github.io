---
layout: post
title: "Minicine: your downloads, ready to watch, on the one device you carry"
description: "Minicine turns what you download, from BitTorrent or anywhere else, into a proper library on your laptop and your phone: posters, episodes, Continue watching and the right audio and subtitles. No home server, made for travelling, built on IINA and mpv. Free and open source for Mac, Windows, Linux, iPhone and Android."
excerpt: "Plex and Jellyfin assume a server at home and screens around it. If you travel, you have a laptop and a phone. Minicine turns your downloads into a proper library on them, moves films between them, and works on the plane. Free, open source and yours to change."
image: /images/blog/minicine.jpg
image_alt: A vintage film projector on a wooden crate in a dark room, its beam cutting through drifting smoke
date: 2026-12-02
last_modified_at: 2026-12-06
categories: [open-source]
repo: isaacrowntree/minicine
redirect_from:
  - /reel/
tags: [swift, swiftui, ios, android, kotlin, csharp, dotnet, wpf, gtk4, libadwaita, mpv, iina, ffmpeg, app-intents, siri, media, open-source, claude-code]
---

**[Minicine](https://isaacrowntree.com/minicine/)** turns what you download, from BitTorrent or anywhere else, into a poster wall on your laptop and your phone, with the right names, artwork, audio and subtitles. No more digging through Finder, File Explorer or VLC. **Open it before you board, and your whole library is there for the flight.**

It's free and open source, on **Mac, Windows, Linux, iPhone and Android**.

<div class="hero-cta-row" style="margin: 1.5rem 0;">
  <a href="https://isaacrowntree.com/minicine/" target="_blank" rel="noopener" class="btn btn-primary btn-lg">Get Minicine</a>
  <a href="https://github.com/isaacrowntree/minicine" target="_blank" rel="noopener" class="btn btn-outline-primary btn-lg">Source on GitHub</a>
</div>

<video src="/images/blog/minicine/zoom-2.mp4" poster="/images/blog/minicine/zoom-2-poster.jpg" autoplay muted loop playsinline preload="metadata" style="width:100%;border-radius:10px" aria-label="Opening Night of the Living Dead in Minicine: the card's artwork grows out of its row into the details page"></video>

*Minicine was called Reel until 6 December 2026.*

<!-- more -->

## Your devices, not a home server

Plex and Jellyfin are built around a server at home and the screens around it. If you live out of a backpack, you want your laptop to be the library, and your phone to play from it or take a film along, without a server in between. Nothing else made that easy, so I built Minicine to do it, and do it well.

- **All in one place.** Preview a title, jump to the next, pick up where you stopped. It's all there, it looks good, and it just works.
- **Device to device.** Pair your phone with one scan. Play from the Mac without copying, or send and move films and shows between them, straight over Wi-Fi.
- **A proper library, made for the plane.** Open it before you board and it has everything: artwork, episodes, cast, ratings, audio and subtitles. Up there, your whole collection is yours to browse and play with no internet. When you land, move what you like between devices.
- **Built on the best.** IINA and mpv do the playing, ffprobe reads the files, Cinemeta names them, go2tv casts and yt-dlp finds the trailers. Minicine makes the best tools work together instead of writing worse ones.
- **Free and yours.** No subscription, no account, no ads. MIT licensed, and built to be changed.

![Minicine's home screen: a banner for Pioneer One with its title logo and a Resume S1 · E3 button, a Continue watching row with progress bars, and Recently added](/images/blog/minicine/macos-home.jpg)

*The screenshots use placeholder files named after public-domain and freely licensed films, so the artwork is real but the library isn't mine.*

## Any download, named properly

Choose your folders and Minicine does the rest. Release names become the show, season and episode:

| The file | What you see |
|---|---|
| `Show.Name.S02E10.1080p.WEB.x265.mkv` | Show Name, season 2, episode 10 |
| `[Group] Show Name - 05 [1080p].mkv` | Show Name, episode 5 |
| `Film Name (2024) [2160p] [WEB]` | Film Name, 2024 |

Each title then gets a backdrop, logo, rating, cast and episode stills from Cinemeta, a free service that needs **no API key and no account**. Every film gets its page: what's in the file (4K, HDR10, Dolby Vision, 5.1), who made it, and its trailer. Every show knows where you're up to. Genre rows, and a search that finds titles, genres, actors and directors.

| A show | A film |
|---|---|
| ![Pioneer One's page: logo, Continue S1 · E3, cast and genres, audio and subtitle pickers, and six episodes with names, descriptions and watched ticks](/images/blog/minicine/macos-show.jpg) | ![Night of the Living Dead's page with 4K, HDR10, 10-bit and 5.1 badges, description, cast and director](/images/blog/minicine/macos-film.jpg) |

## On your phone, the whole thing

Minicine for **iPhone and Android** is the full app: the banner, shelves, search, every title's page, and a player with mpv built in, so MKV, HEVC, HDR and every subtitle format play, with the same audio and subtitle choices. Drag anywhere to seek, double-tap to skip, and the next episode lines itself up.

| iPhone | Android |
|---|---|
| ![Minicine on an iPhone: a banner for a title with its logo and a Resume button, a Continue Watching row, and shelves of posters](/images/blog/minicine/ios-home.jpg) | ![Pioneer One's page on an Android phone: backdrop and logo, a Resume button, the description and cast, audio and subtitle choices, and episodes](/images/blog/minicine/android-show.jpg) |

### Move a film between them

Laptop about to die on a long flight? **Carry on from the same minute on your phone.** Pair your phone with Minicine on your Mac once, by scanning a code. Then:

- **Send from the Mac**, or browse the Mac's library from the phone and bring something over.
- **Copy or move**, with the size and the free space shown first. A move only removes the original once the whole file has arrived.
- **Your place travels with it**: where you stopped, what you've watched, your audio and subtitle choice, and all the artwork.
- **No internet needed.** With an iPhone, Wi-Fi only has to be switched on. With Android, turn on the phone's hotspot and join it from the Mac.
- **Private**: files go straight between your two devices, encrypted with a key only they hold.

You can also fill the phone yourself, with the Files app or a cable.

### Or play from the Mac

At home there's nothing to copy at all. **Your Mac's library shows up on the phone** beside its own: press Play and it plays from the Mac over Wi-Fi, the original file, with your place kept on both. The Mac stays awake while you watch, and **Keep** puts a copy on the phone for the trip.

## The right audio and subtitles

Plenty of releases default to the English dub, or to a subtitle track that only translates signs and songs. Minicine reads every track and chooses before the file starts:

| The file has | Minicine plays |
|---|---|
| English dub by default, Japanese as well, "Forced" subtitles by default | **Japanese** with **full English subtitles** |
| "Signs" subtitles by default, "Dialogue" as well | Japanese with **Dialogue** |
| Korean audio and 30 subtitle languages | Korean with **English** subtitles |
| Two unlabelled audio tracks | Asks you once |
| An English film | Whatever the file says |

Prefer a show dubbed? Change it once and **the whole release follows**. The picks are identical on every platform, checked by tests.

## Press Play

Minicine plays in **IINA** on the Mac, **mpv** on Windows and Linux, and its own built-in mpv on the phone, and keeps in step with the player as you watch:

- **Progress moves while you watch**, and a title is ticked off at 92%.
- **The next episode starts by itself**, in the same window.
- **Stop anywhere** and it's in Continue watching, on the minute.
- **Trailers** play muted in the banner, and before a new season it can list **recaps of the last one** to choose from.

**Play on TV** sends any title to a smart TV on your network from the desktop apps: the original file, so HDR and Dolby Vision arrive intact, with your audio and subtitles, and pause, skip and stop from Minicine.

## Ask for it

On the Mac: *"Play Pioneer One in Minicine"*, through Siri, Shortcuts and Spotlight. Everywhere, the **`minicine` command** works from launchers, scripts, Stream Deck buttons and AI assistants, with `--json` for scripts:

```sh
minicine play pioneer one
minicine status
minicine cast night of the living dead --tv "Living Room"
minicine stop
```

It's off until you turn it on, and only your own account can use it. There is no network port.

## Free, open and yours

Minicine is **MIT licensed**. It has no server and no subscription, and it never uploads your library. The only things that leave your computer are look-ups: a title for its artwork, a name for a cast photo, and trailers if you leave them on. What it finds is kept on disk, so it all works on the plane.

Every platform's source is in one repo. Script it, change it, fork it, and send back what others would want too.

![The Linux app in a GNOME window: Charade's page, with a card for Cary Grant from hovering over his name](/images/blog/minicine/linux-details.jpg)

## Get it

**Windows and Linux**: download from the [releases page](https://github.com/isaacrowntree/minicine/releases/latest), then add a player and ffmpeg:

```sh
winget install mpv.net
winget install Gyan.FFmpeg                                # Windows
sudo apt install mpv ffmpeg libgtk-4-1 libadwaita-1-0     # Ubuntu / Debian
```

The Windows build isn't code-signed, so SmartScreen asks once ("More info", then "Run anyway").

**Mac** (macOS 15 or later): builds from source in about a minute:

```sh
brew install ffmpeg xcodegen && brew install --cask iina
git clone https://github.com/isaacrowntree/minicine
minicine/macos/build.sh install
```

**iPhone and Android**: build from the same folder, with Xcode or the Android SDK:

```sh
minicine/ios/build.sh device        # iPhone or iPad, plugged in
minicine/android/build.sh install   # Android phone with USB debugging on
```

For Play on TV, add [go2tv](https://github.com/alexballas/go2tv/releases/latest) (on the Mac, `brew install --cask go2tv`).

The [website](https://isaacrowntree.com/minicine/) covers the rest, and issues are welcome on [GitHub](https://github.com/isaacrowntree/minicine/issues). Minicine sits beside the rest of my kit: [Shotseer](/shotseer/) for photos and [focalcut](/focalcut/) for cutting footage into reels.

*Header photo by [Jeremy Yap](https://unsplash.com/@jeremyyappy) on [Unsplash](https://unsplash.com).*

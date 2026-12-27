---
layout: post
title: "Get me to the movies: the best seats near you, in 73 countries"
description: "A free site that picks the cinema, the time and the best seats together, then sends you to the cinema to book. It works in 73 countries, and in Claude and ChatGPT."
excerpt: "Say what you want to see and who's coming. It picks the cinema, the time and the best seats together, then sends you to the cinema to book. Free, in 73 countries, with no ads and no account."
image: /images/blog/getmetothemovies.jpg
image_alt: One person sitting dead centre in an empty cinema, facing a blank screen
date: 2026-12-28 08:00:00 +1100
last_modified_at: 2026-12-28
categories: [product]
tags: [get-me-to-the-movies, cinema, movies, seats, imax, aggregator, pwa, cloudflare, workers, durable-objects, passkeys, typescript, codegen, mcp, claude, chatgpt]
---

Zack Design's **[Get me to the movies](https://getmetothemovies.com)** finds you a good seat at the cinema. Say what you want to see and how many are coming, and it gives you one answer: **the cinema, the time and the best seats together**. Then it sends you to the cinema's own site to book.

It covers more than 2,000 cinemas in **73 countries**. **It's free, with no ads, and you don't need an account.**

<div class="hero-cta-row" style="margin: 1.5rem 0;">
  <a href="https://getmetothemovies.com" target="_blank" rel="noopener" class="btn btn-primary btn-lg">Find my seat</a>
  <a href="https://getmetothemovies.com/assistants" target="_blank" rel="noopener" class="btn btn-outline-primary btn-lg">Add it to Claude or ChatGPT</a>
</div>

**This post covers:**

- One pick, and how it chooses
- Going with friends, paying less, and films in English abroad
- Asking Claude or ChatGPT
- How it's built

<!-- more -->

![Get me to the movies on a desktop: the pick is Avengers: Doomsday at Hoyts Broadway at 11 am, seats E13 and E14, dead centre, with a small seat map and a button to book at Hoyts](/images/blog/getmetothemovies/pick-desktop.jpg)

## Why it exists

It began with one booking: Dune at IMAX Sydney. Finding two good seats meant opening a session, waiting for its seat map, going back, and doing it again for the next one. Sites that list film times stop at the time. The seat is what decides whether it's a good night.

So this does that part. It reads the times, looks at the seat maps, and brings back one pick you can take or change.

## One pick, not a list

| The pick | The view |
|---|---|
| ![The pick on a phone: Avengers: Doomsday, Hoyts Broadway, today at 11 am, with a yellow Shotgun! flag on seats E13 and E14 and a button to book at Hoyts](/images/blog/getmetothemovies/pick.jpg) | ![The seat map on a phone: the two chosen seats glow in the middle of the room, with lines showing how the screen looks from there](/images/blog/getmetothemovies/view.jpg) |

Where a cinema shows its seat map, every group of free seats is scored for your party. The best ones are central and a bit past halfway back. Too close is marked down more than too far. If four or more of you can't sit together, it looks for two halves, one behind the other.

Then it weighs the rest: the screen, the room, how far away it is, and the film.

- **See the view.** Tap any free seat to see roughly how the screen looks from there.
- **Formats in plain words.** IMAX, Dolby Cinema, ScreenX and the rest, each explained in a line.
- **Recliners, wheelchair spaces and captions** are filters, not footnotes.
- **Worth waiting for?** Ask to be told when tickets go on sale near you, or when a better seat frees up.

Some cinemas don't show their seats until you've started to buy. It still lists their times, and says so. It never starts an order just to look, because that would hold seats someone else wants.

No cinema pays to be listed or to rank higher, and it earns nothing when you book.

## Going with friends

Share a session and your friends say they're in, or vote between a few times. They only need a first name. It then finds seats for however many are coming.

## Paying less

Many cinemas already take a membership, a phone plan or a cheap day that knocks a few dollars off, and few people know which ones they have. Each cinema's page lists what it accepts, from NRMA and Telstra at Event in Australia to Meerkat Movies in the UK, across 45 countries. There's a page for each country too, such as [cheap tickets in Australia](https://getmetothemovies.com/au/cheap-tickets).

Tick the ones you have and they're pointed out next time. That stays on your device.

## In English, wherever you are

In Tokyo, Madrid or Bali, the hard question is which session you'll understand. Where the cinema says, each session is marked as **spoken in English, subtitled or dubbed**, and you can ask for only the ones that suit. See [what's on in English in Japan](https://getmetothemovies.com/jp/in-english).

## Ask Claude or ChatGPT

It's also a free [MCP](https://modelcontextprotocol.io) server, the standard way to give an AI assistant new abilities. There's no key and no sign-up. Add `https://getmetothemovies.com/mcp` and ask:

> Two great seats together for Dune in IMAX this weekend, near Sydney.
>
> What's on in English in Tokyo tonight?

It gives back the session, the seats and the link to book. It can't book or hold anything.

## How it's built

The whole site runs on one Cloudflare Worker, with no framework on either side. Every ten minutes it checks which cinemas are due, reads their public listings and saves them. Visitors read the saved copy, so pages are quick, and a cinema having a bad day doesn't take the site down with it.

**Every cinema chain speaks its own language.** Each has a small adapter that turns its answers into one shared shape. The types come from the chain's real answers, by code generation. When a chain changes its format, an alert names what changed, and the type checker points at the line to fix.

**It's a light visitor.** One saved copy is shared by everyone. Seat maps are read only when someone is choosing, or has asked to be told about better seats. It says who it is in every request, rests overnight in each country, and backs off when a site asks it to.

**It asks from nearby.** Many cinema sites only answer their own country, so small relay Workers in 28 cities ask from the right place.

**An account is optional.** It keeps your saved cinemas and tickets across devices, with a passkey instead of a password. That's [durable-auth](/durable-auth/), our open-source sign-in, in one Durable Object.

| | |
|---|---|
| **Runs on** | Cloudflare Workers, with R2 for listings and D1 for reviews and plans |
| **Front end** | Plain JavaScript and CSS, installable on your home screen |
| **Languages** | TypeScript throughout the Worker, with generated types for the cinemas' data |
| **Tests** | Whole visits in a real browser, from the first pick to a lost phone, against a stand-in cinema |

## Go and see something

Open it, check the pick, and go. If your local is missing, [ask for it](https://getmetothemovies.com/request).

<div class="hero-cta-row" style="margin: 1.5rem 0;">
  <a href="https://getmetothemovies.com" target="_blank" rel="noopener" class="btn btn-primary btn-lg">Get me to the movies</a>
</div>

*Header photo by [Marius GIRE](https://unsplash.com/@raimus) on [Unsplash](https://unsplash.com). Not run or endorsed by any cinema.*

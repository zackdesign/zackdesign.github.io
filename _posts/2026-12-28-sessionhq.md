---
layout: post
title: "SessionHQ: class bookings and check-in, set up in an afternoon"
description: "SessionHQ runs a class-based studio: students book and pay from their phone and check themselves in on your iPad, and passes count themselves. Bookings, passes, payments and reports for one flat price, with Claude and ChatGPT able to answer questions about your studio. Built on Next.js, Postgres and Cloudflare Workers."
excerpt: "Students book and pay from their phone, then check themselves in on your iPad. Passes count themselves, the money goes straight to you, and you can ask Claude how the month went. One flat price for the whole studio, set up in an afternoon."
image: /images/blog/sessionhq.jpg
image_alt: Couples dancing at an evening social, seen from above
date: 2026-12-28 00:00:00 +1100
last_modified_at: 2026-12-28
categories: [product]
redirect_from:
  - /sessionhq-launch/
tags: [sessionhq, saas, bookings, check-in, dance-studio, gym, nextjs, react, supabase, postgres, cloudflare, stripe, square, mcp, claude, chatgpt]
---

Zack Design's **[SessionHQ](https://sessionhq.org)** runs your studio so you can teach. Students book and pay from their phone, then **check themselves in on your iPad**. Each check-in takes the class off their pass, and the night's money is added up before you lock the door.

It's for anyone who runs classes: dance, yoga and pilates, martial arts, fitness, music, pottery. **One flat price, no per-member fees, and you can set it up this afternoon.**

<div class="hero-cta-row" style="margin: 1.5rem 0;">
  <a href="https://sessionhq.org" target="_blank" rel="noopener" class="btn btn-primary btn-lg">Start a free trial</a>
  <a href="https://sessionhq.org/pricing" target="_blank" rel="noopener" class="btn btn-outline-primary btn-lg">See the price</a>
</div>

<video src="/images/blog/sessionhq/tour.mp4" poster="/images/blog/sessionhq/tour-poster.jpg" autoplay muted loop playsinline preload="metadata" style="width:100%;border-radius:10px" aria-label="A tour of SessionHQ: checking in with a PIN or a tag, seeing who's in, buying a pass, booking a class and reading the reports"></video>

<!-- more -->

## What sets it apart

- **The queue goes.** A four-digit PIN on the iPad, a QR code on their own phone, or a tap of an NFC tag on an Android tablet. They're in.
- **Passes count themselves.** Booking holds a class, checking in uses it. You decide what a late cancel or a no-show costs.
- **The money is yours.** Cards go through your own Square or Stripe account. SessionHQ never holds a cent, and adds nothing to their rates.
- **It answers questions.** Connect Claude or ChatGPT and ask who's stopped coming.
- **One price.** A$99 a month in Australia, however many students you have. No setup fee, no contract.

> Every week it was the same grind — a long queue to check in for class, manual data entry and payment for every student every week, and a spreadsheet which didn't always reconcile at the end of the night. Now check-in takes students 10 seconds with a PIN or via their mobile, they buy passes online before class, and the reconciliation is already done before I get home. Three big headaches, gone.
>
> **Mike, owner, [Havana on the Hastings](https://www.havanahastingsdance.com.au/), Port Macquarie**

## Your studio, in your students' pockets

Share one link. Students see your timetable, book a class, buy a pass and check what they have left, all from their phone and **with no app to download**. When a class is full, bookings stop. When you cancel one, everyone booked hears straight away, and is told whether the class went back on their pass.

| Home | Passes |
|---|---|
| ![A student's home screen in SessionHQ: a 10-class pack with five classes left, a refer-a-friend code, a button to choose a class, and an upcoming workshop](/images/blog/sessionhq/member-home.jpg) | ![The Passes screen: the active 10-class pack, a refer-a-friend code, and a drop-in and a monthly unlimited pass to buy](/images/blog/sessionhq/member-passes.jpg) |

Class packs, drop-ins, memberships that renew themselves, workshops and event tickets all work, with discount codes and refer-a-friend codes on top. Take cash and bank transfer from day one. Connect Square or Stripe (Stripe only in New Zealand) when you're ready for cards, Apple Pay, Google Pay and a card reader at the desk.

## Your whole night, on your phone

See who's booked, who's in and who still owes, live, from wherever you're standing. Every report starts with a question you'd ask: what did we take, which classes fill, who came back, who's drifting away.

- **Texts as well as emails.** Students can join and sign in with just a mobile number, and get their receipts and reminders by text. (Australian mobiles only, once you subscribe: 200 a month are included, then 12c each.)
- **A nudge at the right time.** Switch on a weekly reminder for students who've opted in, have classes left and have nothing booked.
- **Your list, in step.** Members who opt in flow to Brevo or Mailchimp by themselves.
- **Your website, always current.** Paste in a widget and your live timetable and prices appear on WordPress, Squarespace, Wix or anything else.
- **The right people see the right things.** Give your teachers and desk staff their own logins, each with only what their role needs.

## Ask Claude how the month went

Copy your connector address from Settings into **Claude** (any plan) **or ChatGPT** (Business or Enterprise), sign in once as the owner, and ask in plain words:

> Who hasn't been in for a month but still has classes left?
>
> How did we go this month compared with last?
>
> Whose passes run out this week? Draft me a note to them.

It's a real [MCP](https://modelcontextprotocol.io) server with its own sign-in, built to be safe to say yes to:

- **It can only read.** No tool in it can change, charge or send anything, so nothing a chatbot is talked into can touch your studio.
- **It never sees contact or health details.** No emails, phone numbers, birthdays or medical notes. It does see students' names, passes and visits, or it couldn't answer.
- **You can pull the plug.** Each connection has its own key that opens this one door. Press Disconnect and it stops working.

## Built properly, because it holds people's money

This is the part you won't see, and the reason to trust it.

**Every studio is walled off by the database itself.** Your studio's identity travels inside the signed token that comes with every request, and Postgres checks it on every query a signed-in person makes. The few server jobs that need wider access name the studio every time, and are tested against another studio's records.

![Three panels. At sign-in, Supabase Auth mints the user's token and calls a database function while doing so. That function looks the user up in the staff table and then the members table, and copies the studio's id and the user's role into the token. On every later query, the row-level security policy reads the studio id straight out of the token, so only that studio's rows come back.](/images/blog/sessionhq-tenant-token.svg)

**One answer to every question.** What counts as a visit, as revenue, as a lapsed pass: each is defined once, in the database. The reports, the weekly email and Claude all work from the same rules.

**A tap is a tap.** The database allows one check-in per student per class. If the Wi-Fi drops and the iPad tries again, they're still checked in once, and one class comes off their pass.

**It keeps your hours.** Renewals and reminders run in the middle of your studio's own day, wherever it is, not at midnight in someone else's.

**It works like an app without being one.** The iPad kiosk is a web page. So is the NFC reader, through the browser's own Web NFC. There's nothing to install, and every studio is always on the latest version.

| | |
|---|---|
| **Front end** | Next.js 16, React 19 and Tailwind 4, with our own design system |
| **Data** | Postgres on Supabase in Sydney, encrypted, with daily backups held in North America |
| **Hosting** | Cloudflare Workers, close to wherever your students are |
| **Payments** | Square and Stripe. Card numbers never touch our servers |
| **Tests** | Every route is tried as every role, and with another studio's records, to check that nothing leaks |

## Six countries, each at home

SessionHQ is open to studios in **Australia, New Zealand, Canada (except Quebec for now), the United States, the United Kingdom and Ireland**. Each has its own currency, bank details, phone numbers, privacy rules and flat price. A studio in Dublin sees euro and a studio in Austin sees dollars, from the first screen to the last receipt.

## Proven on a busy class night

[Havana on the Hastings](https://www.havanahastingsdance.com.au/) is Port Macquarie's Latin dance community, and our founding partner: Cuban salsa, bachata, urban kiz and rueda, with a full front desk. SessionHQ runs their door. If you're nearby and want to dance, [drop in](https://www.havanahastingsdance.com.au/classes). Beginners are welcome every week.

## Open your doors with it

Sign up, follow the guide, and import your students and the classes they have left from a spreadsheet. Put the iPad on the desk. **It's 14 days free, with no card.**

<div class="hero-cta-row" style="margin: 1.5rem 0;">
  <a href="https://sessionhq.org" target="_blank" rel="noopener" class="btn btn-primary btn-lg">Start your free trial</a>
  <a href="mailto:info@sessionhq.org" class="btn btn-outline-primary btn-lg">Talk to us first</a>
</div>

*Header photo by [Ardian Lumi](https://unsplash.com/@ardianlumi) on [Unsplash](https://unsplash.com).*

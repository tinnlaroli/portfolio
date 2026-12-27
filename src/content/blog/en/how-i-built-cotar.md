---
title: 'When to show a ✓: how I built Cotar'
description: 'An app to organize the photos of building work. The hard part was not uploading them, but knowing when to say they are saved.'
date: 2026-12-26
tags: [Cotar, React, PostgreSQL, Security, PWA]
translationKey: how-i-built-cotar
accent: orange
---

The photos of a renovation end up everywhere: some in the camera roll, some in a chat, several repeated and almost none with context. Months later you want to know what was behind that wall, and you have to dig through hundreds.

[Cotar](/en/projects/cotar/) sorts them by project and by stage, and separates three moments: **before, during and after**. With two photos of the same spot it builds a comparison you move with your finger.

That is the visible part. What made me think the most was a symbol one character long.

## A ✓ is a promise

One reason to use Cotar is to free up space on the phone. So when the app says "saved", someone may delete their copy. If the ✓ is wrong, that photo is gone.

That is why it does not appear when the progress bar fills up. The phone having sent everything does not prove it arrived intact. The full path is this:

1. The phone computes the file’s fingerprint and asks for permission to upload it.
2. The API checks that it is not a duplicate and signs an authorization for that photo only.
3. The phone uploads it straight to the cloud, without going through my server.
4. The API asks the cloud whether the file exists and whether its format and size match what was declared.
5. Only then is it saved in the database and the ✓ appears.

In the meantime, the app says it is checking that the photo arrived safely. It is one more second of waiting, and it is worth it.

### The case I did not expect

Testing with the real Cloudinary account, I found something odd: with its backup turned on, **a deleted photo still answered that it existed**. It returned a 200, but it was an empty placeholder of zero bytes.

With a naive check, Cotar would have marked as saved a photo that was no longer there. Now it treats that placeholder as what it is: nothing.

## Signal drops halfway through

If the connection is cut, the photo may have arrived and only the response got lost. Retrying blindly would duplicate it.

Each photo keeps its attempt. On a retry, the first thing is to ask whether it was already there. And confirming twice returns the same photo, not a copy.

## Photos of a home say where it is

Many phones store the coordinates inside the photo. In an app that shares links, that is somebody’s address.

- **What you see on screen carries no metadata.** The original, which may have it, can only be downloaded by its owner.
- **Editing the image address does not work.** The signature covers the requested size, so removing it to reach the original returns an error.
- **The public link goes through the API.** Once you switch it off, the page stops responding right away; an image that was already open can stay in that browser for up to five minutes.

Whoever opens the link does not see notes, purchases, location or private photos. And it is not that the screen hides them: that part connects to PostgreSQL with a role that **cannot read any table**, only run functions made for sharing.

Accounts work in a similar way. Every query carries the identity of whoever makes it, and the database filters the rows. If I make a mistake in the API tomorrow, the database still says no. There are tests that try to read someone else’s project, and they run on every change.

## A backup you have not restored is a guess

A single cloud is a single place to lose everything. One command saves the originals and the data to another folder, and verifies every file.

On December 23 I rehearsed the disaster: an empty database and an original deleted from the cloud. It came back identical. Until that second copy exists, the app asks you to keep the photos on your phone.

## So that someone aged 60 can use it

My first version worked, but it asked you to understand too much. What I changed was not the font size:

- **Three questions to get started**, one per screen. By the end there is a project with its first photo.
- **Everyday words**, in Spanish: "obra" (building work) instead of "project", "saved" instead of "backed up".
- **Fewer decisions when uploading.** Date and description are folded away, because you almost never need to touch them.
- **"Help" written out**, not just an icon.

Does it work? I do not know yet. The only thing that can answer that is still missing: watching someone that age save a photo without me saying a word.

## What is missing

Cotar is live and has 50 automated tests, but sign-up is still closed. Before opening it I want to use it on a complete real project, test it thoroughly on iPhone and Android, and finish the privacy notice with legal help.

The code is [public for reference](https://github.com/tinnlaroli/cotar), and the [project page](/en/projects/cotar/) has a video of the whole flow. The house you see there does not exist: I drew it so as not to show anyone’s.

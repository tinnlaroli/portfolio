---
title: 'Your bank already tells you: how I built MiVaro'
description: 'A personal finance app that reads your bank’s notification on the phone, with no passwords and no server. And what happened when Android stopped passing alerts along.'
date: 2026-12-26
tags: [MiVaro, Android, Kotlin, Flutter, Privacy]
translationKey: how-i-built-mivaro
accent: green
---

Writing down every expense by hand gets old. Apps that do it for you usually want something in return: your bank password, or a copy of your transactions on their server.

But the phone already knows how much you spent. You pay, and a few seconds later the bank’s notification arrives with the amount and the merchant. [MiVaro](/en/projects/mivaro/) starts there: **your bank notifies you and MiVaro writes it down, if you say yes**.

The idea comes from an earlier project for my family and from accounts that were already kept in a spreadsheet. This time I wanted something anyone could install.

## What happens when you pay

1. The bank sends its notification.
2. MiVaro checks which app it came from. If it is not one you picked, it is discarded without reading the text.
3. If it is, MiVaro pulls out the amount and the merchant and suggests a category.
4. You approve, edit or ignore it.
5. The transaction is saved on the phone. If you connected a Google Sheet, it is copied there too.

Step 4 is the important one. An alert with an amount is not always an expense: it can be a withdrawal, a transfer between your own accounts or the same charge twice. The app warns you when something looks off, but it does not decide for you.

## Privacy: the easiest data to protect is the data you don’t have

MiVaro has no server of its own, no user accounts, no ads and no analytics. There is no database with everyone’s expenses, because they never come to me.

That does not mean the app never goes online. If you search for or follow a cryptocurrency, CoinGecko gets that request, but not how much you own. If you connect a sheet, your transactions go to your own Google account. And once a day the app asks GitHub whether there is a new version. It is all written down in the [privacy page](https://github.com/tinnlaroli/mivaro/blob/main/PRIVACY.md), because "your data is private" means little if you do not explain the exceptions.

## Why both Kotlin and Flutter

The screens are in Flutter. Detection, data and syncing are in Kotlin.

The reason is practical: **bank alerts arrive with the app closed**, and Flutter is not running then. Whatever must always work lives on the native side. Flutter asks for data, draws it and sends actions; it does not store money or decide rules.

That split had another benefit: the rules do not depend on Android, so they are tested on a computer without a phone plugged in.

## Two boring details that matter

**Money is stored in whole cents.** With decimals, rounding errors pile up. Each amount also carries its currency, and adding pesos to dollars fails right away instead of giving a total that looks right.

**Retrying does not duplicate.** Everything is saved on the phone first, and pending changes wait for a connection. Every transaction has a unique id, so if sending it to the sheet is cut off and repeated, it lands only once.

## It caught the first purchase. Not the next ones

On the computer, the tests passed. On a real phone, MiVaro detected the first alert and then went quiet.

The confusing part was that **the permission was still granted**. Everything looked fine in the settings. Checking the phone showed that Android had disconnected the service that reads notifications. Having permission and being connected are two different things, and I was only looking at the first.

The worst part was not missing an alert. It was that the app **said nothing**. An expense app that silently stops logging is worse than a notebook, because you trust it.

Version 0.3.7 changes that:

- **It checks the connection, not just the permission.** If Android cut it off, the home screen tells you.
- **It tries to reconnect** when the system disconnects it, and lets you do it with one tap.
- **It goes over the notification tray** when it reconnects and when you open the app, in case an alert is still there unread. Anything already seen is not repeated.
- **It splits grouped alerts.** If the bank bundles several purchases into one notification, each is read on its own.
- **It shows the last alert received** in the settings, so you can check that reading works.

Is it solved? I cannot say that yet. The fix passes its tests, but it still has to face a real disconnection and more real purchases.

## What the tests didn’t tell me

MiVaro has 147 automated tests across Flutter and Kotlin, and they run on GitHub before each release. They help a lot: I can change a screen without fear of breaking the balances.

But none of them could have warned me about this. The test texts imitate bank emails, not their real notifications, and they run on a computer, where there is no Android to disconnect anything. Testing on a phone, with real purchases, is not the last step. It is where the main problem shows up.

## What’s next

The most important thing is collecting examples of how each bank words its alerts. If one leaves the amount out of the notification, there is nothing to detect, and it is better to know early. After that come fingerprint lock, an encrypted backup and savings goals.

MiVaro is free and open source under GPL-3.0. You can [download it](https://github.com/tinnlaroli/mivaro/releases/latest) on a phone with Android 8 or later, but for now do not use it as your only record. The app is in Spanish.

And if you want to help, you do not need to code: [tell me how your bank notifies you](https://github.com/tinnlaroli/mivaro/issues/new?template=agregar-banco.yml), always with made-up data.

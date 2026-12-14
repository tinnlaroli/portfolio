---
title: 'How WELLTUR works: recommending wellbeing without pretending to be psychologists'
description: 'Inside SMARTUR’s wellbeing module: a survey of 137 tourists, a catalog of 1,121 local businesses, a Bayesian model and the most important rule: stress only reorders what you asked for.'
date: 2026-12-14
tags: [WELLTUR, SMARTUR, Data, Python]
translationKey: how-welltur-works
accent: green
---

WELLTUR is the project that earned us a spot at MILSET Brazil 2027. The story of how we got there is in [my ExpoCiencias journey](/en/blog/my-expociencias-journey/). This post is the other half: how it works inside and why we built it this way.

The idea fits in one sentence: **recommend wellbeing experiences in the Altas Montañas region of Veracruz based on what you are looking for and how you have been feeling**. The hard part was doing it without over-promising.

## We did not start from zero

WELLTUR is not a separate app. It lives inside [SMARTUR](/en/projects/smartur/), the tourism platform we already had: accounts, a catalog of local providers, an API, an admin panel and a Flutter app.

That was deliberate. Another app would have meant two systems to maintain, two sign-ups and two catalogs drifting apart. As a module, WELLTUR only adds two things on top: a questionnaire and a wellbeing ranking. Every improvement to SMARTUR reaches it for free.

## First, ask people

Before writing a model we surveyed tourists: 139 responses, **137 valid**. We asked what would help them rest and how often they had felt stressed in the last month.

What came out:

- **64 %** look for waterfalls, rivers and nature to rest, and **60 %** for forest and mountain hikes.
- Among people reporting frequent stress, **49 %** chose relaxation, meditation or breathing. Among those with low or moderate stress, **37 %**.

That gap was our hypothesis: more stress, more search for relaxation. The preference model gives an odds ratio of **1.74** per standard deviation of stress (95 % CI 1.18–2.56, corrected for multiple comparisons).

And here is what we were most careful about when presenting it: **it is an association, not a rule**. The international COVIDiSTRESS study, with 6,224 Mexican participants, points the same way, but that does not mean every stressed person should go meditate.

## The golden rule: stress only reorders

That led to the most important design decision of the whole project. **What you choose weighs more than your stress.**

The questionnaire has five steps:

1. **How have you been feeling?** The perceived stress scale.
2. **What are you looking for on this trip?** Up to three options in order of importance: rest, connect with nature, stay active, learn, explore local food and more.
3. **How would you like to experience it?** Optional: nature, movement, mind-body, food, culture or self-care.
4. **How much physical effort?** Places that ask no more than that come first.
5. **Where are you looking?** The Altas Montañas or anywhere in Mexico.

Stress never adds things you did not ask for or removes the ones you did. It only changes the order of what already matches your preferences. If you say you want to explore local food, WELLTUR will not send you to a meditation retreat because you marked high stress.

## The stress scale is optional

We use the PSS-10, a validated perceived stress scale, licensed for this use. But a validated scale is not a diagnosis, and a tourism app is not a clinic.

So:

- **You can skip it.** There is a "Prefer not to answer" option from the start. If you pick it, the app ranks with what most people in the region prefer. If people feel you are giving them a psych exam to find a waterfall, they leave.
- **It is asked only once.** It is stored only with consent, and next time the app tells you that you already answered and uses that instead of asking again.
- **It does not end at a number.** Next to the scale there is a reminder that, if you feel overwhelmed, there is a 24-hour helpline. No tourism recommendation replaces that.

## A catalog we did not make up

To recommend real places we needed real data. The catalog comes from INEGI's **DENUE**, Mexico's official business directory. We filtered the Altas Montañas municipalities by activity code (SCIAN) and flagged small and medium businesses.

The result: **1,121 local businesses in 48 municipalities**. The whole process (download, cleaning, filters and joining with the survey) is an ETL in Python with pandas.

Wellbeing tags (for example "nature" or "quiet") are proposed by rules from the business type and description. They are not perfect, so the app shows them as **"to be verified"**. We would rather say that than fake a precision we do not have.

## Why a hierarchical Bayesian model

With 137 responses and eight experience types, estimating the effect of stress for each type separately leaves several very noisy effects. With a standard model those unstable effects either get dropped or get believed too much.

A hierarchical model does something more sensible: it assumes the eight effects come from a common distribution. Effects with little evidence "shrink" toward the average instead of disappearing or being exaggerated. That is exactly what you need when you have little data and do not want to fool yourself.

We compared it against the simplest possible recommendation (most popular) using per-person cross-validation, measuring nDCG@3 and log-loss. If a complicated model cannot beat "most popular", it is not worth it.

## Does it work?

We ran an offline evaluation with 126 real people. The system only knew their stress answer, and we compared what it recommended with what each person chose in the survey:

- **Precision@5 of 0.80 versus 0.34 at random.** Out of five recommended places, four match what the person wanted; at random, fewer than two. The difference is significant (Wilcoxon p < 0.001).
- **100 %** of the places in the top 5 are local small businesses, which was one of the project's goals.

Later, 50 people used the app and answered a perception survey: **96 %** rated the clarity of information and overall satisfaction 4 or 5, and **94 %** would use it again. This measures what people say, not actual visits, and we present it that way.

## Every suggestion explains why

A wellbeing recommendation without an explanation breeds distrust, especially when it uses something as personal as stress. Each card says which of your preferences it meets and where the data about the place comes from.

If you want to see it running, the [WELLTUR page](/en/projects/welltur/) has a video of the app going through the whole questionnaire, the architecture diagram and the results charts.

## What I learned

- **Saying what you do not know is part of the product.** "It is an association" and "to be verified" sound less impressive than a percentage, but they are what make someone trust a recommendation about something so personal.
- **A simple, well-evaluated model beats a complex, unevaluated one.** Half the work was designing how to measure, not the model.
- **An IT and Tourism team sees different things.** On the technical side it is easy to think of places as table rows; working with Tourism made us think in experiences, in the traveler's language and in who the benefit reaches.

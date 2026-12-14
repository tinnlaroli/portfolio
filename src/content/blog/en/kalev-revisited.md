---
title: 'Bringing KALEV back two years later: what I got right and what I would do differently'
description: 'My first project built with users in mind: VARK, Android games and an Angular panel. I revived it locally for this portfolio and reviewed our code with today’s eyes.'
date: 2026-12-14
tags: [KALEV, Angular, Node.js, Retrospective]
translationKey: kalev-revisited
accent: pink
---

KALEV was my fifth-term project in the TSU program and it reached the 2024 State ExpoCiencias. Four of us built it: María José Bazán Águila, Fernanda Pacheco Banda, Aarón Ochoa Ramírez and me. I wanted to show it in this portfolio with more than a logo, but the API I had deployed no longer exists and none of the repositories included the database schema.

So I did what I would do with someone else's legacy system: read the code until I could run it. This post covers what KALEV was, how I brought it back to get real screenshots for this portfolio and what I saw reading code we wrote two years ago.

## The idea

Not everyone learns the same way. The **VARK** model splits learning preferences into four styles: visual, auditory, read-write and kinesthetic. It is not an absolute truth about how the brain works, but it is a tool a teacher understands in minutes and that maps directly onto types of activity.

KALEV aimed to help fewer students drop out of school with three pieces:

- **An Android app with educational games**, where every play session is recorded.
- **An Angular web panel** for school leadership and teachers to create groups, assign activities and generate reports.
- **A Node.js API with PostgreSQL** tying it together, with more than a hundred endpoints documented in Swagger.

## Measuring every game

The part I still like most is the data. Every time a student plays, the API stores the score, time, attempts and progress percentage. There is also a table of teaching strategies tied to each style and a history of which strategy was recommended to each student and how effective it was.

The goal was to close the loop: if a kinesthetic student does better with hands-on activities, the teacher should see it in their reports, not guess it.

To keep students coming back, the games gave out coins they could spend in an in-app store on items to decorate their pet. Simple gamification, meant to make practice feel like play.

## Reviving it without a schema

With no SQL file, the only source of truth was the code. I went through the API models and noted every table and column their queries used: `usuarios`, `docentes`, `director`, `grupos`, `estudiantes`, `actividades` and the relationships between them. From that I wrote a minimal schema and filled it with made-up data: a test principal, three teachers, four groups and ten students with fictional names and emails.

Then:

1. I started PostgreSQL in a Docker container.
2. I installed the API dependencies and ran it against that database.
3. I changed the API URL in the Angular build, which still pointed at the old server.
4. I signed in and captured the panel.

The screenshots on the [KALEV page](/en/projects/kalev/) came from there. It took an afternoon, and it was a good reminder of why the schema should be versioned with the code.

## What I got right

- **Splitting into pieces from the start.** App, panel and API kept separate let the four of us work in parallel without stepping on each other.
- **Roles in the token.** The JWT carries the role and every route checks it. Leadership, teachers, tutors and students see different things.
- **Documenting with Swagger.** With over a hundred routes split among several people, being able to try them from the browser saved us countless questions.

## What I would do differently today

Reading your own two-year-old code is humbling. These are decisions we made as a team that I would make differently today:

- **Passwords were compared in plain text.** The login looked up the user and compared the password as is. Today I would store it with a slow hash like bcrypt or argon2, and never send it back in the response.
- **The schema was not in the repository.** The database lived only on the server. Today I would version it next to the code (ideally with migrations) so anyone can bring the system up with one command.
- **The API URL was hard-coded in the build.** Changing servers meant rebuilding. Today I would read it from runtime configuration.
- **There were no tests.** With over a hundred endpoints, a few automated tests on the main routes would have caught bugs before the fair.

None of this embarrasses me. It is exactly the kind of thing you learn by building, and KALEV is where I learned it. Several of those lessons are already applied in [SMARTUR](/en/projects/smartur/), where passwords are hashed, the schema is versioned in the repository, everything comes up with Docker Compose and configuration lives in environment variables.

## Why it is still in my portfolio

Because it was the first project where I thought about who would use it before thinking about the technology. That way of working is what I later brought to SMARTUR and WELLTUR, and it is the one I want to keep using.

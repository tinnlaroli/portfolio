---
title: 'From 40 hours to 5 minutes: automating store onboarding in a multi-tenant ERP'
description: 'My MDSystems internship: turning a manual onboarding into an automated flow with PHP, MySQL and Mercado Pago. Mixed-up sessions, a hosting plan that said no and one database per customer.'
date: 2026-12-14
tags: [MDSystems, PHP, Multi-tenant, Internships]
translationKey: multi-tenant-onboarding
accent: cyan
---

For my TSU internship I joined MDSystems, a company in Veracruz that sells a point-of-sale ERP written in PHP. The system worked well for existing customers. The problem was bringing in a new one.

Onboarding a store meant creating its database by hand, configuring internal files and, in the full version, setting up a subdomain. All of that took **30 to 40 hours per customer**, almost a full week of a developer's time. And only a couple of people in the company knew how to do it end to end.

My project, which later became my thesis, was to automate that process. This is the short, honest version of how it went.

## One database per customer

There are three common ways to build a multi-tenant system: a database per customer, a schema per customer inside one database, or a single database with a column saying who owns each row.

We picked the first one. Each store has its own MySQL database, and a main database only stores who each customer is, which plan they have and which database to connect to. That means:

- A bad query in one store cannot touch another store's data.
- Backing up or removing a customer is moving a single database.
- A store can be customized without affecting the rest.

The cost is that creating all of that by hand is exactly what took 40 hours. So automation was not a nice-to-have: it was what made the model viable.

## The first bug: sessions bleeding into each other

Before automating anything, I had to fix sign-in. The system decided which database to use by storing data in cookies, and it failed in strange ways: with two or more stores, queries started mixing tables from the main database with the customer's.

I found three causes, one after another:

1. **The prefix was added twice.** The database name was built by adding a prefix when saving the cookie and again when connecting. The result was a name that did not exist.
2. **The session check was too loose.** It checked that a value was "not empty" instead of whether it really existed with a valid value. Switching to `isset()` with a full check stopped one session from inheriting another's data.
3. **Signing out did not sign anything out.** The customer cookies stayed alive after logout, so the next user on the same browser came in with the previous one's context. Logout now destroys the session, deletes every cookie and redirects.

What helped most was not a fancy tool but `tail -f` on the PHP error log while testing with my teammates, each with their own store. Watching the messages live let me find the exact step where the data crossed.

## Moving logic out of the wrong file

The first version of the database switch lived in `config.php`, a file meant only for constants. It worked, but every change broke something. I moved that logic into its own module that picks the connection based on the user's state:

- **Not signed in:** main database.
- **Signed in, terms not accepted:** main database, with the terms modal.
- **Signed in, terms accepted:** their store's database.

That surfaced another problem: the login screen expected a JSON response, but the init module redirected before it arrived. I had to separate responses for AJAX requests from regular redirects.

## The script that creates a store

With sign-in stable, I wrote the onboarding script. In short it:

1. Validates the configuration and that the company exists and is active or on trial.
2. Creates the database with a unique name based on the customer's identifier.
3. Imports a skeleton with the full ERP structure.
4. Creates a MySQL user with rights only on that database.
5. Stores the credentials in the main database and tests the connection.
6. Inserts the company, the admin user, the first store and its cash register.

The part that took longest was deciding which data to copy. I went through the tables one by one and split them in two groups. Those every store needs with data from day one (SAT catalogs for invoicing, taxes like 16 % VAT and 8 % border VAT, units, currency, languages and point-of-sale templates) and those that must start empty (sales, products, customers, inventory). That way each new store can sell right away without inheriting anything from another customer.

## The hosting said no

When it was time to try it in production, I found something that was not on any diagram: shared hosting **does not allow creating databases or users from PHP**. Those commands need privileges the provider blocks.

There was no way around it from code. What I did was keep the script modular and documented, so it runs end to end on a server of our own (a VPS), and flag that migration as the project's next step. It was my first lesson that infrastructure is part of the design, not something you decide at the end.

## Try first, pay later

The final flow looks like this:

1. The customer picks a plan on the landing page: basic or premium, monthly or yearly.
2. They fill in a form that checks live (with AJAX) that the email and store alias are not taken.
3. On entering the ERP they accept the terms and, if their database does not exist yet, the system creates it right then.
4. They get a 15-day trial with everything in their plan and a visible countdown.
5. When they decide to pay, they use Mercado Pago Checkout Pro. Each outcome (failed, pending or approved) has its own screen, so nobody loses their sign-up over a declined payment.
6. Mercado Pago notifies the system through a webhook, which records the payment in the main database and activates or renews the subscription.

Two details I am proud of:

- **The trial is read from the database, not the session.** Session variables were lost when switching from the main database to the customer's. Checking the expiry date every time keeps the banner and the lock always right.
- **The plan is checked twice.** The basic plan cannot create more branches. Hiding the menu button is only half of it: someone could call the route directly, so the server checks the plan again before creating anything.

Payment lives on the landing page and not in the ERP for a practical reason: the Mercado Pago library needed a newer PHP version than the system ran, and upgrading it put already-working processes at risk.

## What I took away

- **Understand before rewriting.** It was legacy code with no foreign keys. Had I started by rewriting, I would have broken things I did not know existed.
- **The database analysis should have come first.** I drew the diagrams for the main and per-customer databases halfway through. They helped a lot, but would have saved me weeks at the start.
- **Scrum does help when scope changes.** The architecture changed twice after meetings with the Product Owner. With two-week sprints that was an adjustment, not a disaster.

## After the thesis

The thesis ends at the point where payments still needed a manual review to activate an account. That was not the end of the project. After the internship I kept working with MDSystems as a contractor, and one of the things I built was exactly that: the **Mercado Pago webhook**.

When a customer pays, Mercado Pago notifies the system with a request to a route of our own. The system stores the reference, method and date in the main database, and activates or renews the subscription. Nobody has to review payments by hand to switch a store on anymore.

What the thesis listed as future ideas, like sending an email or WhatsApp message when a trial is about to end, is still a good list of next steps.

You can see screenshots of the flow and the technical decisions on the [project page](/en/projects/mdsystems/).

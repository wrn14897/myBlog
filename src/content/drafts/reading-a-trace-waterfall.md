---
title: "Reading a trace waterfall"
description: "Unpublished outline. Not a finished post."
date: 2026-12-15
category: "Observability"
slug: "reading-a-trace-waterfall"
draft: true
---

> **Draft outline — unpublished.** Headings and prompts only, for Warren to finish. This is not a finished post. Preview on the dev server at `/drafts/reading-a-trace-waterfall/`.

## What this would be about

How he reads a trace waterfall when a request is slow. Written from ClickStack / HyperDX work, with an example he chooses.

## 1. The trace he wants to walk through

[Pick one trace. Say what the user waited on, and how long.]

## 2. What the top span is hiding

[Which child spans matter, and which ones are noise. Where the critical path actually is.]

## 3. The attributes he checks next

[Service, status, a query, a lock, a downstream call. The order he checks them in.]

## 4. What he would change after reading it

[The fix, or the next measurement. Skip this if the example is only a reading guide.]

## 5. What the waterfall view does not show

[A gap he hits in the product, if he wants to write about one. Otherwise cut this section.]

## Open questions before publishing

- Can he use a real trace, or does it need to be redrawn?
- Which product screenshot, if any, is he allowed to include?

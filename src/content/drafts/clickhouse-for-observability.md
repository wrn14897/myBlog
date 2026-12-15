---
title: "ClickHouse for observability data"
description: "Unpublished outline. Not a finished post."
date: 2026-12-15
category: "Observability"
slug: "clickhouse-for-observability"
draft: true
---

> **Draft outline — unpublished.** Headings and prompts only, for Warren to finish. This is not a finished post. Preview on the dev server at `/drafts/clickhouse-for-observability/`.

## What this would be about

A practical note on storing logs or traces in ClickHouse, from work on ClickStack / HyperDX. The sections below are empty on purpose.

## 1. The question the data has to answer

[One real question he answers with logs or traces. Name the service and the user-facing symptom, if he wants that in public.]

## 2. What gets stored

[Which signals: logs, spans, or both. The columns he actually filters and groups on. What he leaves out.]

## 3. Why the table is shaped that way

[Ordering key, partition, or codec choices he is willing to show. What got worse when the shape was wrong.]

## 4. A query from real work

[Paste a query. Say what was slow, what he changed, and how he knew it was better.]

## 5. Where this sits in ClickStack / HyperDX

[What the product does with that table, in his words. Link the page he wants readers to see.]

## Open questions before publishing

- Which schema is safe to show?
- Is there a public dataset or a toy example he would rather use?
- What should stay an internal detail?

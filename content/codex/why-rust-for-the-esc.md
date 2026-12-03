---
title: Why Rust for the ESC
category: Field Notes
date: 2026-10-05
summary: Notes on writing sensorless field-oriented control for a custom three-phase ESC in Rust on an ARM Cortex-M33.
---

> **Sample entry.** Based on the About section of this site. Replace it with your own notes.

## The project

The racing drone I'm building from scratch needs its own ESC: three phases, 25 kHz,
20 A, running **sensorless field-oriented control** on an ARM Cortex-M33.

## Why Rust

I wanted to deepen my low-level systems programming with a language that enforces
safe memory management. On a motor controller, a bad pointer isn't a crash report,
it's a shorted phase.

## What I'm watching for

1. Interrupt latency at 25 kHz.
2. How much the borrow checker fights shared state between the ISR and the control loop.
3. Whether the safety pays for itself the first time something goes wrong.

---
title: Why Rust for the ESC
category: Field Notes
date: 2026-10-05
summary: Notes on writing sensorless field-oriented control for a custom three-phase ESC in Rust on an ARM Cortex-M33.
---

> **Sample entry.** Based on the About section of this site and the resume. Replace it with your own notes.

## The project

The racing drone I'm building from scratch needs its own ESC: three phases, 25 kHz,
20 A, running **sensorless field-oriented control** on an ARM Cortex-M33.

## Why Rust

I wanted to deepen my low-level systems programming with a language that enforces
safe memory management. On a motor controller, a bad pointer isn't a crash report,
it's a shorted phase.

## Keeping the loop fast

The rotor position comes from a **back-EMF state observer**, so there are no hall
sensors to read. The phase-current ADCs are triggered on every PWM underflow, and PIO
DREQs sample all three legs over DMA, so the control loop never waits on an interrupt.

It runs in **under 9 µs** against a **40 µs** budget.

## Still to find out

1. How much the borrow checker fights shared state between the DMA buffers and the loop.
2. Whether the safety pays for itself the first time something goes wrong.

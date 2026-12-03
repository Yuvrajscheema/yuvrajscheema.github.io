---
title: Dead MISO Lines
category: Debug Logs
date: 2026-11-20
summary: Bringing up a new rigid-flex IMU board where every MISO line was flat, and the FPGA pins that turned out to be holding the slave selects low.
---

> **Sample entry.** Written from the portfolio's existing notes to show how the Codex looks. Replace it with your own write-up.

## The symptom

The new IMU boards came back from fab and none of them answered over SPI. On the
oscilloscope the clock and MOSI looked fine, but **MISO never moved**.

## What it actually was

The VHDL had been updated for the new board (an extra SPI word delay and a revised
clock rate), so the first suspect was the gateware. It wasn't. Unconstrained pins on
the FPGA were **holding SS2 and SS3 low**, so more than one device was selected at
once and the bus was fighting itself.

## The fix

Cutting those pins brought every board to life. The lasting lesson:

- Constrain every pin, even the ones you "don't use".
- Probe the chip selects first, not last.
- A testbench that validates timing doesn't validate the board it's soldered to.

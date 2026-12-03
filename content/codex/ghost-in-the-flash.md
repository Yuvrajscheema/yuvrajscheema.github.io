---
title: Ghost in the Flash
category: Debug Logs
date: 2025-08-01
summary: Days before robot summer the robot started crashing at random. The stack traces pointed at PWM calls on pins the ESP32 wires straight to flash.
image: /projects/robot.webp
---

> **Sample entry.** Written from the engineering stories in the resume. Replace it with your own write-up.

## The symptom

A few days before the competition, the robot began crashing at random: while driving,
while moving the arm, while closing the claw. Nothing in common except that it died.

## Finding the pattern

We ran it to failure again and again and kept every stack trace. A pattern came out of
the pile: almost all of them ended in a PWM `ledc` call on the same few pins.

The ESP32 datasheet explained why. Those pins are **tied directly to the flash chip**.
Every time we drove PWM on them, the robot was corrupting its own memory while it ran.

## The fix

On competition day we cut the traces and hand-rewired the board to other pins. The
crashes stopped, and we took first place.

## What I check now

- Read the pin table for strapping and flash pins before the first schematic, not after.
- Keep the stack traces. One crash is noise; thirty is a pattern.

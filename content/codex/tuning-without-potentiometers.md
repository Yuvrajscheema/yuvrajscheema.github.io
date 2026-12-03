---
title: Tuning Without Potentiometers
category: Build Logs
date: 2025-08-10
summary: Why I wrote WIFITuner on a ferry during robot summer, and how a browser-based PID tuner ended up on almost every team's robot.
image: /projects/robot.webp
---

> **Sample entry.** Written from the Untitled Spacecraft write-up to show how the Codex looks. Replace it with your own.

## The problem

For tuning, our professor recommended potentiometers. That lacked the precision and the
data collection I wanted: you turn a knob, the robot behaves differently, and you have
no record of what changed.

## The tool

So on the ferry I wrote **WIFITuner**: the ESP32 serves a page, you change PID gains
from the browser, and it plots target vs actual values in real time so you can watch
the robot's behaviour as you tune.

```cpp
// Gains live in shared state; the web handler writes, the control task reads.
struct Gains { float kp, ki, kd; };
std::atomic<Gains*> active_gains;
```

## What happened next

I open sourced it to the class. A week later almost every team was using it.
[Source on GitHub](https://github.com/Yuvrajscheema/wifiTuning).

---
title: Robot Sound Design
icon: /media/images/projects/sound-design/icon.svg
background: /media/images/projects/sound-design/synth.jpg
url: https://timbre.jessseee.nl/synth
---

## Introduction

For my master’s thesis in Interaction Technology at the University of Twente, I built a synthesiser for designing robot sounds. One of the tasks was to come up with a sound a robot could use to ask someone to let it pass. Would you give a small cleaning robot in your kitchen the same sound as a delivery robot on a busy pavement?

My thesis, _Interactive Sound Design Guided by Timbre Descriptors_, explored how people could adjust a sound using words they’d use to describe it, like _bright_, _resonant_ or _rough_.

## Listening to differences

I asked listeners to compare sounds with each other. Picking the brighter of two beeps doesn’t require anyone to decide what a seven out of ten for brightness sounds like.

### The listening task

I built [TimbreSynth](https://github.com/Jessseee/timbre-synth) with [Tone.js](https://tonejs.github.io/) to generate sounds in the browser and let listeners rank them. In the task below, listeners could play two reference sounds, one bright and one dull, then replay the eight clips on the right and drag them into order.

![TimbreSynth listening task with reference sounds and eight clips to rank from bright to dull](/media/images/projects/sound-design/annotator.png)

## Turning rankings into controls

Each listener heard a small selection of sounds. Some clips appeared in several sets, so I could use those overlaps to work out how the sounds ranked across the whole collection. I used a Plackett–Luce model to give each sound a score for brightness, resonance and roughness.

### Mapping scores to settings

The synthesiser had four controls for harmonics, vibrato speed, vibrato depth and release time. I wanted someone to be able to make a sound rougher without having to figure out which of those knobs to turn. I used partial least squares regression to estimate the four settings from the three scores.

## Designing a robot signal

![TimbreSynth showing four synthesiser controls and three timbre sliders beside a sequencer with two notes selected](/media/images/projects/sound-design/synthesiser.png)

[Try the synthesiser](https://timbre.jessseee.nl/synth) and write a short melody for the cleaning robot. Keep the notes the same and turn up the brightness. Listen for the point where a polite request starts to sound like a warning.

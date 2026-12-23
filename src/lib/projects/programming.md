---
title: Programming Projects
icon: /media/images/projects/programming/icon.svg
background: /media/images/projects/programming/code.jpg
---

## Introduction

When I want to learn a new programming language in my free time, I like to pick something I can build with it. For Rust, I wanted to get an old game running. That gave me a fairly good idea of what to work on next whenever I sat down to write some code.

Sometimes it works the other way round. I’ll have an idea for a game or get tired of editing the same CSV file by hand, and only find out what I need to learn once I’ve started.

## A CHIP-8 interpreter in Rust

I picked [CHIP-8](https://github.com/Jessseee/chip-8) because it has a small instruction set. I could work through it one instruction at a time, figuring out how to read a couple of bytes from memory in Rust, work out what they meant and update the display.

### Platform quirks and tests

One thing I hadn’t accounted for was that two games could expect the same instruction to do different things. My interpreter supports the original CHIP-8, SUPER-CHIP and XO-CHIP, each with its own quirks.

I used the [CHIP-8 database](https://github.com/chip-8/chip-8-database/) to look up which behaviour a game expects. I also automated the quirks test from [Tim Franssen’s test suite](https://github.com/Timendus/chip8-test-suite) so I could check whether a fix for one platform broke another.

## PkmnGuessr

I also like using my hobbies as an excuse to try something out. I’m quite fond of Pokémon, so I built a guessing game inspired by [Squirdle](https://squirdle.fireblend.com/).

In [PkmnGuessr](https://pkmnguessr.jessseee.com/), each guess tells you how your pick compares to a mystery Pokémon in terms of generation, types, height, weight and shape. I built [the game](https://github.com/Jessseee/pkmnguessr) with SvelteKit, using data and sprites from [PokéAPI](https://pokeapi.co/).

![PkmnGuessr clues for three guesses ending with the correct answer, Tapu Koko](/media/images/projects/pokemon/guessr-round.png)

### Search filters

Say I’ve figured out that I’m looking for a Water Pokémon introduced after the first generation. I know quite a bit about it at this point, but I still might not have a name to type into the search box.

That gave me a reason to write a small query parser. Type `type=water gen>1` and it picks out the two filters. Anything left over is part of the name, so I can narrow down the list as I think of possible answers.

## PkmnSlicer

Collecting Pokémon cards gave me a very different programming problem. I’d seen [Michi’s binder artwork](https://www.instagram.com/peeplop/) and [faithlovesfish’s Binder Slicer](https://faithlovesfish.com/binder-slicer/) and wanted to spread a single illustration across a page of card pockets.

It sounds like a matter of cutting an image into nine equal pieces. Then there’s the strip of plastic between each pair of pockets. If you follow the shoreline across the page below, you can see where those gaps matter.

![PkmnSlicer showing Piplup artwork across a three-by-three binder grid with an empty centre pocket and a print preview](/media/images/projects/pokemon/slicer-preview.png)

### Local PDF generation

With [PkmnSlicer](https://pkmnslicer.jessseee.com/), I had to work out how to get from pixels on a screen to a piece of paper that fits in a binder. When aligning the artwork, [the editor](https://github.com/Jessseee/pkmnslicer) accounts for the seams between pockets as it calculates where to crop each insert.

You can position the artwork, leave a pocket empty for a card and preview the result before exporting a PDF with cutting guides. The browser does all the image processing and generates the PDF, so the artwork stays on your device.

## Removing objects by name

For another image processing project, I wanted to see how much of the editing I could leave to a computer. Could I remove the parked vehicles from a street in Paris just by naming them?

I wrote a [Python package](https://github.com/Jessseee/semantic-object-removal) that takes an image and a list of labels. For this photo I used `car`, `minibike` and `van`.

:::grid
![Original photograph of a Paris street lined with parked vehicles](/media/images/projects/programming/paris.jpg)

![The same street after the model filled in the areas occupied by vehicles](/media/images/projects/programming/paris-inpainted.png)
:::

### Segmentation and inpainting

The part I wanted to figure out was how to get two existing models to work together. I used MaskFormer to find the pixels that matched any of the labels and combined them into a single mask. That mask told LaMa exactly where to fill in the gaps using the surrounding pavement, buildings and road.

I added a directory option to the [command-line tool](https://github.com/Jessseee/semantic-object-removal#usage) so I could try the same labels on a whole folder of photos in one go.

## Importing bank statements

The CSV file I kept editing was my bank statement. ING put the amount in one column and whether the money went in or out in another. [Actual Budget](https://actualbudget.org/) expected a minus sign on outgoing payments.

I wrote [Actual Importer](https://github.com/Jessseee/actual-importer), a small web app that converted the amounts for me. That saved me the manual edits, but I still had to run every statement through my own app before importing it into Actual.

### Contributing to Actual

By then I knew how to handle ING’s format. What I still had to learn was how someone else’s importer worked and where my change would fit.

I added an option to choose which column tells Actual whether the money went in or out. The maintainers [merged my contribution](https://github.com/actualbudget/actual/pull/1788) in November 2023. I could finally import my statements straight into Actual and stop using the app I’d built.

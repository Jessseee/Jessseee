---
title: Programming Projects
icon: /media/images/projects/programming/icon.svg
background: /media/images/projects/programming/code.jpg
---

<script>
  import RepositoryHeading from '../components/RepositoryHeading.svelte';
</script>

## Introduction

I find it easier to learn a programming language when I have something in mind that I’d like to make. When I started learning Rust, that was getting a game to run. Other projects started much closer to home, with a page in my Pokémon card binder or a bank statement I was tired of editing by hand.

<RepositoryHeading title="A CHIP-8 interpreter in Rust" repo="chip-8" />

I wanted to get more comfortable with Rust, and writing a CHIP-8 interpreter gave me a way to see my progress on screen. CHIP-8 is a small programming language originally used to write games. It has few enough instructions that I could work through them one at a time.

The interpreter reads two bytes from memory and works out which instruction the game wants it to execute. For a drawing instruction, for instance, it needs to find the sprite in memory, read its coordinates and flip the corresponding pixels on the display. Drawing the same sprite twice in the same place makes it disappear again.

<figure class="mx-0">
  <div class="overflow-hidden rounded-[0.8em] border-2 border-solid border-black">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="/projects/programming/dino-run.png" />
      <img
        class="block w-full h-auto grayscale contrast-[500%] invert [image-rendering:pixelated]"
        src="/media/images/projects/programming/dino-run.gif"
        alt="A pixel dinosaur jumping over an obstacle in Dino Run on CHIP-8"
        width="128"
        height="64"
      />
    </picture>
  </div>
  <figcaption class="mt-2 text-center text-sm italic">
    Dino Run by Andrezinrc. Gameplay from the <a href="https://github.com/JohnEarnest/chip8Archive/blob/HEAD/src/dinorun/screenshot.gif">CHIP-8 Archive</a>.
  </figcaption>
</figure>

### Platform quirks and tests

One thing I hadn’t accounted for was that two games could expect the same instruction to do different things. What happens when you draw a sprite that extends past the right edge of the screen? Some games expect the rest of the sprite to appear on the left. Others expect it to be cut off.

My interpreter supports CHIP-8, SUPER-CHIP and XO-CHIP. I used the [CHIP-8 database](https://github.com/chip-8/chip-8-database/) to look up which behaviour a game expects. To check that a change for one platform didn’t break another, I [automated the quirks test](https://github.com/Jessseee/chip-8/blob/HEAD/tests/quirks.rs) from [Tim Franssen’s test suite](https://github.com/Timendus/chip8-test-suite). The test program displays its results on screen, so my Rust tests can compare the pixels it draws with the expected output.

<RepositoryHeading title="PkmnGuessr" repo="pkmnguessr" />

I liked the idea behind [Squirdle](https://squirdle.fireblend.com/), a game where you try to identify a mystery Pokémon, but I found the interface awkward to use, especially on my phone. I built [PkmnGuessr](https://pkmnguessr.jessseee.com/) to try out my own layout and make it easier to search for Pokémon using the clues I’d already collected.

You can play the daily puzzle or start a new round in free play. Each guess adds a row to the board so you can compare generation, types, height, weight and body shape across guesses.

I built the game with SvelteKit and used [PokéAPI](https://pokeapi.co/) for the data and sprites. I compile the data ahead of time so the game can look up those details without making a request to PokéAPI for every guess.

![PkmnGuessr clues for three guesses ending with the correct answer, Tapu Koko](/media/images/projects/pokemon/guessr-round.png)

### Search filters

In the round above, my second guess was Primarina. The green squares tell me I’ve got the generation and height right. I also know the mystery Pokémon’s second type is Fairy and that it weighs less than Primarina. At that point I know quite a bit about the Pokémon, even if I can’t think of its name.

I wrote a small query parser so I could use those clues directly in the search box. Typing `gen=7 type2=fairy weight<44` gives me a shortlist. If a name starts to come to mind, I can add a few letters to the same query. The parser picks out the filters and uses the remaining text to search by name.

<RepositoryHeading title="PkmnSlicer" repo="pkmnslicer" />

I collect Pokémon cards, and I liked the way [Michi](https://www.instagram.com/peeplop/) used illustrations to tie a whole binder page together. I tried [faithlovesfish’s Binder Slicer](https://faithlovesfish.com/binder-slicer/) to make my own inserts, but I could only upload one image at a time. The PDFs also left a lot of space on the page where I could have fitted more inserts.

I built [PkmnSlicer](https://pkmnslicer.jessseee.com/) so I could prepare several binder pages in one go. I can load multiple illustrations, choose which pockets to leave free for cards on each page and print everything in a single PDF.

In the example below, I’ve left the centre pocket free for a card. The eight inserts around it have to line up to form a single scene. You can see the problem with simply dividing the image into nine equal pieces if you follow the shoreline across the page. Every strip of plastic between two pockets pushes the next piece a little further away.

![PkmnSlicer showing Piplup artwork across a three-by-three binder grid with an empty centre pocket and a print preview](/media/images/projects/pokemon/slicer-preview.png)

### Local PDF generation

I had to account for two different kinds of spacing. In the binder, the plastic seams hide part of the picture. When you turn on alignment, the editor skips over those strips of artwork as it crops each insert. That keeps the shoreline in the right place on either side of a seam.

On paper, the gaps are there to give you room to cut. To make better use of each sheet, I wrote a layout algorithm that groups the inserts from all the illustrations together. It places double-width inserts first, then fills the space left in each row with single inserts. That way, a spare spot on the first sheet can hold a piece from the next illustration.

You can preview the sheets before exporting a PDF with cutting guides. The browser handles the cropping and generates the PDF, so the artwork stays on your device.

<RepositoryHeading title="Removing objects by name" repo="semantic-object-removal" />

For an advanced machine learning course, I built a tool to remove objects from photos by name. I took inspiration from [Inpaint Anything](https://github.com/geekyutao/Inpaint-Anything) and wanted to see how far I could get without having to mark the objects by hand.

In the Paris street scene below, the cars nearest the camera take up far more of the picture than the ones further down the road. I wanted the label `car` to pick out all of them.

I wrote a Python package called `semremover` that takes a photo and a list of labels. For this example I added `minibike` and `van` to remove the other parked vehicles as well.

:::grid
![Original photograph of a Paris street lined with parked vehicles](/media/images/projects/programming/paris.jpg)

![The same street after the model filled in the areas occupied by vehicles](/media/images/projects/programming/paris-inpainted.png)
:::

### Segmentation and inpainting

I split the job between two models. MaskFormer assigns a label to each pixel in the photo, a process called semantic segmentation. My code combines all the pixels labelled as cars, minibikes or vans into a single black-and-white image called a mask.

The mask tells the second model, LaMa, where to paint. LaMa uses the surrounding image to fill those areas in, a technique called inpainting. The stretch of pavement that appears behind the cars is a prediction of what might be there.

Once I could describe an edit with a list of labels, I could reuse it across photos. The [command-line tool](https://github.com/Jessseee/semantic-object-removal#usage) accepts a directory as well as a single file, so I can apply the same edit to a whole folder in one go.

<RepositoryHeading title="Importing bank statements" repo="actual-importer" />

Every time I imported my ING bank statements into [Actual Budget](https://actualbudget.org/), I had to edit the CSV first. Take a €20 payment and a €20 refund, for example. Both would show up as positive amounts in the same column. ING used a separate column to tell me which way the money went. Actual expected the payment to have a minus sign.

I built Actual Importer, a small web app that read both columns, applied the correct sign and imported the transactions into my Actual server. It saved me the manual edits, but I still had to keep a separate app running just to import a file.

### Contributing to Actual

I found [another report of the same problem](https://github.com/actualbudget/actual/issues/805) and decided to tackle it in Actual’s own CSV importer. The interesting part was making the change useful to people whose banks used different column names or different words for outgoing payments.

I added an *In/Out* option to the import screen. You choose the column that records the direction of the transaction and enter the value your bank uses for money going out. Actual then knows which amounts to make negative.

The maintainers [merged my contribution](https://github.com/actualbudget/actual/pull/1788) in November 2023. I could finally import my statements straight into Actual and retire my own importer.

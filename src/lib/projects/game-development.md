---
title: Game Development
icon: /media/images/projects/game-development/controller.svg
background: /media/images/projects/game-development/gaming.jpg
---

## Introduction

During my Creative Technology studies, I started making 3D games in Unity. I’ve worked in pairs and in teams of up to ten people, with roles ranging from prototyping gameplay to leading development for a virtual reality (VR) project.

## Gameplay and interaction

### Into The Forest

I like to try out ideas in small, playable prototypes. For _Into The Forest_, a classmate and I started with two cubes in Unity. One was the player and the other was a character you could talk to. Pick a particular line of dialogue and you’d push the other cube off the edge of the platform.

We used [Yarn Spinner](https://yarnspinner.dev/) to write branching conversations, keep track of player choices and call functions in Unity from the dialogue. That let us test how a conversation could change what happened in the scene long before we had a forest full of talking animals.

![Testing dialogue between two cubes in the Unity prototype](/media/images/projects/into-the-forest/prototype.mp4)

![A conversation with a crow in Into The Forest](/media/images/projects/into-the-forest/crow.mp4)

### Paint ’n Click

I’ve also experimented with procedural level generation and computer vision. In [Paint ’n Click](https://github.com/JonaMata/Paint-n-Click), a puzzle game I made with [@JonaMata](https://github.com/JonaMata), players explore a maze and unlock doors by drawing the answers to riddles on paper.

We generated each maze using a depth-first search, then used A\* pathfinding to make sure every route to the exit had at least one locked door. To recognise the drawings, we trained a TensorFlow classifier on sketches from Google’s [Quick, Draw! dataset](https://www.tensorflow.org/datasets/catalog/quickdraw_bitmap). We used OpenCV to convert the webcam feed into 28 × 28 pixel greyscale images to match the training data.

:::grid(class="items-center")
![Exploring a procedurally generated maze in Paint ’n Click](/media/images/projects/paint-n-click/overview.gif)

![Paint ’n Click recognising a drawing of a cat](/media/images/projects/paint-n-click/cat.gif)
:::

## Virtual reality

### Fish Out of Water

I led VR development on a team of ten for [Fish Out of Water](https://github.com/Jessseee/Fish-Out-of-Water), an interactive visualisation of water pollution data. We built a lakeside campsite in Unity where the amount of rubbish floating in the water changes as you explore the data.

![Exploring the lakeside campsite in Fish Out of Water](/media/images/projects/fish-out-of-water/reveal.gif)

I implemented the pointer controls using OVRInput. Players could teleport around the campsite, grab objects and filter the data using an information board by the lake. I also created shaders and visual assets and worked on keeping the experience running smoothly on Oculus Go and Gear VR.

:::grid
![Testing pointer controls in a VR prototype](/media/images/projects/fish-out-of-water/all-interactions.gif)

![Filtering pollution data using the campsite information board](/media/images/projects/fish-out-of-water/filter-data.gif)
:::

### Garden of 3D3N

For the 2018 [GOGBOT](https://2018.gogbot.nl) art and technology festival, I helped design and build _Garden of 3D3N_. We mapped out how someone wearing a headset could interact with visitors walking past the installation.

![A visitor assembling a creature in Garden of 3D3N](/media/images/projects/garden-of-3d3n/interaction.gif)

In VR, players grabbed floating DNA fragments and joined them together to give their creature new limbs and other features. Once the player finished, we displayed the creature on a screen and let visitors vote using two physical buttons. If the vote went in its favour, the creature moved to a second screen where it roamed the garden.

![Diagram showing how the VR experience, voting buttons and garden display work together](/media/images/projects/garden-of-3d3n/flowmap.jpg)

---
title: Ecomoni
url: https://ecomoni.nl
---

## Introduction

My work at Ecomoni started with a question I explored during my bachelor’s project. Could a computer pick out the moments when a bird returns to its nestbox to feed its young and identify what it’s carrying in its beak?

Since then, I’ve worked on both ends of that process at Ecomoni. I started out writing software for a camera inside a nestbox. More recently, I’ve been working on how ecologists can find a bird call among weeks of audio recordings from different sites.

## Smart Nestbox

Researchers use cameras inside nestboxes to study what birds feed their young. A camera can record for hours, but the visits researchers want to annotate may take up only a small part of that footage. My first task was to find those visits.

### Detecting feeding visits

[Teresa M. Abaurrea](https://researchportal.helsinki.fi/en/persons/teresa-maria-abaurrea-fernandez-de-arcaya), a doctoral researcher at the University of Helsinki, shared a dataset of annotated video frames with me. Each frame had one of two labels, depending on whether a parent bird was in the nestbox.

:::grid(class="items-center")
![](/media/images/projects/smart-nestbox/provisioning.jpg)
Frame labeled as **provisioning**

![](/media/images/projects/smart-nestbox/not-provisioning.jpg)
Frame labeled as **not-provisioning**
:::

I trained and tested several image classifiers on those frames. By filtering out the frames where the parent was absent, I could narrow the footage down to the parts researchers needed to review.

### Identifying prey

That still left the question of what the bird had brought back. The low-resolution infrared footage made it hard to see fine details, so I trained an object detector to recognise four broad categories of prey.

:::grid(class="items-center")
![](/media/images/projects/smart-nestbox/prey-moth.jpg)
Prey detected as **Moth**

![](/media/images/projects/smart-nestbox/prey-caterpillar.jpg)
Prey detected as **Caterpillar**

![](/media/images/projects/smart-nestbox/prey-spider.jpg)
Prey detected as **Spider**

![](/media/images/projects/smart-nestbox/prey-other.jpg)
Prey detected as **Other**
:::

I described both steps in my [bachelor’s thesis on the Smart Nestbox](https://purl.utwente.nl/essays/91875).

## From research to Ecomoni

After graduating, I continued working with [Jacob Kamminga](https://www.linkedin.com/in/kammingajacob/) on research tools for ecologists. Jacob went on to found Ecomoni with [Peter Hoekstra](https://www.linkedin.com/in/peterhoekstra/) and [Jeroen Vonk](https://www.linkedin.com/in/sparkline/). Ecomoni helps organisations set up and manage ecological monitoring, from surveys for construction and insulation projects to long-term biodiversity archives.

For my thesis, I’d worked with footage that researchers had already recorded. At Ecomoni, [Max Lievense](https://www.linkedin.com/in/maxlievense/) and I got to work on the device that would record those visits in the first place.

## The Nestmoni

Our first hardware product, the Nestmoni, is a cloud-connected device that processes data at the nestbox. When a parent arrives to feed its young, the Nestmoni records a short video. The system then identifies and reports the prey the bird brought back. Together, these observations help ecologists study which species the birds feed on and what that tells us about local biodiversity.

:::center
![A Great Tit checking out a Nestmoni](/media/images/projects/ecomoni/nestmoni.gif)
A Great Tit checking out a Nestmoni.
:::

I wrote Python for the Raspberry Pi inside the Nestmoni and helped build the cloud infrastructure that connects the cameras. I also worked on deploying software to the devices and on the machine learning and reporting pipeline that turns the video clips into observations.

## Listening for birds

A nestbox camera gives us a good view of one family of birds. To get an idea of which birds are active in the surrounding area, we can listen for their calls. [Ecomoni’s BKN monitor](https://www.ecomoni.nl/en) uses audio sensors to follow changes in bird activity at a site over time.

For me, that brought up a practical question. If a recording turns up a great tit singing at six in the morning, how do you find the original clip and work out where the microphone was that day?

### Keeping track of sensors

The same recorder can spend a few weeks at one site and then move to another. Looking up its current location would put the earlier recordings in the wrong place.

I’ve been working on FIELD, the application we use to keep track of which devices were out in the field, where they were and when.

### Handling recordings

On the other end, I worked on PERCH, the service that receives recordings from the devices. It keeps track of each file as we process it and makes it available to other applications.

One detail that matters here is the difference between when a sensor made a recording and when it uploaded the file. I worked on filtering recordings by the time they were made, so a search for the dawn chorus can include files that arrived later in the day.

### File browser and take-outs

I added a file browser to FIELD so you can listen to individual recordings while the recorder is still out. If you’re looking for a particular call, you can open the day it was recorded and preview the files around that time.

Once the deployment ends, you can request a take-out to download the original files. PERCH packages them into ZIP archives. For larger surveys, FIELD keeps track of which parts you’ve started downloading so you can pick up where you left off.

:::center
![FIELD showing the audiomoni-01 deployment in Enschede, 30 downloadable recordings, preview links and the option to request a file take-out](/media/images/projects/ecomoni/field-enschede.png)
Ecomoni’s test deployment in Enschede, 11–13 November 2026.
:::

### Finding a species

I also worked on the BIOME API, which lets applications search the results of our automated analyses. For bird calls, that means we can look up what BirdNET detected for a particular recorder and time period, then go back to the audio to listen for ourselves.

One of my recent changes was to include Dutch species names in the results. I used species identifiers from the [Global Biodiversity Information Facility](https://www.gbif.org/) to match the names to the right species. That way, someone reviewing a survey in the Netherlands can see _merel_ alongside _Turdus merula_, the Eurasian blackbird.

:::center
![Sample BIOME result for a Eurasian blackbird with the Dutch name Merel and scientific name Turdus merula](/media/images/projects/ecomoni/biome-example.png)
Selected fields from a BIOME API response.
:::

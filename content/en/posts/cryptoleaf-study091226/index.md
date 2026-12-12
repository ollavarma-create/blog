---
title: When the Hidden Message Refused to Disappear
date: 2026-12-09
draft: false
translationkey: crytpleaf-studyday091226
slug: cryptoleaf-steganography-research
description: How a Windows update and a yellow highlighter sparked a steganography study involving thousands of experiments in collaboration with AI.
tags:
- Cryptoleaf
- Steganography
- Artificial Intelligence
- ChatGPT
- DWT
- QIM
- Research
- Technology
- Software Development
categories:
- engineering
- research
contentType: experimental-research
featured: true
status: active
---

# When the Hidden Message Refused to Disappear – From a Yellow Highlighter to Steganography Research

## It all started with a Windows update

Yesterday, December 8, 2026, I was updating Windows. Since updates sometimes involve a fair amount of waiting, I decided to pass the time by playing around with Cryptoleaf, a steganography application I have been developing, in the Windows environment.

Cryptoleaf allows an encrypted message to be hidden inside an image without its presence being apparent to the naked eye.

A simple question occurred to me: what happens if an image is edited after a message has been hidden in it?

I started with a yellow highlighter. Then I drew lines across the image and added various markings. To my surprise, the message could still be recovered using the password Kerttu.

![Colored lines drawn across the image](encrypted-colorlines.jpg)

*Even from an image this messy, the encrypted message can still be recovered correctly.*

Next, I tried more substantial edits. Using AI, I removed candles from the image and eventually even removed our dog, Kerttu.

![Candle removed from the image](encrypted-candle-removed.jpg)
![Kerttu the dog removed from the image](encryped-dog-ai-removed.jpg)

*A candle and eventually the dog were removed using the Windows image editor. The encrypted message can still be recovered!*

The message survived.

Yet some seemingly much less significant modifications, such as adjusting the brightness or rotating the image, prevented the message from being recovered.

Why?

That question sparked a research project whose eventual scope I could not have imagined at the time.

## When experimentation turns into research

Casual experiments are a good way to discover interesting phenomena, but they alone are not enough to support far-reaching conclusions.

Together with ChatGPT, I began designing systematic experiments. We kept the source image, hidden message, software version, and research environment constant. We changed one property at a time and recorded the results for subsequent analysis.

Each experiment raised new questions that guided the design of the next series of tests.

Throughout the study, no changes were made to Cryptoleaf's production code. The goal was to understand how the existing algorithm worked before attempting to improve it.

## The extent of damage does not tell the whole story

The first significant finding concerned how damage was distributed across the image.

When randomly selected 32 × 32 pixel blocks were overwritten with black, the estimated threshold for 50% message recovery was approximately 13.78% of the image area.

When individual randomly selected pixels were overwritten instead, the corresponding threshold was only about 2.18%.

![Message recovery as random pixel and block damage increases](01-damage-thresholds.svg)

*Figure 1. Comparison of damage caused by black 32 × 32 pixel blocks and individual pixels. RD50 denotes the estimated damage coverage at which message recovery succeeds in 50% of trials in this study.*

How can small, almost imperceptible modifications have a greater impact than large black areas?

The explanation lay in the discrete wavelet transform (DWT) used by Cryptoleaf.

The current algorithm stores information in coefficients derived from 4 × 4 pixel regions. Large contiguous areas of damage destroy information locally, whereas scattered pixel damage can affect a much larger number of these coefficients.

![Recovery rates for different damage block sizes](02-spatial-scale.svg)

*Figure 2. The effect of damage block size on recovery at 5%, 10%, and 15% coverage. A particularly pronounced transition occurs between 2 × 2 and 4 × 4 pixel blocks.*

The study also revealed that shifting a damage pattern by just one or two pixels relative to this grid could completely change the outcome.

![Effect of damage pattern alignment relative to the Haar transform grid](03-grid-phase.svg)

*Figure 3. Shifting identical 4 × 4 pixel damage masks relative to the LL2 grid of the Haar transform. At 10% coverage, all 30 grid-aligned trials succeeded, whereas none of the 270 trials succeeded when the mask was shifted along both the horizontal and vertical axes.*

The visual quality of an image and the preservation of information hidden within it are therefore two different things.

### The color of the damage matters, too

Next, we investigated whether message recovery would change if exactly the same pixels were overwritten with different shades of gray. The results were surprising: at 2.5% pixel coverage, overwriting with black allowed recovery in only one out of 30 trials, while gray level 64 allowed recovery in all 30 trials.

![Recovery rates for random pixel damage at different gray levels](04-pixel-fill.svg)

*Figure 4. Message recovery at different gray levels and damage coverage levels. At each coverage level, identical masks were used to compare different shades of gray.*

What matters, then, is not simply the magnitude of the change caused by the damage, but also how that change affects the quantization of the coefficients carrying the information.

## Changing the brightness revealed a mathematical phenomenon

One of the most fascinating stages of the study involved adjusting the brightness of the entire image.

Cryptoleaf uses a method called QIM (Quantization Index Modulation) to store information. In simplified terms, information is embedded by modifying coefficients so that their quantized values represent zeros or ones.

Based on the algorithm, we were able to predict that changing the brightness could produce a periodic effect.

And that is exactly what happened.

When the brightness was increased by eight gray levels, all 2,088 packet bits read after majority voting were inverted.

When the brightness was increased by 16 levels, the original message could be recovered again.

The message was also recoverable after a brightness increase of 32 levels.

Rather than a simple, gradual destruction of information, we were observing the mathematically predictable periodic behavior of the quantization lattice.

In a real image, the phenomenon is complicated by factors such as pixel value clipping and color transformations. Nevertheless, the measurements clearly exhibited the behavior predicted by theory.

![Periodicity of bit errors and message recovery under brightness changes](05-offset-phase.svg)

*Figure 5. The effect of brightness changes on bit errors and message recovery. In the ideal case, quantization parity flips at intervals of eight gray levels and returns to its original parity every 16 levels. Clipping makes the observed response asymmetric.*

## Has the information disappeared, or can we simply no longer find it?

The investigation of geometric transformations produced perhaps the most significant finding of the entire research day.

The current version of Cryptoleaf was unable to recover the message even when the test image was rotated by just a quarter of a degree.

But what happens if we rotate the image back?

We examined 40 different nonzero rotation angles between −5 and +5 degrees. Normal decoding failed in every case.

When the known inverse rotation was applied to the image, the message was recovered in all 40 cases.

Similar results were obtained with pixel shifts, aspect ratio changes, and mirroring.

There were 121 geometric test cases in total. The current decoder succeeded in 21 of them, but when the original geometric transformation was known and corrected, the number of successful recoveries rose to 117.

![Recovery from geometric transformations using three decoding approaches](06-geometric-recovery.svg)

*Figure 6. Comparison of the current automatic decoder, decoding with the original image size known, and decoding with the known inverse transformation. The chart illustrates the importance of finding the correct geometric alignment.*

This does not yet mean that the software can automatically identify all these transformations. It does, however, demonstrate that much of the information was still there.

The problem was not that the information had disappeared, but that we could not find it.

## Could existing images be decoded more successfully?

In the final stage of the study, we examined the decoding process itself.

Cryptoleaf stores nine copies of each bit. The current decoder determines the value of a bit by majority voting.

But are all nine votes equally reliable?

We experimented with alternative methods that assign different weights to bit copies according to their estimated reliability.

The results were mixed. In some situations, the new method performed better; in others, it performed worse.

However, by retaining the current method and using alternative methods alongside it, we achieved a considerably better outcome.

| Decoding method | Successful recoveries |
|---|---:|
| Current majority voting | 443/941 |
| Combination of alternative methods | 520/941 |

We recovered messages in 77 cases where the current voting method had failed.

The relative improvement was 17.38% in this dataset. Every successful recovery was verified through AES-GCM authentication and by comparing the recovered message with the original.

![Successful recoveries using alternative decoding methods](07-decoder-comparison.svg)

*Figure 7. Comparison of hard majority voting, soft weighting methods, and alternatives using error correction. Combining all the investigated methods produced the greatest number of verified recoveries.*

The study used the known image size and, where applicable, known geometric corrections. It is therefore not yet a performance evaluation of a new automatic decoder.

What makes this particularly interesting is that the improvement did not require the hidden information to be embedded again.

In the future, it may be possible to recover messages from existing Cryptoleaf images more successfully than before.

## Human–AI collaboration in research

To me, this study is a good example of how generative AI can be used for much more than producing text or writing code.

The starting point was my own curiosity and the observations I made through hands-on experimentation. ChatGPT helped formulate hypotheses, design experiments, write research scripts, analyze measurement data, and interpret the results mathematically.

I ran the experiments in my own research environment and fed the results back for analysis.

It was a continuous feedback loop:

Observation → hypothesis → experiment → measurement → analysis → new hypothesis.

The key was not whether any individual AI response was correct, but the opportunity to develop our understanding step by step, guided by actual measurements.

Eventually, we even had to change how we transferred research data because I reached the file upload limit of my ChatGPT Plus subscription. Automatic ZIP packaging was added to the subsequent research scripts.

Within 24 hours, the original casual experiment had grown into:

- A research dataset containing 6,629 measurement records
- An error analysis of more than 17.6 million QIM bit copies
- Six Python research scripts
- A technical research report in English
- An openly published research dataset, with a complete ZIP archive of approximately 461 megabytes

This did not, however, mean that we had studied 6,629 independent images. The dataset consisted of controlled transformations, repeated trials, and parallel analysis methods.

## What comes next?

Based on the study, I believe that further development of Cryptoleaf should be divided into two separate areas.

Version 0.3.1 could improve the decoder, making the information hidden in existing images more recoverable.

Version 0.4 could focus on improving the embedding method itself, along with quantization methods and error correction.

An important limitation of the study is that we used a single source image and a single 199-byte payload. The results alone do not demonstrate that all images behave in the same way. Broader validation remains future work.

The study also did not investigate whether an external observer could detect the presence of steganographic information.

## Final thoughts

It is interesting to consider how much information around us might remain beyond our ability to interpret, even though the information itself is still there.

During the study, we encountered several situations in which a seemingly lost message was, in fact, still hidden in the image. All we needed was a different way of looking at it.

Perhaps this idea has a broader application: sometimes solving a problem does not require adding more information, but finding a new way to interpret the information that already exists.

And all of this began with a Windows update and a yellow highlighter.

## Explore the research

- [Cryptoleaf on GitHub](https://github.com/ollavarma-create/cryptoleaf)
- [Technical research report in English](https://github.com/ollavarma-create/cryptoleaf/blob/research-robustness-2026-12-09/docs/SPATIAL_DAMAGE_STUDY.md)
- [Research figures](https://github.com/ollavarma-create/cryptoleaf/tree/research-robustness-2026-12-09/docs/figures/robustness-2026-12)
- [Research release and downloadable measurement data](https://github.com/ollavarma-create/cryptoleaf/releases/tag/research-robustness-2026-12-09)

The research was conducted on December 8–9, 2026, in collaboration with ChatGPT.

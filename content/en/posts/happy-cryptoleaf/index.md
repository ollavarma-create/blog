---
title: The Story Between the Frames – From a Greeting Card to Steganography Research
date: 2026-12-07
draft: false
translationkey: happy-cryptoleaf
tags:
- Cryptoleaf
- steganography
- AI
- Kdenlive
- research
categories:
- engineering
- research
contentType: case-study
featured: false
status: active
---

My intention that morning was to make a New Year's greeting card using fireworks photographs I had taken in Hanko, Finland. A few hours later, I had a music video, 26 encrypted narrative fragments, and an experimental dataset on the effects of video compression on steganography.

## Music and two hidden stories

I rediscovered *Happy Holidays*, an English-language song I created on December 20, 2024. The initial letters of its verses spell MERRY CHRISTMAS. Hiding another narrative inside the images seemed a natural extension of that idea. Together with AI, I designed 26 portrait images and a continuous parallel narrative, *The Story Between the Frames*.

Beat analysis indicated approximately 74.14 BPM. I assembled the images in Kdenlive at 720 × 1280 and 25 fps, retaining the original audio. Each image carried a distinct numbered message of at most 199 UTF-8 bytes, embedded using Cryptoleaf's Robust mode.

## The first surprise

I rendered a 166.528-second H.264 video and used FFmpeg to extract one PNG frame from the middle of each scene. All 26 messages appeared to recover correctly. Three subsequent local VP9 transcodes also passed all 26 recovery tests.

![Successful recovery of the final message from a video frame](decode.webp)

## Facebook and the cover control

I uploaded the [Cryptoleaf video to Facebook](https://www.facebook.com/share/v/1HehKsgvRL/) and retrieved distribution versions using yt-dlp.

| Processing | Recovered |
|---|---:|
| Local H.264 (preliminary manual verification) | 26/26 |
| Local VP9 transcodes | 26/26 each |
| Facebook VP9, 720 × 1280 | 12/26 |
| Facebook VP9, 540 × 960 | 0/26 |
| Facebook VP9, 360 × 640 | 0/26 |
| Local PNG downscaled to 540 × 960 and restored | 26/26 |
| Local PNG downscaled to 360 × 640 and restored | 13/26 |

The resizing tests used Lanczos interpolation in both directions. Upscaling Facebook's lower-resolution frames did not restore the messages.

Initially, yt-dlp's estimate suggested comparable bitrates for local and Facebook VP9. FFprobe subsequently reported an actual Facebook video-stream bitrate of 453 kbit/s, whereas the lowest-rate local VP9 file had a container bitrate of 1003 kbit/s. Our original assumption had to be corrected.

I then created a [cover-control video](https://www.facebook.com/share/v/1LX8N6npMF/) by replacing the images in the same Kdenlive project with their unembedded originals, retaining the other settings.

| Metric | Cryptoleaf | Control |
|---|---:|---:|
| H.264 video stream, kbit/s | 3236 | 2821 |
| Facebook VP9 video stream, kbit/s | 453 | 338 |
| Facebook PSNR, dB | 39.009 | 40.283 |
| Facebook SSIM | 0.96870 | 0.97688 |
| Haar HH3 residual energy | 13.045 | 4.779 |

Each Facebook version was compared against its own local H.264 frames. The embedded material exhibited 2.73 times the HH3 residual energy of the control. This is a promising diagnostic observation, not a validated general predictor.

![Control experiment PSNR](psnr-control.webp)

![Control experiment SSIM](ssim-control.webp)

![Haar HH3 residual energy](haar-control.webp)

## What remains unknown?

Facebook's internal processing pipeline is a black box. I also considered whether the platform might add invisible identifiers. The control spectra exhibited similar four-pixel periodicity in both embedded and unembedded material, consistent with ordinary block-based processing. The evidence neither establishes nor excludes watermarking.

![Residual spectra](spectrum.webp)

![Mean residual comparison](residual.webp)

The experiment concerns one matched video pair and one sampled frame per scene. Recovery was checked manually. The results do not establish universal compression robustness or statistical undetectability.

## Divergent thinking in practice

The greatest benefit of AI here was not merely speed. It lowered the cost of exploring unexpected directions. I selected the research direction, performed the experiments and checked the recoveries. AI assisted with imagery, narrative, scripts and interpretation. When the measurements contradicted an assumption, we revised the hypothesis.

AI does not replace empirical reality. It can, however, help us investigate questions that we might otherwise never have had time to ask.

## Try it yourself

- [Research videos on GitHub](https://github.com/ollavarma-create/cryptoleaf/releases/tag/research-video-2026-12-07)
- [Cryptoleaf on GitHub](https://github.com/ollavarma-create/cryptoleaf)
- [Technical research report](https://github.com/ollavarma-create/cryptoleaf/blob/main/docs/VIDEO_ROBUSTNESS_STUDY.md)
- [Research scripts and measurements](https://github.com/ollavarma-create/cryptoleaf/tree/main/benchmarks/video_2026-12-07)

The original, locally rendered video (`Happy-Holidays-Stego.mp4`) is best suited for recovering the complete 26-part narrative. In this experiment, only 12 chapters were recovered from Facebook's 720p version.

Use Cryptoleaf's **Robust mode** and the password **`Hope2027`**. Frame extraction timestamps are provided in the technical research report. The integrity of the downloaded research videos can be verified using the accompanying SHA256 checksums.

The password is intentionally public, allowing anyone to reproduce the experiment and independently evaluate the research findings.

Enjoy your journey into the world between the frames!

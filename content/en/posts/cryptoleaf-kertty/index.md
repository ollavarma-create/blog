---
title: A Touch of Paw Magic – When a Christmas Card Became a Steganography Field Test
date: 2026-12-04
draft: false
translationKey: cryptoleaf-kerttu
description: An AI-generated Christmas card featuring Kerttu, a Christmas poem hidden using Cryptoleaf, and an unexpected discovery about steganography surviving Facebook and WhatsApp image processing.
tags:
- Cryptoleaf
- Steganography
- DWT
- Artificial Intelligence
- ChatGPT
- Christmas
- Facebook
- WhatsApp
- Projects
- Technology
categories:
- engineering
- research
contentType: case-study
featured: false
status: active
---

## It All Started with a Christmas Decoration

This time, the intention was not to develop software, investigate algorithms, or conduct technical experiments. I simply wanted to create a slightly different Christmas card for 2026.

We have a red Christmas candle decoration containing a small festive world beneath a transparent dome. Santa Claus, Christmas trees, presents, and sparkling snow together create a charming miniature Christmas scene.

Looking at the decoration, I had an idea: what if Santa Claus were replaced by Kerttu, our 14-year-old Coton de Tuléar?

I took a few photographs of the decoration and provided them to ChatGPT, together with a photograph of Kerttu. The idea was to preserve the atmosphere of the original decoration while making the miniature world inside it a little more magical.

The first draft was already remarkably successful. Kerttu was sitting in a Santa costume, surrounded by Christmas trees, presents, warm lights, and sparkling snow.

## A Touch of Paw Magic

The image still needed a Christmas greeting. Traditional greetings felt a little too conventional, so I began exploring more personal and playful alternatives together with the AI.

After considering several variations, I settled on the following Finnish rhyme:

*Ripaus tassun taikaa,  
rauhaa Joulun aikaan.*

The greeting was added to the image in elegant golden calligraphy, accompanied by a small golden paw print.

The result was exactly what I had hoped for.

![Original PNG image](alkuperainen.png)
*The Finnish Christmas card without an embedded message. File size: 2.4 MiB.*

We later created a matching Christmas cover image for Kerttu's Facebook page and, at my wife's request, an English-language version of the Christmas card.

![English Christmas card](encrypted-english.png)
*The English Christmas card containing an encrypted message. File size: 2.0 MiB.*

But the story did not end there.

## The Secret Inside the Christmas Card

I have been developing an application called Cryptoleaf, which makes it possible to conceal encrypted messages inside images using steganography.

There is an important distinction between encryption and steganography. Encryption protects the contents of a message, whereas steganography attempts to conceal the very existence of the message.

It occurred to me that Kerttu's Christmas card could contain something invisible to the naked eye.

Why should a Christmas card be limited to the greeting we can actually see?

We created a Christmas poem to be hidden inside the image. One of its verses can be translated as:

*Not every treasure meets the eye,  
nor can love in gift-wrapped boxes lie.*

I embedded the poem into the image using Cryptoleaf and saved the resulting image in JPEG format. I apparently used the application's default JPEG quality setting of 80.

![Kerttu's Christmas card in JPEG format](kertun-joulutervehdys.jpg)
*The Christmas card containing an encrypted greeting. File size: 413.1 KiB.*

The resulting file was considerably smaller than the original, yet the visual differences were difficult to notice.

The encrypted message could still be recovered using Cryptoleaf.

## An Unexpected Field Test

I published the Christmas card on Kerttu's Facebook page, Kerttu Kiti.

My wife downloaded the image from Facebook to her phone and sent it to me through WhatsApp.

![Image received through Facebook and WhatsApp](kerttu-kiti-fb-whatsapp.jpg)

*The image containing an encrypted message after passing through Facebook and WhatsApp. File size: 172.8 KiB.*

The image had therefore travelled through the following processing chain:

1. An original AI-generated PNG image.
2. Embedding the encrypted Christmas poem using Cryptoleaf.
3. Saving the image in JPEG format.
4. Publishing the image on Facebook.
5. Downloading the image from Facebook to a mobile phone.
6. Sending the image through WhatsApp.
7. Opening the received image in Cryptoleaf.

I decided to see whether the encrypted message could still be recovered.

To my surprise, it could.

**The encrypted Christmas poem was still intact.**

This was particularly interesting because one of the objectives of Cryptoleaf's development has been to investigate methods capable of surviving the image recompression performed by social media platforms.

This time, the experiment did not take place in a controlled laboratory environment. It happened during completely ordinary social media use.

## What Happened to the Image?

We compared three image files.

| Image | Resolution | File size |
|---|---|---:|
| Original PNG | 1122 × 1402 | 2,517,167 bytes |
| Cryptoleaf JPEG | 1024 × 1280 | 423,022 bytes |
| Facebook + WhatsApp | 1024 × 1280 | 176,926 bytes |

The JPEG produced by Cryptoleaf was approximately 83.2 percent smaller than the original PNG file.

After passing through Facebook and WhatsApp, the file size was reduced by a further 58.2 percent compared with the JPEG produced by Cryptoleaf.

The final image was only about seven percent of the original file size.

Overall, the file size had decreased by almost 93 percent.

Despite this, the encrypted message could still be recovered.

It is important to note that the difference in file size between PNG and JPEG does not directly represent a corresponding loss of image information. The formats use different compression methods, and the image resolution also changed during the initial processing stage.

## Measuring Image Quality

In addition to visual inspection, we compared the images using two commonly used image quality metrics.

- **PSNR (Peak Signal-to-Noise Ratio)** measures pixel-level differences between images and expresses the result in decibels.
- **SSIM (Structural Similarity Index Measure)** evaluates the structural similarity between images.

For the measurements, the original PNG image was resized to match the JPEG resolution using Lanczos resampling.

The results were as follows:

| Comparison | PSNR | SSIM (RGB) |
|---|---:|---:|
| Original – Cryptoleaf | 33.57 dB | 0.89736 |
| Cryptoleaf – Facebook and WhatsApp | 31.29 dB | 0.92091 |
| Original – final image | 30.31 dB | 0.86872 |

### Visualising Pixel Differences

Although the differences between the original image and the image processed by Cryptoleaf are difficult to detect with the naked eye, they can be visualised using difference images.

The original image was first resized to match the resolution of the processed image. The absolute differences between corresponding pixel values were then calculated for each RGB colour channel. These differences were amplified by factors of 10 and 50 to make even small changes visible.

![10x amplified difference image](cryptoleaf_difference_10x.png)
*Pixel differences between the original image and the image processed by Cryptoleaf, amplified by a factor of 10.*

![50x amplified difference image](cryptoleaf_difference_50x.png)
*Pixel differences between the same images, amplified by a factor of 50. Strong amplification makes even minor pixel differences visible.*

The difference images reveal changes throughout the image, both in relatively uniform areas of colour and in regions containing fine details.

It is important to understand, however, that these difference images do not directly reveal the locations of the hidden message. They show the combined pixel-level effects of image resizing, JPEG compression, and steganographic embedding.

To isolate the changes introduced specifically by steganographic embedding, an additional reference image processed using identical settings, but without an embedded message, would be required.

The measurements confirm that the image changed at the pixel level during the processing chain. The original file was not simply transferred unchanged from one platform to another.

Nevertheless, the hidden message survived.

These measurements reflect the combined effects of resizing, JPEG compression, steganographic embedding, and social media image processing.

The individual effects of Facebook and WhatsApp were not measured separately.

The results should therefore not be interpreted as measurements of the distortion introduced solely by Cryptoleaf's embedding algorithm.

## Why Is This Interesting?

One of the challenges of digital steganography is preserving hidden information when an image is modified.

Social media platforms, in particular, may resize images, recompress them, and remove metadata.

Traditional, simple pixel-based steganographic techniques, such as least significant bit (LSB) manipulation, are often vulnerable to such processing.

During the development of Cryptoleaf, I have been investigating various techniques, including methods based on the Discrete Wavelet Transform (DWT), with the objective of improving the robustness of hidden information.

The successful journey of Kerttu's Christmas card through Facebook and WhatsApp is an encouraging real-world observation.

A single successful experiment does not establish that the method will work with every image, compression setting, or social media platform.

However, it demonstrates that, in this particular real-world scenario, the hidden encrypted message survived the entire processing chain.

This provides a useful starting point for further systematic testing.

## From Christmas Card to Research Material

My original intention was simply to create a Christmas card.

What emerged was a personal AI-assisted Christmas greeting, a practical demonstration of Cryptoleaf, and an unexpected new steganography test image.

Future experiments could investigate:

- The effect of JPEG quality settings between 80 and 100 on message robustness.
- The individual effects of Facebook and WhatsApp image processing.
- Multiple consecutive recompression cycles.
- The relationship between message length, embedding strength, and robustness.
- The effects of resizing and cropping.

Sometimes the most interesting technical discoveries happen when we are not deliberately looking for them.

In this case, all it took was a Christmas decoration, a little dog, artificial intelligence, some software development, and a touch of Christmas magic.

---

*Not everything is visible at first glance. Sometimes even a Christmas card holds a little secret.*

**A touch of paw magic,  
peace at Christmastime.**

🐾 Kerttu, Christmas 2026

### Can You Discover Kerttu's Christmas Secret?

The Christmas card contains more than just the visible Christmas greeting. If you like, you can try recovering the hidden message yourself using Cryptoleaf.

**Hint:** the password is my first name.

- [Cryptoleaf – from scepticism to experimental research (in Finnish)](https://ollavarma-create.github.io/blog/fi/posts/cryptoleaf-kehitys/)
- [Cryptoleaf – Windows and Linux application, including source code](https://github.com/ollavarma-create/cryptoleaf)
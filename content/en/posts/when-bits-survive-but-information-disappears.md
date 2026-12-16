---
title: "When Bits Survive but Information Disappears – The Fragility of Digital Memory"
date: 2026-12-15T20:13:00+02:00
draft: false
categories: ["history", "engineering"]
contentType: "essay"
status: "active"
translationKey: digital-memory-fragility
slug: when-bits-survive-but-information-disappears
description: "A personal journey from 1980s home computers to encrypted archives and AI, with practical principles for long-term digital preservation."
tags: ["Digital Preservation", "Cybersecurity", "Technology History", "Cryptoleaf", "Artificial Intelligence", "Archiving"]
---

*Reflections on long-term digital preservation, the paradoxes of encryption and technological dependencies.*

## Revisiting my digital past

In my earlier article, [From Packet Radio to Generative AI (Finnish)](https://ollavarma-create.github.io/blog/fi/posts/pakettiradiosta-generatiiviseen-tekoalyyn/), I reflected on more than four decades of working with information technology. In December 2026 I continued exploring my archives, finding spreadsheets from 1992, police IT training plans, equipment inventories, network diagrams, Y2K documentation and international IT presentations.

Some documents opened almost effortlessly; others required more work. During various house moves, I had discarded numerous CD-ROMs and other storage media, probably losing a significant portion of my professional history. The most intriguing discovery, however, was that some information had disappeared even though the files themselves still existed.

## The first computers

The Pieksämäki amateur radio club, OH4AB, had an Apple II with a green monochrome CRT display. I remember playing a game involving a hunt for Hitler. Game was Castle Wolfenstein and you may play it here [Castle Wolfenstein](https://www.virtualapple.org/castlewolfensteindisk.html). Gradually, I became interested in programming as well.

{{< figure src="/blog/images/digital-preservation/apple-ii.webp" alt="Apple II with two Disk II floppy drives" caption="Apple II at the Salo Electronics Museum, photographed in 2023. This is not necessarily the actual computer used at the radio club." >}}

My first personal computer was a Sinclair ZX Spectrum. Of its games, Hungry Horace is particularly memorable. The Commodore 64 followed, along with many subsequent generations of computers.

{{< figure src="/blog/images/digital-preservation/zx81.webp" alt="Original Sinclair ZX81 packaging" caption="Packaging of the Sinclair ZX81, the Spectrum's predecessor, photographed at the Salo Electronics Museum in 2023. My own first computer was a ZX Spectrum." >}}

{{< figure src="/blog/images/digital-preservation/ram-en.svg" alt="Memory capacities of selected computer configurations on a logarithmic scale" caption="Illustrative configurations, not a personal equipment inventory. Growing capacity does not guarantee preservation." >}}

Museums preserve physical objects. But how much of the software and writing produced by the earliest home computer users still exists? Preserving a device and preserving the information created with it are two different things.

{{< figure src="/blog/images/digital-preservation/radio-1992.webp" alt="Amateur radio station with a Pakratt data controller and computer in 1992" caption="My amateur radio station in 1992, where analogue radio technology met digital communications." >}}

## When the computer crashed

In the early 1990s I worked in police IT. We migrated from a VTAM terminal environment to PC-based systems. I built diskless, network-booted workstations. Official documents were written using the Finnish TEKO word processor; the wording had to withstand even a deliberately adversarial reading.

One morning I arrived at work to find around a hundred police officers twiddling their thumbs. A new server had crashed. As I recall, the problem involved the network adapter's use of IRQ15. I can no longer establish the precise failure mechanism.

When a detective was typing an interview record and the server crashed before the text was saved, the officer might have had to tell the interviewee, “Let's start again.” A lost interaction, however, cannot be recovered in the same way as a file.

On another occasion I drove to a local police district to investigate a server crash. By the time I arrived, the officers had already found a possible culprit: a cleaner had admitted entering the server room and wondered whether she had accidentally knocked the server over. The gap between technical and everyday language was considerable.

Back then, information loss was an immediate problem. Today I am considering the same problem over decades.

## International networks and organisational memory

From 1996 onwards, documentation became an increasingly important part of my work. Moving email traffic from dial-up connections to the corporate WAN reduced telephone bills, as I remember it, from tens of thousands of Finnish marks to a few hundred. We standardised NetWare drive mappings, software distribution and workstation installations.

In 1998, Y2K preparations involved inventories of hardware, BIOS versions, applications and dependencies. I attended training in the United States. My recollection is that Y2K consulting was expensive, but its specialised market was short-lived. Demand changed after the fixed deadline. The paradox of successful prevention is that an incident that never happens can make the precautions seem unnecessary in retrospect.

{{< figure src="/blog/images/digital-preservation/network-rack.webp" alt="Cisco networking equipment and VPN concentrator in a rack" caption="Corporate networking equipment from the 2000s era. Network identifiers have been masked in the publication copy." >}}

I also encountered a situation in which a departing employee did not hand over the network equipment's administrative passwords. I had to recover management access. The equipment still existed, but the organisation's ability to administer it had deteriorated. Organisational memory should not depend on one person's biological memory.

## When even the search had to be protected

In industrial research, the information itself was not the only thing that needed protection. So did the information researchers were looking for. I remember external research material being mirrored to local servers so that researchers would not have to disclose their interests through queries to an external service. A competitor might otherwise infer what the company was developing or what patents might be in preparation.

Local mirroring reduced this risk, although it did not eliminate every potential information leak. The same principle matters in the AI era: a question may be more sensitive than its answer. Local language models and internal search systems can reduce external dependencies, provided their network traffic and logs are also controlled.

{{< figure src="/blog/images/digital-preservation/snap-server.webp" alt="Quantum Snap Server network storage appliance" caption="Quantum Snap Server, a centralised network storage solution of its era. Its precise role is no longer known to me." >}}

## The paradox of information security

In old directories I found a TrueCrypt installer, PGP keyrings, encrypted virtual disks and Lotus Notes databases. Encrypting them made sense at the time. I wanted to protect my information from outsiders.

Now I am the outsider.

My Lotus Notes ID file still exists, but I no longer remember its password. Some encrypted databases therefore remain inaccessible for the time being.

The three traditional dimensions of information security are confidentiality, integrity and availability. Encryption can succeed in protecting confidentiality while rendering information inaccessible if keys or recovery procedures are lost. The problem is not encryption itself, but the management of the key lifecycle.

## Software alone is not enough

I remember creating virtual disk images of my laptops' hard drives. Unfortunately, I have probably discarded some of them. Opening an old file may require a particular operating system, application version, libraries, drivers, configuration, licences, certificates, encryption keys and hardware architecture. Even an external licence service can be a critical dependency.

{{< figure src="/blog/images/digital-preservation/alphaserver.webp" alt="Compaq AlphaServer GS80" caption="Compaq AlphaServer GS80. I recall that it may have been associated with locally mirrored research databases, although its role is unconfirmed. The Alpha architecture illustrates the need to preserve entire computing environments." >}}

A disk image of such an Alpha server cannot simply be booted as an ordinary x86 virtual machine. It would require suitable emulation and the other dependencies of the original environment. A virtual machine snapshot may also depend on a base disk image. A self-contained, tested virtual machine copy is far more valuable than an isolated snapshot.

{{< figure src="/blog/images/digital-preservation/layers-en.svg" alt="Dependency layers involved in interpreting digital information" caption="Conceptual model: losing any essential layer may prevent information from being interpreted." >}}

## When even a random number is not a given

In 2026, while working on Cryptoleaf and the related Cryptomosaic research, I encountered a more abstract preservation problem: the pseudorandom number generator (PRNG). Cryptoleaf's spread-spectrum steganography uses a deterministic sequence to determine where information is embedded among wavelet transform coefficients. Decoding requires reproducing exactly the same sequence.

The same seed alone does not guarantee identical results across different algorithms or interfaces. NumPy's legacy RandomState uses MT19937, whereas default_rng defaults to PCG64. Python provides a limited compatibility guarantee for the random() sequence, not for every function in the interface.

{{< figure src="/blog/images/digital-preservation/prng-en.svg" alt="Identical seeds can produce different sequences with different generators" caption="Illustrative example, not a measured test vector. The correct encryption key alone does not guarantee correct decoding." >}}

In the Cryptomosaic design, I proposed a deterministic ChaCha20-based generator, a precise file specification and test vectors. The ChaCha20 variant, nonce, initial counter, byte order and rules for generating numbers would also need unambiguous definitions. A randomly generated encryption key can be stored securely; its original generator does not need to be reproduced. A deterministic sequence required for decoding, by contrast, must be reconstructible.

Cryptomosaic remained a research project because I found existing open-source solutions to its core problem. The design is not a validated implementation. Its test vectors were still to be produced, and the sample code's 64-bit nonce differs from the 96-bit variant specified in RFC 8439. This itself demonstrates why precise specifications matter.

## Open source alone cannot save information

Source code may depend on a compiler, programming language version, libraries, processor architecture, floating-point behaviour and network services. Alongside source code, we need a description of what the software is meant to do, how to build it and how to verify its correctness.

Test vectors are known inputs and expected outputs. A future programmer might be able to reimplement a decoder without ever running the original software. This requires a sufficiently complete specification, not merely the name of an algorithm.

## What should we do to preserve information?

### 1. Preserve originals and open formats

| Material | Complementary preservation format |
|---|---|
| Text | UTF-8, Markdown, PDF/A |
| Spreadsheets | CSV, ODS |
| Photographs | TIFF, PNG, original RAW |
| Audio | WAV/PCM, FLAC |
| Video | Original plus a documented preservation format such as FFV1/Matroska |
| Databases | SQL export, CSV, schema and data dictionary |
| Software | Source code, binaries, documentation and dependencies |
| Websites | HTML, resources, source code, WARC |
| 3D models | Original and STEP |

CSV cannot preserve Excel formulas, and STEP may not preserve a CAD model's parametric relationships. Keep the original alongside the converted copy and verify the conversion. Openness reduces dependencies but does not guarantee eternal readability.

### 2. Preserve entire computing environments

Create self-contained disk images and virtual machine copies. Preserve hardware configuration, installers, source code, dependencies and boot instructions. Test restoration, preferably in an isolated environment. Old operating systems should not be unnecessarily connected to the internet.

### 3. Do not rely on a single medium

The 3-2-1 principle is a good starting point: three copies, two different storage solutions and one copy in another location. Ideally, at least one copy is offline or protected from modification. Migrate content to new media before the old reading equipment disappears.

### 4. Verify integrity

Generate checksums such as SHA-256 and store the reference values reliably. A checksum detects changes; it does not repair them. Intact copies or error-correction data are also required. Verify archive integrity periodically.

### 5. Plan the lifecycle of encryption keys

Remembering a password is not an archival strategy. Store recovery keys securely and separately from the data, plan access for authorised people and test recovery. Shamir's Secret Sharing can distribute key custody, but the threshold and preservation of shares must also be considered. Plan cryptographic migration and digital inheritance where appropriate.

### 6. Document even the obvious

A human-readable README should explain what the material contains, when and why it was created, how to open it, what dependencies it has and who is authorised to access it. Preserve format specifications and test vectors alongside the files. Document uncertainties too.

### 7. Test recoverability regularly

A backup application's success message does not prove recoverability. Restore a sample in another environment and verify that the contents are genuinely usable. Consider an annual check as well as an additional one before major hardware or software migrations.

{{< figure src="/blog/images/digital-preservation/rosetta-en.svg" alt="Components of a digital archive's Rosetta Stone" caption="My conceptual model of a recoverable long-term archive: content, interpretive information and keys stored separately and securely." >}}

## What about the AI era?

If I want to preserve a system built using AI, conversation history may not be sufficient. I may need model weights, a tokenizer, system prompts, knowledge sources, a vector database, the software environment and tools. With a commercial model service, some of these may not be obtainable at all. Even a local model cannot guarantee exactly identical results on different hardware or software versions.

It may be easier to read a spreadsheet I created in 1992 in the year 2050 than to reconstruct a commercial AI service I used in 2026. This is a possible scenario, not a prediction.

## Not everything can be printed on paper

Paper requires no operating system, electricity or network connection to be read. But the functionality of databases, software, audio, video, simulations and AI models cannot be preserved in a static printout.

Paper can nevertheless preserve something extremely valuable: instructions for interpreting and recovering digital information. A kind of Rosetta Stone for the digital archive. Sensitive keys must of course be protected even on paper.

{{< figure src="/blog/images/digital-preservation/aku-1992.webp" alt="Aku the cat reaching towards a CRT screen in 1992" caption="Aku in 1992. The photograph remains readily interpretable, although the computer's contents at the time may no longer be recoverable." >}}

## Conclusion – information needs a future reader

Over the decades I have built systems intended to improve availability, protect information and reduce dependencies. Yet some of my own digital history is now inaccessible.

I could hardly have imagined that AI would one day help me interpret my old documents, while I might still be unable to open files I encrypted myself.

Perhaps long-term preservation should start with the assumption that all today's software, devices, companies and services will eventually disappear. What will remain after us?

Information does not survive merely because we store it. We must also preserve the ability to understand it.

**The immortality of bits does not guarantee the immortality of information.**

## Sources and further reading

- [From Packet Radio to Generative AI (Finnish)](https://ollavarma-create.github.io/blog/fi/posts/pakettiradiosta-generatiiviseen-tekoalyyn/), 8 December 2026.
- Personal archival documents, 1992–2000, and recollections.
- [Cryptomosaic – Preparatory Research Document, rev. 7, 14 March 2026](https://github.com/ollavarma-create/cryptoleaf/blob/main/Reaearch%20document%20about%20cryptomosaic.md).
- [Cryptoleaf](https://github.com/ollavarma-create/cryptoleaf).
- [Library of Congress: Sustainability of Digital Formats](https://www.loc.gov/preservation/digital/formats/sustain/sustain.shtml) and [Recommended Formats Statement](https://www.loc.gov/preservation/resources/rfs/).
- [RFC 8439 – ChaCha20 and Poly1305](https://www.rfc-editor.org/rfc/rfc8439.html).
- [NumPy: Random number generation compatibility policy](https://numpy.org/doc/stable/reference/random/compatibility.html) and [Python: Notes on Reproducibility](https://docs.python.org/3/library/random.html#notes-on-reproducibility).

*Photographs: personal archive, including photographs taken at the Salo Electronics Museum in 2023. Diagrams are conceptual illustrations rather than measurements.*

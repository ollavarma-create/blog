---
title: Ouman EH-203 Manager – a new lease of life for an old heating controller
subtitle: From reverse engineering an RS-232 protocol to an open-source management application
date: 2026-11-30
draft: false
translation-key: ouman-eh203-manager
description: Ouman EH-203 Manager is an open-source Linux and Windows application for monitoring, managing, backing up and restoring an old heating controller without a Modbus card or cloud services.
summary: Investigating an undocumented serial communication protocol led to the development of a modern management application. Working technology does not need to be replaced simply because of its age.
categories:
- engineering
tags:
- Ouman
- EH-203
- RS-232
- reverse engineering
- Python
- PySide6
- Linux
- Windows
- open source
- artificial intelligence
- sustainability
- Electronics
- Software development
- Home automation
series:
- Ouman EH-203 integration
cover:
  image: ouman-eh203-social-preview-en.jpg
  alt: Ouman EH-203 Manager
  caption: An old heating controller and a modern management application – AI-generated illustration.
toc: true
contentType: technical-documentation
featured: false
status: active
---

## Working technology does not need to be replaced simply because of its age

In early November, I started investigating how to integrate the Ouman EH-203 heating controller in my district heating substation with Home Assistant without a separate Modbus card. I wrote about this in my article [Integrating the Ouman EH-203 controller with Home Assistant without a Modbus card (in Finnish)](https://ollavarma-create.github.io/blog/fi/posts/ouman-trend-windows11/).

During the project, I also had to repair the controller's LCD display. I described the repair in a separate article, [Repairing the Ouman EH-203 LCD display (in Finnish)](https://ollavarma-create.github.io/blog/fi/posts/ouman-eh203-n%C3%A4yt%C3%B6n-korjaus/).

My original goal was quite simple: to read the controller's measurements through its serial port. However, the project grew considerably beyond what I had initially planned.

The result was **Ouman EH-203 Manager**, an independent, open-source management application for Linux and Windows. The first public alpha version was released on 30 November 2026.

- [Project source code on GitHub](https://github.com/ollavarma-create/ouman-eh203)
- [Download Ouman EH-203 Manager](https://github.com/ollavarma-create/ouman-eh203/releases)

## Why develop a new management application?

The Ouman EH-203 is a discontinued heating controller, but that does not mean the units still in service are technically obsolete or unusable.

In my own district heating substation, the controller continues to do its job. It measures temperatures, controls valves and manages heating and domestic hot water temperatures.

The most significant problems with the device are not necessarily related to its control technology. Its user interface, the availability of spare parts and the compatibility of legacy management software with modern operating systems are entirely different issues.

Why, then, should I replace a working controller if I can address these problems through software? Especially when a replacement controller costs more than €1,600, excluding installation, as of November 2026.

## Investigating an undocumented serial communication protocol

The Ouman EH-203's native RS-232 serial protocol is not Modbus RTU. However, it is possible to communicate directly with the controller through its original serial port.

The basic serial communication settings are:

- 4800 bit/s
- 8 data bits
- No parity
- One stop bit
- No flow control

No separate Modbus card is required.

For this research, I acquired a second-hand EH-203 controller running firmware version 2.15. This allowed me to investigate its behaviour and change its settings without affecting the heating in my home.

![Ouman EH-203 on the test bench](eh203-test-bench.jpg)

*A separate test controller allows protocol research and configuration changes without connecting the device to the actual heating system.*

Reverse engineering was based on systematic experiments. I read the raw data returned by the controller, changed individual settings using its own interface, and compared the responses before and after each change.

This allowed me to identify, among other things:

- Parameter locations within response messages.
- Temperature representations and scaling factors.
- The structure of heating curves.
- Controller status information.
- Mechanisms for writing settings.
- Differences between firmware versions.

The meaning of every byte has not yet been established. However, there is no reason to guess the meaning of unidentified fields or write to them indiscriminately.

The results of the protocol research are documented in the project's GitHub repository:

- [Serial communication protocol](https://github.com/ollavarma-create/ouman-eh203/blob/main/docs/PROTOCOL.md)
- [Parameter map](https://github.com/ollavarma-create/ouman-eh203/blob/main/docs/PARAMETER_MAP.md)
- [Current research status](https://github.com/ollavarma-create/ouman-eh203/blob/main/docs/RESEARCH_STATUS.md)

## Backups – why they should not be overlooked

One of the most important objectives of this project was to make it possible to back up the controller's configuration.

If an old heating controller fails, acquiring a spare unit alone does not solve the problem. Heating curves, temperature limits, control parameters and many other installation-specific settings need to be transferred to the replacement device.

In the worst case, this information exists only in the memory of the failed controller.

When taking a backup, Ouman EH-203 Manager queries all 256 possible parameter-group identifiers and saves the responses returned by the controller to a JSON file. Data that has not yet been identified is also preserved in its raw form.

![Backing up controller settings](eh203-backup.png)

*Backing up the controller's configuration to a local file.*

The application can also inspect and compare backups without a physical controller.

The first alpha version includes 87 identified settings that can be compared.

![Comparing backups](eh203-backup-comparison.png)

*Comparing two controller backups.*


### Configuration documentation and manual restoration

The application allows controller settings to be exported as human-readable PDF or TXT files or printed on paper. The settings are accompanied by navigation paths through the controller's LCD menus and references to the relevant pages of the original user manual.

This allows documented settings to be restored manually through the controller's own user interface, without requiring a computer, a serial connection, or the Manager application itself.

This feature also assists maintenance personnel, simplifies configuration documentation, and facilitates controller replacement in the event of hardware failure. The objective is to ensure that the controller's configuration remains accessible and usable even decades from now.

![Exporting or printing settings](eh203-export-settings.png)
*Settings to be exported or printed.*

### Adaptive restoration

Restoring settings between different firmware versions may not be possible by simply copying the raw data as it is.

For this reason, the application implements an adaptive restoration mechanism that takes into account the structure of identified settings and the supported write operations.

In one test, I restored identified settings from a backup of a controller running firmware 2.16 to a factory-reset test controller running firmware 2.15.

After a power cycle, all 87 mapped settings matched the source values. One raw-data byte related to installation-specific measurement routing remained different.

The result was encouraging, but it does not yet mean that every EH-203 can be fully restored from any backup.

## A modern graphical user interface

Once the fundamentals of the protocol were understood, we began building a graphical user interface using Python and PySide6.

I wanted the application to be usable without requiring knowledge of serial communication protocols, hexadecimal values or the command line.

The application is bilingual, supporting both Finnish and English.

### Real-time monitoring

![Ouman EH-203 Manager main window](eh203-live-monitoring.png)

*Real-time monitoring of controller measurements and status information.*

The monitoring view displays available measurements, valve status and other identified information.

![Real-time heating curve monitoring](eh203-live-heating-curves.png)

*Viewing heating curves in real time.*

The application makes it possible to monitor the controller from a computer without having to locate every piece of information on the controller's own LCD display.

This is particularly useful when the controller is located in an awkward position within a district heating substation or when its display is in poor condition.

### Editing heating curves

A heating curve determines the supply water temperature that the heating system aims to achieve at different outdoor temperatures.

Although the curve can be changed through the controller's own interface, it is difficult to visualise the overall curve on a small LCD display.

![Graphical heating curve editor](eh203-heating-curve-editor.png)

*Graphical inspection and editing of a heating curve.*

Ouman EH-203 Manager allows existing five-point heating curves to be edited numerically or graphically. Changes can be reviewed before they are sent to the controller.

The alpha version does not yet support all possible curve types or switching between them.

### Configuration management

![Managing controller settings](eh203-configuration-management.png)

*Inspecting and editing identified controller settings.*

The application also includes a dedicated configuration editor. However, not all identified settings can be written back to the controller.

In the first version, 34 settings have been identified as candidates for software-based editing. Their use is restricted by the type of setting, the controller's firmware version and the applicable safety procedure.

## Safety as part of the application architecture

A heating controller management application differs from many other desktop applications.

An incorrect write operation can affect a building's heating, domestic hot water temperature, valve operation or alarms.

For this reason, we wanted safety to be implemented not merely as a warning in the user guide, but as part of the application's operational logic.

Write operations incorporate safeguards including:

- A preview of the proposed changes.
- Verification of the target device and its current settings.
- A local safety backup.
- Journaling of configuration changes.
- Reading written values back from the controller.
- Aborting the operation if an unexpected response is received.

![Previewing configuration changes](eh203-change-preview.png)

*Before writing a setting, the user can review the proposed change.*

Following an uncertain write operation, the application does not automatically attempt to repeat the write or restore settings indiscriminately.

Experimental write operations in the alpha version are intended for an isolated test controller disconnected from the heating system.

The application is not a certified service tool and does not replace the heating system's own safety functions.

## Simulator – explore the application without a controller

I wanted people who do not own an Ouman EH-203 controller or a suitable serial adapter to be able to explore the application as well.

For this reason, a built-in simulator was implemented.

![Ouman EH-203 Manager simulator](eh203-simulator.png)

*The simulator makes it possible to explore the application without a physical controller.*

The application also supports simulation based on a compatible backup. This makes it possible to inspect settings and practise supported editing operations without affecting a real device.

The simulator is not a physical digital twin of the heating system. Its purpose is to simulate the controller's communication and identified settings for application testing.

## Artificial intelligence as a development partner

Throughout this project, I made extensive use of artificial intelligence in software design, protocol analysis, programming, writing tests and documentation.

However, using AI did not eliminate the need to understand electronics, serial communication, heating systems and software development principles.

For example, AI could not know with certainty what a particular byte in an undocumented response message meant.

Establishing its meaning required a physical controller, measurements, experiments and comparison of observations.

Development proceeded iteratively: we formulated hypotheses, I tested them on real hardware, we analysed the results and refined the implementation.

Sometimes AI proposed a solution that turned out to be wrong. Sometimes it discovered a detail I had overlooked myself.

At times, it also got a little carried away building an unnecessarily elaborate release process around a small open-source project.

Working with AI therefore still requires critical thinking and the ability to distinguish what matters from what does not.

At their best, humans and AI complement each other's capabilities.

## Software testing

An extensive suite of automated tests was developed during the project.

Before the packaging phase, the suite contained 214 tests. More were added later, including tests for operating-system-specific behaviour and distribution packages.

The automated tests cover areas such as protocol interpretation, backups, write restrictions, simulation and configuration handling.

In addition, the software was tested using a real EH-203 controller.

Passing automated tests alone does not guarantee safe operation of a physical heating system. This is why experiments on a test bench are an essential part of development.

## The first public alpha release

The first public alpha version of Ouman EH-203 Manager, 0.1.0a2, was released on GitHub on 30 November 2026.

The application is available for two platforms:

| Operating system | Distribution format |
| --- | --- |
| Linux x86-64 | AppImage |
| Windows x64 | Portable ZIP package |

Both versions were compiled using Nuitka, so users do not need a separate Python installation.

I have tested the Linux version on Fedora. The Windows version has been launched on Windows 11, and another user has also confirmed that the simulator starts in their own Windows environment.

Physical RS-232 communication with the controller on Windows has not yet been verified because no compatible Windows driver was available for the old USB-to-RS-232 adapter I was using.

[First public alpha release on GitHub](https://github.com/ollavarma-create/ouman-eh203/releases)

*The first public alpha version of Ouman EH-203 Manager is available in the Releases section on GitHub.*

The purpose of the alpha release is to gather experience across different operating systems, serial adapters and controller firmware versions.

Simulator-only testing is useful as well.

## Local operation and privacy

Ouman EH-203 Manager contains no telemetry, and using the application does not require an account, a subscription or a cloud service.

Controller data, backups and configuration change journals are stored locally on the user's computer.

The application's own source code is published under the MIT License. Third-party components retain their respective licences.

The project is independent and is not officially affiliated with Ouman.

## Technology lifecycles and sustainability

Today, working devices often have to be replaced because their software support ends, spare parts are no longer manufactured, or legacy management software no longer works on modern operating systems.

However, a device's technical lifespan and its commercial lifecycle are two different things.

The Ouman EH-203 is a good example of this.

The controller can still perform its original function. Its control algorithms have not become unusable over the years. Its serial port still works.

Instead of replacing the entire device, we can build a new software layer around it.

In my view, this is also an example of a digital circular economy. Making use of an old device does not mean that all the technology surrounding it has to be equally old.

Open source also makes it possible for someone else to continue the work, even if I eventually stop developing the project myself.

## Downloads, documentation and feedback

- [Ouman EH-203 Manager – GitHub](https://github.com/ollavarma-create/ouman-eh203)
- [Download the Linux or Windows version](https://github.com/ollavarma-create/ouman-eh203/releases)
- [English user guide](https://github.com/ollavarma-create/ouman-eh203/blob/main/docs/USER_GUIDE.md)
- [Alpha testing guide](https://github.com/ollavarma-create/ouman-eh203/blob/main/docs/ALPHA_TESTING.md)
- [Bug reports and feature requests](https://github.com/ollavarma-create/ouman-eh203/issues)

If you have an Ouman EH-203, I would be interested in hearing about your experience with the application. Observations from different firmware versions and serial adapters are valuable as well.

**Working technology does not need to be replaced simply because of its age.**

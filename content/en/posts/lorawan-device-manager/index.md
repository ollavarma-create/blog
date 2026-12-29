---
title: "Two bytes to start an ESP32 firmware update"
date: 2026-12-29
draft: false
translationKey: lorawan-device-manager
summary: "After more than six months with a weather sensor outdoors, I wondered how much of the setup I could remember for the next one. I built LoRaWAN Device Manager and used two bytes to ask an ESP32 to come online for a Wi-Fi update."
description: "How I used LoRaWAN Device Manager, PlatformIO and ChirpStack to set up an ESP32 temperature sensor and open a temporary Wi-Fi update window over LoRaWAN."
tags: [esp32, lorawan, chirpstack, iot, embedded, ulp, sensors, platformio, ota]
categories: [engineering]
contentType: case-study
featured: false
status: active
---

I recently changed the reporting interval on my outdoor sensor from 15 minutes to ten as an experiment. That got me thinking about everything I had done to get the first reading on the screen. I wanted to build another sensor. Six months on, could I still remember which settings went where?

This project goes back to the days when I was building [an ESP32 weather station and its 3D-printed Stevenson screen](https://ollavarma-create.github.io/blog/en/posts/stevenson-shield-esp32-lorawan/). The sensor has now spent more than half a year outdoors. In the [six-month field report](https://ollavarma-create.github.io/blog/en/posts/lorawan-ulp-sensor-half-year/) I looked at the battery voltage and what the frame counter could tell me. It was time to put the ESP32 and LoRaWAN to work on a few more projects.

ESPHome works very well for managing my Wi-Fi sensors. With the [ultra-low-power outdoor sensor](https://github.com/ollavarma-create/lorawan-environment-sensor), I had gone to considerable trouble to keep it asleep for as much of the day as possible. How do you get in touch with a sleeping device when you want to update it?

## Back to the breadboard

I had already implemented over-the-air updates with PlatformIO. What took time was keeping track of which firmware, wiring and ChirpStack device profile belonged together. I wanted to see how far I could get by describing the device once, in one application.

![ESP32 development board, MCP9808 temperature sensor and RFM95W radio with a helical antenna wired to a breadboard](esp32-mcp9808-rfm95w.webp)

*My enclosure design at this stage of development. The weather station outside could carry on taking measurements in peace.*

For the bench I chose an ESP32-WROOM-32D development board, an MCP9808 temperature sensor on the I²C bus and an RFM95W radio for 868 MHz. One measurement was enough. The bench device stays awake and reports once a minute. That saved me waiting a quarter of an hour to find out what my last experiment had done.

## Why write a device manager?

At one point ChirpStack returned four applications and 223 device profiles. My first version made me pick a profile from that list. None of them suited the sensor I had just built. I had managed to automate a new problem for myself.

![LoRaWAN Device Manager showing local device plans above the inventory retrieved from ChirpStack](devices.webp)

*TestMCP appears twice. The entry at the top is the plan on my computer. The one below is the device as ChirpStack sees it.*

In [LoRaWAN Device Manager](https://github.com/ollavarma-create/lorawan-device-manager) I now start with a local device plan. I can do this offline. I select the board, sensor, pin assignments and reporting interval. The plan also tells me how the measurement will be encoded.

![TestMCP device plan with I²C address 0x18, GPIO assignments, a 60-second interval and a two-byte payload](plan.webp)

I build the first firmware image and install it over USB. The serial monitor shows the temperature even before I register the device on the LoRaWAN network. That lets me sort out any wiring problems first.

![The MCP9808 bench dialog with controls for building firmware, opening the serial monitor, provisioning and updating](usb.webp)

**Provision device** first checks whether the device is already registered. I can select an existing application or create one. The manager looks for a compatible MCP9808 profile and offers to create one if needed. Once I confirm, it registers the device and writes the join credentials to the board over USB.

![ChirpStack lists TestMCP with the MCP9808 EU868 v1 (60s) profile](chirpstack.webp)

Two bytes illustrate why the profile matters. When the board sent `01 65` on port 2, the serial monitor showed 22.3125 °C. Hexadecimal `0x0165` is 357. Divide by 16 and you get the same temperature. The decoder in ChirpStack needs to know that, too. The sensor name alone won't tell it how I packed the reading.

## How do you call a sleeping device?

You wait for it to call you.

A LoRaWAN Class A device listens briefly after transmitting. In the manager I select **Queue OTA via ChirpStack**. That puts two bytes, `02 05`, in the server queue for port 1. In my firmware the first byte requests a Wi-Fi update window and the second sets its duration to five minutes. If the command reaches the board, it joins the local network. The five-minute clock starts once Wi-Fi is up.

![ChirpStack events showing an uplink at 13:56:28 and a txack one second later](events.webp)

*The reading came in at 13:56:28. A second later the gateway acknowledged transmission. That still left me wondering whether the sensor had received the command.*

That's why I added **Check OTA host**. I can ask the board over the local network for its device identifier and check that the right one is waiting for the update. Wi-Fi carries the firmware image. The entire update request fitted into those two bytes of LoRaWAN payload.

## The network I found three times

On the first few attempts the ESP32 reported that it couldn't find the access point. I was sitting right next to it. I had time to suspect Pi-hole, the DHCP server and even the exclamation mark in the Wi-Fi password.

I had the ESP32 print every network it could see. My mesh network appeared on channels 2, 5 and 10. None of the three matched. The clue was just above the list.

```text
[WiFi] Looking for '
```

I had copied a newline along with the network name. It had ended up at the beginning of the name, invisible in the settings field. My five-byte network name was six bytes long.

![The counter below the network name shows five of the 32 available UTF-8 bytes in use](ssid.webp)

*I can now see the byte count in the settings dialog. The manager removes line breaks at either end of the network name and leaves passwords alone.*

## When is an update finished?

On one run the transfer reached 100% and the board restarted, but the manager never received confirmation. I found a spot in the code where the ESP32 turned Wi-Fi off 250 milliseconds after sending its first reply. That left very little time for a second request if the reply got lost. I extended the time the board would keep answering and tried again.

![The green OTA complete message confirms that the device and its running firmware have been verified](ota.webp)

*This was the line I had been waiting for. Both the device identifier and the checksum of the running firmware matched.*

I had now completed the update without a USB data connection. The board turned Wi-Fi off and went back to measuring temperature. I use a trusted local network for updates because the ArduinoOTA transfer is unencrypted. The checksum identifies the build I sent. It doesn't replace a digital signature.

## Trying it out

On Linux I use a Python virtual environment. You'll need Git and Python 3.10 or later. These are the commands I run in a terminal.

```bash
git clone https://github.com/ollavarma-create/lorawan-device-manager.git
cd lorawan-device-manager
python3 -m venv .venv
.venv/bin/python -m pip install -e 'app[gui]'
.venv/bin/lorawan-manager-gui
```

You can try creating a device plan straight away. The [project README](https://github.com/ollavarma-create/lorawan-device-manager/blob/main/README.md) covers wiring, ChirpStack v4 settings and the initial USB installation. Connect the 868 MHz antenna before powering the radio.

As the list of supported device profiles grows, I'll consider an AppImage for Linux and an EXE for Windows.

On the bench, a minute is a reasonable wait. Outdoors, a request for five minutes of Wi-Fi could sit in the queue for nearly a quarter of an hour if the sensor wakes every 15 minutes. I can live with that. One question is still open. How much battery capacity does a maintenance visit like this use?

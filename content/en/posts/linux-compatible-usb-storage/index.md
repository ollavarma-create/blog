---
title: "Linux Compatible – At Least According to the Product Description"
date: 2026-12-21
draft: false
description: "A frozen Raspberry Pi led to practical tests of three USB-to-SSD bridge solutions. What do UAS, firmware, AI product recommendations and marketing claims tell us about system-drive reliability?"
tags:
- linux
- raspberry-pi
- fedora
- usb
- ssd
- uas
- ai
categories:
- engineering
contentType: technical-documentation
featured: false
status: active
translationKey: linux-compatible-usb-storage
---

## When an AI-recommended USB enclosure proved problematic

It would be nice if hardware compatibility could be established simply by reading a product description. It would be even nicer if artificial intelligence could do the research for me.

I bought ORICO and Lexar USB drive enclosures from AliExpress. DeepSeek had specifically recommended them for Linux. In December 2026, a frozen Raspberry Pi server prompted an investigation that put those recommendations to the test.

Ironically, another AI, ChatGPT, helped with the investigation. But neither model's opinion was the basis for my conclusions. The evidence came from practical tests and system logs.

## Six months earlier

In May 2026 I published two guides on this topic: [Reusing SSDs and NVMe drives with Raspberry Pi](https://ollavarma-create.github.io/blog/fi/posts/raspberry-ssd-boot/) (22 May, in Finnish) and [Moving Raspberry Pi 4 from SD card to SSD: a guide and troubleshooting notes](https://ollavarma-create.github.io/blog/fi/posts/raspberry-pi-sd-kortilta-ssd-oppas/) (26 May, in Finnish). The objective was to reuse existing drives and improve server reliability.

In the latter guide I had already discussed possible compatibility problems between JMicron and UAS, recommended ASMedia-based enclosures, and mentioned ORICO as an example. The ORICO tested here, however, identified itself as a JMicron device. A brand name alone does not establish which bridge is inside a particular product. Nor does an SSD by itself guarantee data integrity during a power or connection loss.

## What did the seller promise?

The ORICO listing described an enclosure for 2.5-inch SATA drives with USB 3.0, UASP support and a connection speed of up to 5 Gbps. It explicitly advertised driver-free operation on Linux. It also offered automatic sleep after ten minutes of inactivity.

The Lexar E300 listing described the item as an original Lexar enclosure, advertised support for NVMe drives and a USB 3.2 Gen 2 connection of up to 10 Gbps. The supplied USB-C cable was described as providing a stable, high-speed connection.

These observations alone do not establish misleading advertising. "Up to" is not a guarantee of sustained speed, and a USB 3.2 device may legitimately negotiate a lower speed. Repeated unintended disconnections and resulting I/O errors, however, are a different matter.

## Purchase prices and sellers

According to my AliExpress order records, I purchased the Lexar units from Storage Global Store (Choice) and the ORICO units from Orico Official Store (Plus). The prices below include VAT.

| Product | Quantity | Item price |
|---|---:|---:|
| Lexar E300 | 2 | €23.46 (€11.73 each) |
| ORICO 2.5-inch SATA, USB-C version | 1 | €6.78 |
| ORICO 2.5-inch SATA, Micro-B version | 2 | €9.05 (about €4.53 each) |
| Item subtotal | 5 | €39.29 |
| Combined recorded order totals | | €41.29 |

The ORICO order showed a subtotal of €15.83 and a total of €17.83. I cannot verify whether further shipping charges applied. The estimated delivery dates in the order records were 2 June 2026 for Lexar and 17 June for ORICO; these are not confirmed order or delivery dates.

I bought five enclosures but tested two Lexar units and one ribbed ORICO Micro-B unit in this comparison. The other ORICO unit and the USB-C version were not tested. AXAGON was a separate comparison device.

## It started with a frozen Raspberry Pi

Pi-lazydog is a Raspberry Pi 4 Model B Rev 1.2 with 2 GB of RAM. Its operating system resides on a 256 GB NVMe drive inside a Lexar E300 enclosure. An external Seagate drive provides file storage.

On 20 December, I had to power-cycle the Raspberry Pi because it had stopped responding. No clear crash cause had been recorded in its local logs. Independent SNMP monitoring allowed me to narrow the beginning of the outage to between 12:37:30 and 12:38:00 the previous day, local time.

The final journal entry from the previous boot concerned the zram writeback service at 12:35:13. The service reported successful completion, and SNMP monitoring continued for more than two minutes afterwards. Zram remained a possible contributor, but a causal relationship was not established.

A reproducible issue was found on the USB system drive instead. Its topology showed:

```text
Class=Mass Storage, Driver=uas, 480M
```

The Lexar was plugged into a blue USB 3 port. The Seagate negotiated 5 Gbps on the same Raspberry Pi, so the computer clearly had a functioning SuperSpeed USB bus.

## Three bridge solutions and four physical units

I tested several cables, both Raspberry Pi USB 3 ports and a Lenovo laptop running Fedora Linux. The Raspberry Pi kernel was 6.18.65+rpt-rpi-v8; Fedora used 7.3.9-300.fc45.x86_64 during the tests.

| Device | USB VID:PID | USB device revision | Internal drive |
|---|---|---|---|
| Lexar E300, unit 1 | 21c4:b083 | 31.02 | 256 GB NVMe |
| Lexar E300, unit 2 | 21c4:b083 | 31.02 | 1 TB NVMe |
| ORICO 2.5" SATA enclosure | 152d:0578 | 25.01 | Samsung 870 EVO 250 GB |
| AXAGON ADSA-D25 SATA dock | 174c:55aa | 1.00 | The same Samsung 870 EVO |

The USB identifiers associate the tested Lexars with Realtek, the ORICO with JMicron, and the AXAGON with ASMedia bridge families. They do not establish the exact chip revision or identical firmware. The precise commercial model number of the tested ORICO enclosure is not available; it was the ribbed Micro-B version.

### Lexar: 10 Gbps became 5 Gbps or 480 Mbps

![Lexar E300 enclosure in its protective bumper](lexar-e300.webp)

*Lexar E300 and its protective bumper.*

![Opened Lexar E300 with thermal pad on the M.2 drive](lexar-e300-open.webp)

*The opened Lexar E300 shows the M.2 thermal pad; the exact bridge chip is not identifiable from this photo.*

The first Lexar negotiated only 480 Mbps on the Raspberry Pi and via a USB-A connection on Fedora. Shortly after enumeration, it disconnected and was enumerated again. The kernel log included:

```text
USB disconnect
Synchronize Cache(10) failed: Result: hostbyte=DID_ERROR driverbyte=DRIVER_OK
```

On the Fedora laptop's USB-C port, the first enclosure initially negotiated 10 Gbps, disconnected, then came back at 5 Gbps. The second Lexar connected directly at 5 Gbps via USB-C. With USB-A, the second unit reproduced the first unit's disconnection.

A Linux USB mailing list discussion from May 2026 describes a Lexar E300 with the same USB ID and device revision negotiating down from 10 Gbps to 5 Gbps. The exact cause proposed in that discussion has not been established by my tests.

Fedora's fwupd detected both Lexar units as SCSI devices, but did not offer firmware updates for them. The firmware in question is that of the USB-to-NVMe bridge, not the SSD itself.

### ORICO: SuperSpeed worked, but the connection did not hold

![Opened ORICO SATA enclosure](orico-enclosure.JPG)

*The ORICO enclosure with its sliding cover and 2.5-inch SATA connection.*

![ORICO enclosure with a PNY SSD fitted](orico-with-pny.webp)

*The enclosure is shown here with a PNY SSD; the comparison tests used a Samsung 870 EVO.*

Next, I tested an ORICO enclosure with a Samsung 870 EVO 250 GB SSD. Fedora detected the JMicron bridge and negotiated a 5 Gbps connection. Yet the drive repeatedly disappeared and reappeared almost immediately.

One excerpt of the log contained six USB disconnections in about eight seconds. There were read and write I/O errors, an aborted ext4 journal and a failed superblock write.

For a server, these findings matter more than a missing performance headline. When a system drive disappears from the bus in the middle of a write, the operating system cannot necessarily recover by retrying the operation.

The ORICO enclosure was tested on Fedora, not on the Raspberry Pi, in this investigation.

## Disabling UAS separated the link-speed problem from disconnections

UAS (USB Attached SCSI) and traditional USB Mass Storage provide different methods of transporting storage commands over USB. UAS can take advantage of concurrent commands, but requires the device, bridge firmware and host to work together correctly.

The Linux `usb-storage.quirks` parameter uses the `u` flag to prevent a selected device from binding to the UAS driver. This does not inherently force the USB link down to USB 2.0.

| Fedora test setup | UAS enabled | UAS disabled |
|---|---|---|
| Lexar 1, USB-A | 480 Mbps, unintended disconnect | 480 Mbps, no new disconnect observed in short test |
| Lexar 2, USB-A | 480 Mbps, unintended disconnect | 480 Mbps, no new disconnect observed in short test |
| Lexar 1, USB-C | 10 → 5 Gbps | 10 → 5 Gbps |
| Lexar 2, USB-C | 5 Gbps, clean connection | 5 Gbps, clean connection |
| ORICO, USB-A | 5 Gbps, repeated disconnects | 5 Gbps, no unintended disconnect observed for about 30 minutes |
| AXAGON, USB-A | 5 Gbps, clean connection log | Not tested; no need yet |

These are negotiated USB link speeds, not measured application throughput. Cables, power arrangements and USB ports also differ in some of the tests.

Only one persistent setting change remained on the Raspberry Pi after the experiments. I appended the following parameter to the existing single line in `/boot/firmware/cmdline.txt`:

```text
usb-storage.quirks=21c4:b083:u
```

After rebooting, the Lexar used the `usb-storage` driver while the Seagate continued to use UAS. The unexpected Lexar disconnect no longer appeared in the boot log. Zram writeback was left unchanged so that the effect of this intervention could be observed independently.

This is a workaround, not proof of the original Raspberry Pi freeze's cause, and it does not fix the Lexar's link-speed problem.

## Is the Samsung SSD defective?

The ORICO errors initially looked severe enough to suggest an unusable SSD. However, after disabling UAS, I was able to obtain its SMART data.

| SMART information | Result |
|---|---:|
| Power-on hours | 9,771 h |
| Data written | about 8.66 TB |
| Percentage used endurance indicator | 1% |
| Reallocated sectors | 0 |
| Uncorrectable errors | 0 |
| SATA CRC errors | 0 |
| Resets Between Cmd Acceptance and Completion | 1,001 |

The short SMART self-test completed successfully. The extended test was terminated with 80% remaining, reporting `Aborted by host`. This is not the same as a detected SSD media error. The actual initiator of the abort remains unknown; SMART background monitoring was also active.

I moved the same Samsung SSD into an AXAGON ADSA-D25 dock.

![Samsung SSD inserted in the AXAGON ADSA-D25 dock](axagon-samsung.JPG)

*The Samsung SSD in the ASMedia-based AXAGON dock.*

Its SMART indicators remained good, but the difference in USB behaviour was striking:

```text
ID 174c:55aa ASMedia Technology Inc.
Class=Mass Storage, Driver=uas, 5000M
```

The connection log contained no AXAGON USB errors. However, the first extended SMART test with AXAGON was also aborted, at the same reported stage: 80% remaining. The abort could no longer be attributed to JMicron alone.

Both the ORICO listing and AXAGON's official documentation mention automatic idle power-saving. A smartmontools mailing-list discussion describes cases in which a USB bridge sends a standby command that interrupts a drive's self-test. This provided a testable hypothesis, not yet a conclusion.

The AXAGON supports separate 5 V power, and the USB port also changed during the comparison. The observed difference therefore cannot be attributed solely to the bridge manufacturer.

### Reading the entire drive

I next ran a read test across the entire logical address space of the Samsung SSD in AXAGON, using UAS. I first verified that /dev/sda was the correct drive and that its partition was not mounted. The test does not write to the source drive:

```bash
lsblk -o NAME,MODEL,SIZE,MOUNTPOINTS
sudo dd if=/dev/sda of=/dev/null bs=4M iflag=direct status=progress
```

The result:

```text
59618+1 records in
59618+1 records out
250059350016 bytes (250 GB, 233 GiB) copied, 628,808 s, 398 MB/s
```

The entire 250 GB logical address space was read without reported read errors. The test took 10 minutes and 29 seconds, averaging 398 MB/s. Kernel monitoring showed no new AXAGON USB disconnections or disk errors. Messages concerning a separate USB device and the graphics controller were unrelated to AXAGON.

This demonstrates that the tested Samsung and AXAGON combination sustained fast reads across the whole logical drive. It is not a guarantee of write endurance, the health of every NAND cell, or continuous 24/7 reliability.

### Extended SMART test while keeping the drive active

I started another extended test with AXAGON. Unlike the earlier attempts, I kept the drive active by reading a 4 KiB block once per minute. The host also needed to remain awake throughout the test. I first verified the device name and that the partition was unmounted.

```bash
sudo smartctl -d sat -t long /dev/sda
```

In a second terminal:

```bash
sudo bash -c 'while dd if=/dev/sda of=/dev/null bs=4096 count=1 iflag=direct status=none; do sleep 60; done'
```

The read loop can be stopped with Ctrl+C when the test finishes. The drive reported a recommended polling time of 85 minutes for the extended test. I verified the final status in its self-test log:

```bash
sudo smartctl -d sat -l selftest /dev/sda
```

```text
Num  Test_Description    Status                  Remaining  LifeTime(hours)  LBA_of_first_error
# 1  Extended offline    Completed without error       00%      9774         -
# 2  Extended offline    Aborted by host               80%      9772         -
# 3  Extended offline    Aborted by host               80%      9771         -
# 4  Short offline       Completed without error       00%      9771         -
```

| Test | Result |
|---|---|
| ORICO, short SMART self-test | Completed without error |
| ORICO, extended SMART self-test | Aborted, 80% remaining |
| AXAGON, extended SMART self-test | Aborted, 80% remaining |
| AXAGON, whole-drive read | 250,059,350,016 bytes, 398 MB/s, no errors |
| AXAGON, extended SMART self-test with drive kept active | Completed without error |

This strongly supports an idle/sleep or power-management explanation. The precise source of the abort command has not been established: the effects of bridge firmware, host power management and SSD firmware were not isolated from each other. The extended ORICO test was not repeated using the same keep-active procedure.

The experiment also demonstrated that Fedora can complete an extended SMART test with this SSD and AXAGON adapter. On the evidence of these tests, there was no reason to discard the Samsung SSD. The earlier ORICO connection failures, however, were a separate problem.

### What happens when storage really disappears?

During the investigation, I also unplugged a mounted SD card without unmounting its filesystem first. The kernel reported FAT directory block read errors, for example:

```text
FAT-fs (mmcblk0p1): Directory bread(block 16384) failed
```

This illustrates what happens when storage still in use by the operating system disappears. The ORICO's unintended disconnections similarly produced ext4 I/O and journalling errors. It was not a controlled comparison with the same filesystem, but the mechanism is understandable: active storage stops responding. With a USB system drive, such a failure can halt an entire server. Do not deliberately remove mounted storage.

## Even the clock can be misleading

The Fedora boot log contained a two-hour jump backwards. The laptop's RTC was set to local time to accommodate dual booting with Windows. Linux initially interpreted the RTC as UTC and systemd subsequently applied a 120-minute correction, before chronyd started.

For technical troubleshooting, I therefore used monotonic timestamps:

```bash
sudo journalctl -k -b -o short-monotonic --no-pager
```

This preserves a meaningful time sequence without the uncertainty introduced by adjustments to the wall clock.

## The real cost of cheap hardware

An order costing roughly forty euros sounded inexpensive. Once service interruptions, testing, cable changes, log analysis and possible reconstruction are taken into account, the purchase price is only a small portion of the total cost.

Consider an illustrative calculation: if I save €20 on the purchase price and value my time at €30 per hour, forty minutes of troubleshooting consumes the entire saving. Eight hours of work would cost €220 more than an alternative that avoided that troubleshooting. This is not a measured cost of this investigation; it is an example of how a small saving can become a large additional cost. Service outages and potential data loss are excluded.

This is why a deeper investigation of hardware suitability before ordering is worthwhile. Troubleshooting can of course have educational value for a hobbyist, but a deliberately chosen research project is different from an unexpected production-server failure.

## What this tells us about AI, marketing and reliability

DeepSeek's recommendation was overly optimistic in this case. This is not unique to DeepSeek: any large language model can rely on product listings, general user experiences or outdated specifications. Such information rarely identifies the many possible bridge and firmware revisions within a product line.

Simply repeating the manufacturer's description is not an adequate basis for a recommendation. Nor is the recommendation of a single LLM the only truth. It would have been worthwhile to consult several language models, asking them specifically to find counter-evidence to their own recommendations. DeepSeek may be more familiar with Chinese online marketplaces or weigh their listings differently from other models, but this single case cannot establish intentional preference for AliExpress. The same source criticism applies to ChatGPT.

If three language models rely on the same product listing, that is not three independent confirmations. We need actual user experiences with matching USB identifiers, firmware versions and operating systems, and we must inspect the sources ourselves. Instead of asking only why a product is worth buying, ask the model to investigate why it might not be. This is a practical application of the [problem of reproducibility and confabulation](https://ollavarma-create.github.io/blog/en/posts/tieteen-eroosio/) I have discussed before.

When choosing a system drive for a server, I would prioritise the following over an impressive number on the packaging:

- A documented bridge controller and exact hardware revision.
- Compatibility documented for the Linux kernel in use.
- Working UAS, SMART passthrough and TRIM where needed, ideally with manufacturer firmware updates.
- Independent experiences identifying the hardware revision, including idle and power-saving behaviour.
- Error-free booting, reading and writing, with adequate power.
- A backup and a tested recovery procedure.

Following these tests, I may move pi-lazydog to the Samsung SSD with an ASMedia-based adapter. The original Lexar would remain available for recovery. As the destination drive is approximately 6 GB smaller, the disk image must first be safely shrunk using a separate copy.

An old business laptop with an internal SSD may also be a better fit for some server workloads than a Raspberry Pi dependent on an external USB system drive. That does not diminish the Raspberry Pi's value for electronics, GPIO and IoT projects; different tools suit different jobs.

*Linux compatibility is more than a phrase in a product description. Reliability has to be demonstrated in the configuration that will actually be used.*

**Status as of 21 December 2026:** AXAGON passed the whole-drive read test and the extended SMART self-test with the SSD kept active on Fedora. USB connection problems were observed with the tested Lexars and ORICO; disabling UAS reduced disconnections during short test intervals but did not solve the Lexar speed problem. The original Raspberry Pi freeze, long-term monitoring, AXAGON's suitability as a Raspberry Pi system drive, write testing, the exact cause of the idle-related aborts and vendor firmware information remain open. These observations cannot be used to condemn all products from Realtek, JMicron or ASMedia, and I have not independently authenticated the purchased units.

## Sources

- [Raspberry Pi official hardware documentation: USB boot hardware compatibility](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html)
- [Linux kernel command-line parameters: usb-storage.quirks](https://docs.kernel.org/admin-guide/kernel-parameters.html)
- [Linux USB mailing list: Lexar E300 21c4:b083, May 2026](https://lore-kernel.gnuweeb.org/linux-usb/2026050910-shopping-perceive-b23a@gregkh/T/)
- [Lexar E300 official product page](https://www.lexar.com/global/products/Lexar-E300-M-2-SSD-Enclosure/)
- [AXAGON ADSA-D25 official product page](https://www.axagon.eu/en/products/adsa-d25)
- [Smartmontools discussion: USB bridges and idle commands interrupting self-tests](https://sourceforge.net/p/smartmontools/mailman/smartmontools-support/thread/20090105020905.GA30840%40adsl-181.cshore.com/)
- [smartmontools: self-test status codes](https://github.com/smartmontools/smartmontools/blob/main/src/ataprint.cpp)

The marketing claims are based on the AliExpress descriptions of the products I purchased. The prices are from my AliExpress order records. The measurements are from my own Linux environment on 20–21 December 2026. The photographs are my own and depict my own hardware. Individual serial numbers are omitted from the published log extracts.

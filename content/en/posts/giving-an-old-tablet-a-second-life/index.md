---
title: "Giving an Old Tablet a Second Life – Extending Android's Lifespan with ADB"
date: 2026-12-14
summary: "Restoring an Android 8 tablet as a Grafana display with WebView 138, ADB, selective app disabling and local network isolation. A practical case study in digital sustainability."
translationKey: old-tablet-second-life
categories:
- engineering
tags:
- iot
- android
- adb
- grafana
- webview
- sustainability
- ewaste
- privacy
- digital-sovereignty
contentType: case-study
featured: false
status: active
draft: false
---

In 2024, I wrote about [repurposing old tablets as IoT displays](https://ollavarma-create.github.io/blog/en/posts/from-hobby-chickens-to-the-iot-world-part-3/). The idea was simple: if a device can still display temperatures, air quality and heating system information, why replace it? In December 2026, that principle was put to the test again.

The screen of my Teclast tablet was perfectly usable, but Grafana would no longer start in Fully Kiosk Browser. Rather than ordering another device, I connected the tablet to my Linux computer over USB and investigated.

![Grafana application file loading error before repair](tablet-error.webp)

*Before the repair: the Grafana HTML page reached the browser, but its application interface did not start.*

## Functional hardware, outdated browser engine

| Property | Value |
|---|---|
| Manufacturer and model | Teclast TLA002 |
| Device identifier | m30_m5p4_g |
| Android | 8.0.0 (API 26) |
| Security patch level | 2018-09-05 |
| RAM | 4 GB class; reported MemTotal 3,802,680 kB |
| Display | 2560 × 1600 |
| ABI | arm64-v8a, armeabi-v7a, armeabi |
| Fully Kiosk Browser | 1.60.1 |
| Grafana | 13.4.0 (e360c799ed) |

Fully Kiosk relies on Android WebView to display web content. Updating Fully Kiosk does not automatically update the browser engine. Android reported Chrome 109.0.5414.117 as the active provider; the standalone Google WebView was the disabled factory version 64.0.3282.137. The error message alone does not establish a particular JavaScript incompatibility, but changing the browser engine resolved the problem without changing Grafana.

## ADB: inspect before modifying

Android Debug Bridge (ADB) does not require a Google account or Google Play. On Fedora Linux:

```bash
sudo dnf install android-tools
```

Enable Developer Options on the tablet by tapping its build number seven times, enable USB debugging, and approve the computer's key on the tablet. Use a trusted computer. Check the connection with `adb devices` (do not publish the serial number).

```bash
adb shell getprop ro.product.model
adb shell getprop ro.build.version.release
adb shell getprop ro.product.cpu.abilist
adb shell dumpsys webviewupdate
adb shell pm list packages -d --user 0
```

The [audit script](tablet-audit.sh) also collects package states, memory, display, power settings and battery status. It makes no configuration changes. Run `bash tablet-audit.sh > tablet-audit.txt` and inspect the file before sharing it.

## Updating WebView without Google Play

According to the Chromium project, 138 is the final major release supporting Android 8 and 9. That does not make it an up-to-date or secure general-purpose browser in 2026.

The APK used here was [Android System WebView 138.0.7204.181](https://www.apkmirror.com/apk/google-inc/android-system-webview/android-system-webview-138-0-7204-181-release/android-system-webview-138-0-7204-181-3-android-apk-download/), package `com.google.android.webview`, versionCode `720418101`, Android 8–9 (API 26–28), ARM64 + ARM32. APKMirror is a third-party distributor; check the origin, signing certificate and available checksum. Never bypass Android's signature checks. Save the correct APK locally as `webview-138.apk`.

The first installation reported success, but Android reverted WebView to version 64. Android 7–9's fallback logic can disable the standalone WebView and remove its updates while Chrome is the selected provider. The behaviour is described in the [Chromium developer documentation](https://chromium.googlesource.com/chromium/src/+/refs/tags/126.0.6438.0/android_webview/docs/build-instructions.md).

The following sequence consolidates the successful troubleshooting steps. It applies to Android 7–9 devices of this kind where these packages are approved WebView providers. Package names, signatures and commands may differ on other devices. Back up the device and ensure that USB access works. Chrome is disabled, not removed from the system.

```bash
adb shell pm disable-user --user 0 com.android.chrome
adb shell cmd webviewupdate enable-redundant-packages
adb install -r ./webview-138.apk
adb shell pm enable --user 0 com.google.android.webview
adb shell cmd webviewupdate set-webview-implementation com.google.android.webview
adb shell dumpsys webviewupdate
```

Stop if a command fails. If the version does not change, inspect `dumpsys webviewupdate` and restore a working provider. The key lines in the tablet's final audit were:

```text
Fallback logic enabled: false
Current WebView package (name, version): (com.google.android.webview, 138.0.7204.181)
Preferred WebView package (name, version): (com.google.android.webview, 138.0.7204.181)
```

Grafana worked immediately after the repair and also after rebooting the tablet. No root privileges, replacement operating system or Google Play activation were required. WebView itself remains a Google-signed component.

### Rollback

If the new provider fails, re-enable the original Chrome package and select it again. The following is a proposed recovery procedure, not a rollback tested on this tablet. Check the output before disconnecting ADB.

```bash
adb shell pm enable --user 0 com.android.chrome
adb shell cmd webviewupdate set-webview-implementation com.android.chrome
adb shell dumpsys webviewupdate
```

To restore the original automatic fallback behaviour as well, first check `adb shell cmd webviewupdate help`. On older Android implementations the inverse command is `disable-redundant-packages`, where available. It may remove the WebView update, so use it only after confirming that Chrome works. Chrome 109, however, does not resolve the original Grafana display problem.

## Android with a narrowly defined purpose

A tablet need not be a general-purpose computer if its only task is displaying measurements. I had previously disabled many preinstalled apps and services because background activity interfered with the device's operation. The audit shows 24 disabled packages, including Chrome, Play Store, Play Services and Google Services Framework. Fully Kiosk is the only package returned by `pm list packages -3`.

Packages should not be removed blindly. This is the observed final state of one working device, **not a universal debloat list**. The audit does not establish the history of earlier changes or the network traffic generated by individual packages. Google WebView, the package installer and several system components remain enabled, along with vendor update and diagnostic packages.

Make changes individually. For instance, an unused YouTube app can generally be disabled and restored as follows, if it is installed:

```bash
adb shell pm disable-user --user 0 com.google.android.youtube
adb shell pm enable --user 0 com.google.android.youtube
```

Do not disable WebView, the system interface, settings, the package installer or other essential services. Disabling Play Services and other core components may break apps or device provisioning; do so only after careful consideration on a dedicated device. Test Wi-Fi, the display, the kiosk browser and reboot behaviour after each change.

<details>
<summary>Teclast TLA002: disabled packages in the audit (24)</summary>

```text
com.android.chrome
com.android.vending
com.google.android.apps.docs
com.google.android.apps.maps
com.google.android.apps.photos
com.google.android.apps.tachyon
com.google.android.backuptransport
com.google.android.calendar
com.google.android.configupdater
com.google.android.feedback
com.google.android.gm
com.google.android.gms
com.google.android.googlequicksearchbox
com.google.android.gsf
com.google.android.music
com.google.android.onetimeinitializer
com.google.android.partnersetup
com.google.android.printservice.recommendation
com.google.android.setupwizard
com.google.android.syncadapters.contacts
com.google.android.talk
com.google.android.tts
com.google.android.videos
com.google.android.youtube
```

</details>

## Fully Kiosk and the local network

Fully Kiosk can be installed from the developer's [APK download page](https://www.fully-kiosk.com/docs/en/getting-started/downloads). Set its Start URL to your own Grafana dashboard, use Grafana's kiosk view where appropriate and adjust brightness and refresh intervals to suit the task. Test launch after boot, screen sleep and recovery after a network interruption. Do not publish administration passwords or local addresses. Use a read-only Grafana account rather than giving the tablet administrator credentials.

I had previously observed tablet background network requests using Pi-hole, even while the device was idle. In my environment, changing MAC addresses also complicated address-based firewall rules. MAC randomisation protects privacy on public networks and is not, on its own, evidence of telemetry or intentional firewall evasion. Standard Android 8 randomised addresses during network discovery; Android 10 extended default randomisation to network connections. This audit does not establish the cause of the address changes on this particular tablet.

I would favour a separate IoT VLAN or SSID with default-deny policies for internet access and other LAN segments, covering both IPv4 and IPv6. Allow only Grafana and required local DNS and time services. Pi-hole complements a firewall but does not replace one. Check that the tablet cannot use cellular data or another network as an alternative route. Use HTTPS if the device can validate the server certificate; do not bypass certificate warnings.

```text
IoT sensors / Ouman EH-203 / Home Assistant
                   |
          Measurement data / InfluxDB
                   |
                 Grafana
                   |
         Restricted local network
                   |
     Teclast / Fully Kiosk / WebView
```

## Result and safety considerations

![Teclast tablet displaying the restored Grafana dashboard](tablet-working.webp)

*After the repair: outdoor temperature, energy consumption, room temperatures, CO₂ and district heating temperatures on one screen. Personal room labels have been redacted from the published photograph.*

The battery was at 25 °C and 92% charge during the audit. This is a snapshot, not a battery health assessment. Regularly check the condition of an old battery, swelling, charging safety and temperature. Use an appropriate charger and reduce display-on time where possible. Stop using the device if the battery swells or overheats. Disable USB debugging and revoke unnecessary ADB authorisations after completing the work.

The Android security patch dates from 2018, and WebView 138 is also obsolete. Restricted local network use reduces risk but does not eliminate it. I would not use this tablet for banking, email, open internet browsing or controlling critical systems. If a later Grafana release stops working, server-rendered images or a lightweight HTML dashboard may be the next solution.

## Digital sustainability is also a software design issue

The physical lifetime of hardware and the software support period are different things. When a functional display becomes unusable because of a frontend library or browser engine, the problem may be software-induced obsolescence rather than worn-out hardware.

Compatibility cannot be guaranteed forever: security and maintainability impose limits. Yet displaying a temperature should not require constant hardware replacement. Lightweight, locally operated interfaces and open APIs make it possible to give existing hardware a more specialised purpose for longer.

Reusing one tablet will not solve the electronic waste problem. It does, however, postpone the need to purchase a replacement and preserves the usefulness of existing hardware. The actual environmental impact was not measured here; energy consumption and battery condition also matter.

Sustainability is not always about acquiring new technology. Sometimes it is about understanding the technology we already have well enough not to replace it.

## References and further reading

- [Android Debug Bridge](https://developer.android.com/tools/adb)
- [Chromium: WebView providers](https://chromium.googlesource.com/chromium/src/+/refs/tags/133.0.6907.0/android_webview/docs/webview-providers.md) and [legacy fallback behaviour](https://chromium.googlesource.com/chromium/src/+/refs/tags/126.0.6438.0/android_webview/docs/build-instructions.md)
- [Chromium: end of Android 8–9 support](https://groups.google.com/a/chromium.org/g/chromium-dev/c/vEZz0721rUY)
- [APKMirror: tested WebView variant](https://www.apkmirror.com/apk/google-inc/android-system-webview/android-system-webview-138-0-7204-181-release/android-system-webview-138-0-7204-181-3-android-apk-download/)
- [Fully Kiosk: WebView compatibility](https://www.fully-kiosk.com/docs/en/faq/badweb)
- [AOSP: MAC address randomisation](https://source.android.com/docs/core/connect/wifi-mac-randomization)
- [Grafana documentation](https://grafana.com/docs/grafana/latest/)
- My own ADB audit and photographs, 14 December 2026.

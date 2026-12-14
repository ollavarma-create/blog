#!/usr/bin/env bash
# Read-only Android inventory. Run locally over a trusted USB connection.
# Usage: bash tablet-audit.sh > tablet-audit.txt
set -eu
command -v adb >/dev/null || { echo 'adb not found' >&2; exit 1; }
adb get-state | grep -qx device || { echo 'Connect one authorized device' >&2; exit 1; }
section() { printf '\n=== %s ===\n' "$1"; }
section 'DEVICE INFORMATION'
for key in ro.product.manufacturer ro.product.model ro.product.device ro.build.version.release ro.build.version.sdk ro.build.version.security_patch ro.product.cpu.abilist; do
  printf '%s: ' "$key"; adb shell getprop "$key"
done
section 'MEMORY'
adb shell cat /proc/meminfo | head -5
section 'DISPLAY'
adb shell wm size
adb shell wm density
section 'WEBVIEW'
adb shell dumpsys webviewupdate
section 'WEBVIEW PACKAGE'
adb shell dumpsys package com.google.android.webview | grep -E 'versionName|versionCode|primaryCpuAbi|secondaryCpuAbi' || true
section 'INSTALLED PACKAGES'
adb shell pm list packages --user 0 | sort
section 'ENABLED PACKAGES'
adb shell pm list packages -e --user 0 | sort
section 'DISABLED PACKAGES'
adb shell pm list packages -d --user 0 | sort
section 'ALL KNOWN PACKAGES'
adb shell pm list packages -u --user 0 | sort
section 'THIRD PARTY APPLICATIONS'
adb shell pm list packages -3 --user 0 | sort
section 'FULLY KIOSK'
adb shell dumpsys package de.ozerov.fully | grep -E 'versionName|versionCode' || true
section 'POWER AND DISPLAY SETTINGS'
for key in screen_off_timeout screen_brightness screen_brightness_mode accelerometer_rotation; do
  printf '%s: ' "$key"; adb shell settings get system "$key"
done
section 'GLOBAL SETTINGS'
for key in stay_on_while_plugged_in wifi_sleep_policy wifi_scan_always_enabled ble_scan_always_enabled auto_time auto_time_zone captive_portal_mode; do
  printf '%s: ' "$key"; adb shell settings get global "$key"
done
section 'BATTERY'
adb shell dumpsys battery

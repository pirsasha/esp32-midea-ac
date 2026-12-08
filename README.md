<div align="center">

<a href="https://pirogovx.ru">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/pirogovx-logo-horizontal-dark.webp">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/pirogovx-logo-horizontal.webp">
    <img src="docs/assets/pirogovx-logo-horizontal.webp" width="460" alt="PirogovX">
  </picture>
</a>

# PirogovX — Universal ESP32 AC Controller

Universal local-first air conditioner control · ESP32 · Home Assistant · MQTT · Matter · Zigbee

**English** | [Русский](README_RU.md)

[![Web installer](https://img.shields.io/badge/Web%20installer-flash.pirogovx.ru-2563eb?style=for-the-badge)](https://flash.pirogovx.ru)
[![License](https://img.shields.io/badge/License-Apache%202.0-0f766e?style=for-the-badge)](LICENSE)
[![ESP32](https://img.shields.io/badge/ESP32-C3%20%7C%20C6-e11d48?style=for-the-badge)](https://www.espressif.com/)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-Local%20control-41BDF5?style=for-the-badge)](https://www.home-assistant.io/)

<br>

[![Telegram](https://img.shields.io/badge/Telegram-@pirogovc-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/pirogovc)
[![YouTube](https://img.shields.io/badge/YouTube-@pirogovx-FF0000?style=flat-square&logo=youtube&logoColor=white)](https://www.youtube.com/@pirogovx)
[![Instagram](https://img.shields.io/badge/Instagram-@pirogovx-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/pirogovx/)

</div>

PirogovX replaces compatible air conditioners' original communication modules with an ESP32. Unlike an IR-only remote, a supported wired protocol can report actual device state, including changes made with the original remote.

**[Install firmware](https://flash.pirogovx.ru) · [Check your model](https://flash.pirogovx.ru) · [GitHub releases](https://github.com/pirsasha/esp32-midea-ac/releases) · [Request support](https://github.com/pirsasha/esp32-midea-ac/issues/new)**

> [!IMPORTANT]
> This repository is the public home of PirogovX and contains the original open-source Midea UART implementation, integration files and historical firmware packages. The newer universal firmware is distributed as prebuilt images through the web installer and the versioned packages below; its complete source code is not published here. The Apache-2.0 license applies to the code published in this repository, not automatically to every external firmware build.

## Universal firmware — C6 0.6.92 / C3 0.6.90 (December 2026)

**Preview, fresh installation only.** Old standalone builds are archived; existing OTA channels remain unchanged. Moving to the new C6 flash layout requires a full erase and new setup.

| Board | Integrations | Download |
|---|---|---|
| ESP32-C6 | Wi-Fi, BLE, MQTT, WQTT, Matter or Zigbee | [0.6.92 preview](https://github.com/pirsasha/esp32-midea-ac/releases/tag/v0.6.92) |
| ESP32-C3 | Wi-Fi, BLE, MQTT, WQTT | [0.6.90 bundle](release/universal-esp32c3/0.6.90/) |

[Browser installer](https://flash.pirogovx.ru/) · [Universal Zigbee2MQTT converter](zigbee2mqtt/pirogovx-universal-lab.mjs)

## Protocol registry

[Open protocol knowledge base](protocols/README.md)

17 registered driver variants (not 17 fully validated models):

| Family | Profiles |
|---|---|
| Midea UART / OEM | midea_profile3, midea_profile0, midea_profile2, midea_v3_classic, midea_osk103_legacy |
| TCL | tcl, tcl_4800 |
| Haier | haier_smartair2, haier_hon |
| Hisense | hisense_rs485 |
| Gree / JAX | gree, gree_4800 |
| AUX | aux |
| Tuya UART | tuya |
| Rusklimat | rusclimate |
| Samsung | samsung, samsung_nasa |

Midea profile2 is partial and not auto-probed. Samsung NASA supports passive identification or manual selection (no active probes) and requires a suitable RS-485 interface. Samsung/NASA are excluded from current Zigbee support; Haier and Rusklimat need more Zigbee command testing. Actual capabilities vary by model. [Compatibility and testing](docs/COMPATIBILITY.md).

## What's new

- One C6 firmware with mutually exclusive Matter and Zigbee integration modes; C3 universal Wi-Fi without either radio integration.
- Zigbee2MQTT capability descriptor v6 (converter supports v1–6), profile-specific controls and telemetry.
- TCL: eight fan modes (Auto, Quiet, Low, Low-Medium, Medium, Medium-High, High, Turbo), Display, Eco, Sleep, Health, Anti-mildew (cooling only), both swing axes.
- TCL settings preserved on temperature changes; unverified outdoor temperature is not exposed. Clean and I Feel remain unverified.
- Midea retains its native fan modes, presets and telemetry. Midea/TCL switching was confirmed on test hardware.
- Capability-aware Web, MQTT and Android controls; laboratory Zigbee startup and radio recovery improvements.
- Android 1.16-lab is a separate test app; signed production release is separate.

## Installation

1. Disconnect AC mains power and detach the ESP from the AC before connecting USB.
2. Open [flash.pirogovx.ru](https://flash.pirogovx.ru/) in Chrome or Edge, select C6 or C3. Use **Erase device** when migrating to the new C6 layout; settings and pairings will be lost.
3. Verify supply voltage and signal interface. Cross TX/RX and connect common GND. Typical universal UART pins: C6 TX7/RX6, C3 TX5/RX6; verify configuration. ESP32 GPIO uses 3.3 V logic. Use proper level shifting and never connect RS-485 directly to GPIO.
4. Configure Wi-Fi/profile in Web or Android. For Zigbee, install the new external converter, restart Zigbee2MQTT, then pair or interview the device.

[Installation files and checksums](docs/UNIVERSAL_0692.md) · [0.6.90 archive](docs/UNIVERSAL_0690.md) · [Historical Midea guide](MIDEA_GUIDE.md).

## Integrations and downloads

Local Web, Android and MQTT controls need no cloud. Optional WQTT/Alice and PirogovX Cloud depend on the build. Native ZHA and Zigbee OTA are not claimed for this universal build.

New Zigbee identity: `PirogovX / Universal-AC`. The old [esp-ac.js](zigbee2mqtt/esp-ac.js) is for historical ZB-MIDEA-AC devices, not the new universal firmware.

[Historical packages](release/) · [Historical GitHub Releases](https://github.com/pirsasha/esp32-midea-ac/releases).

## Help improve PirogovX

[Report a problem or suggest a model](https://github.com/pirsasha/esp32-midea-ac/issues/new) · [Telegram community](https://t.me/pirogovc)

Include the exact model, original module/app, ESP32 chip, firmware version, integration, observed behavior and sanitized logs. Please never publish Wi-Fi passwords, pairing secrets, MQTT credentials or account tokens. See [reporting and hardware validation](docs/COMPATIBILITY.md).

Contributions to open Midea code, integration files, documentation, translations and real-device test reports are welcome.

## Support the project ❤️

If PirogovX has been useful to you, you can support further development, hardware testing, protocol research and compatibility work.

### International crypto support

![USDT TRC20](https://img.shields.io/badge/USDT-TRON%20%2F%20TRC20-26A17B?style=flat-square)

```text
TU6h4ycD2cALZVTYidQxqigux5ce1swJv6
```

![USDT TON](https://img.shields.io/badge/USDT-TON-0098EA?style=flat-square)

```text
UQDhOx70Zg48VI2FzBc_3QvwdwOMXurkzgl8doFUgobpHDdZ
```

![Bitcoin](https://img.shields.io/badge/Bitcoin-BTC-F7931A?style=flat-square&logo=bitcoin&logoColor=white)

```text
1Q3koHNsypvvhrpRfSDxFZWAN3nwYRXuHt
```

> [!IMPORTANT]
> Always verify the **asset and network** before sending. Crypto transactions are irreversible. These addresses are for voluntary project support only.

Thank you for helping fund new hardware tests, protocol work and open-source development. ❤️

## License and credits

The published project code is [Apache-2.0](LICENSE). Commercial use, modification and redistribution are permitted under its terms; the license does not grant rights to the PirogovX brand. External firmware distributions may have separate terms and third-party obligations.

See [NOTICE](NOTICE), [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), [midea-msmart](https://github.com/0xbw/midea-msmart) and [MideaUART](https://github.com/dudanov/MideaUART).

[Website](https://pirogovx.ru) · [Original Midea guide](MIDEA_GUIDE.md) · [Русский](README_RU.md)

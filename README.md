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
[![ESP32](https://img.shields.io/badge/ESP32-C3%20%7C%20C6%20%7C%20H2-e11d48?style=for-the-badge)](https://www.espressif.com/)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-Local%20control-41BDF5?style=for-the-badge)](https://www.home-assistant.io/)

<br>

[![Telegram](https://img.shields.io/badge/Telegram-@pirogovc-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/pirogovc)
[![YouTube](https://img.shields.io/badge/YouTube-@pirogovx-FF0000?style=flat-square&logo=youtube&logoColor=white)](https://www.youtube.com/@pirogovx)
[![Instagram](https://img.shields.io/badge/Instagram-@pirogovx-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/pirogovx/)

</div>

PirogovX replaces compatible air conditioners' original communication modules with an ESP32. Unlike an IR-only remote, a supported wired protocol can report actual device state, including changes made with the original remote.

**[Install firmware](https://flash.pirogovx.ru) · [Check your model](https://flash.pirogovx.ru) · [GitHub releases](https://github.com/pirsasha/esp32-midea-ac/releases) · [Request support](https://github.com/pirsasha/esp32-midea-ac/issues/new)**

> [!IMPORTANT]
> This repository is the public home of PirogovX and contains the original open-source Midea UART implementation, integration files and historical firmware packages. The newer universal firmware is distributed as prebuilt images through the web installer; its complete source code is not published here. The Apache-2.0 license applies to the code published in this repository, not automatically to every external firmware build.

## Choose your firmware

| | Universal PirogovX | Open-source Midea |
|---|---|---|
| Best for | End users, broad protocol support | Developers, custom builds and Midea OEM |
| Installation | [Web installer](https://flash.pirogovx.ru) | [Original guide](MIDEA_GUIDE.md) / [Releases](https://github.com/pirsasha/esp32-midea-ac/releases) |
| Source code | Not fully published | [Source](main) · Apache-2.0 |
| Compatibility | Multiple protocol families; profile dependent | Midea UART and compatible OEM hardware |
| Updates | Installer / OTA where supported | Repository packages and compatible Zigbee OTA |

## Air conditioner compatibility

The electrical interface and protocol matter more than the brand printed on the case. A brand may ship several incompatible platforms.

| Protocol family | Status / scope |
|---|---|
| Midea UART / OEM (Royal Clima, Kentatsu, Hommyn, Neoline) | Open implementation; universal profiles listed |
| Midea legacy OSK103 / 0x64 | Dedicated installer profile; some models require pairing |
| TCL UART | Listed in installer |
| Haier SmartAir2 / hOn | Haier support listed; verify the exact protocol and model |
| Hisense / NewTek RS-485 | Dedicated installer profile; appropriate RS-485 interface required |
| Gree / JAX | Listed in universal installer |
| Samsung NASA F1/F2 | Listed in universal installer; use the correct electrical interface |
| Tuya UART / AUX | Development and validation; do not assume production availability |
| Rusklimat | Compatibility research / community testing |
| Electrolux | Model-specific requests and research; no blanket compatibility claim |

**Status key:** listed = advertised by the public installer, not proof of physical testing for every model; development/research = not a stable-release promise. A simulator or protocol-vector test is not a physical AC test. See the [compatibility and testing guide](docs/COMPATIBILITY.md) for reporting evidence. The [live installer](https://flash.pirogovx.ru) is the source for available builds.

## Smart home ecosystem

| Integration | How it works |
|---|---|
| Home Assistant | Local MQTT Discovery, Zigbee2MQTT or Matter, depending on firmware |
| MQTT / Node-RED | Your own broker and device-specific command/state topics |
| Matter | ESP32-C6 builds; exposed features depend on the selected profile and controller |
| Zigbee2MQTT | C6/H2 Midea router builds, OTA and device state |
| WQTT / Yandex Alice | Optional WQTT integration; cloud account required for that path |
| PirogovX Android | Local setup via Wi-Fi/BLE and control; download from the installer |
| PirogovX Cloud | Separate project for optional remote control; availability depends on the released firmware/app |
| ZHA | Contributions welcome; do not assume native support |

```mermaid
flowchart LR
    AC[Air conditioner] <-->|Wired protocol| ESP[ESP32]
    ESP <-->|Local MQTT| HA[Home Assistant / Node-RED]
    ESP <-->|Zigbee or Matter| SMART[Smart home controller]
    ESP <-->|Local Wi-Fi| APP[Android / web UI]
    ESP -.->|Optional supported service| CLOUD[Cloud integrations]
```

Depending on the exact device and firmware, capabilities may include power, HVAC mode, target temperature, fan speed, swing, presets, display/beep, room and outdoor temperature, local status feedback and OTA. Unsupported capabilities must not be assumed.

## ESP32 boards

| Board | Firmware options |
|---|---|
| ESP32-C3 | Wi-Fi / MQTT; compatible universal or model-specific profiles |
| ESP32-C6 | Universal multi-protocol, Wi-Fi / MQTT, selected Matter or Zigbee builds |
| ESP32-H2 | Dedicated Zigbee Midea builds; no Wi-Fi |

Not every protocol/integration combination is offered on every chip. Check the selected build before flashing.

## Install

1. Look up the exact indoor-unit model and communication interface at [flash.pirogovx.ru](https://flash.pirogovx.ru).
2. Connect the correct ESP32 board by USB to a computer running Chrome or Edge and select the matching firmware.
3. Disconnect USB and air conditioner mains power before wiring. Verify pinout, voltage, signal levels and interface against the selected profile.
4. Configure the supported integration: local web UI, Android app, MQTT, Matter or Zigbee, according to the build.

**Never reuse pin mappings or flash offsets from another profile.** See the [original Midea wiring and manual flashing guide](MIDEA_GUIDE.md). An apparent USB connector can carry a proprietary interface, not standard USB. ESP32 GPIO uses 3.3 V logic; use an appropriate level shifter or isolated transceiver as required.

## Downloads and updates

- Latest available universal builds: [browser installer](https://flash.pirogovx.ru).
- Historical packages and Zigbee OTA: [GitHub Releases](https://github.com/pirsasha/esp32-midea-ac/releases), [release/](release/).
- Zigbee converter: [zigbee2mqtt/esp-ac.js](zigbee2mqtt/esp-ac.js). Upstream converter and image submissions were merged: [converter #12918](https://github.com/Koenkk/zigbee-herdsman-converters/pull/12918), [image #5414](https://github.com/Koenkk/zigbee2mqtt.io/pull/5414). Older Zigbee2MQTT releases may still need the external converter.

GitHub packages are not necessarily the latest universal version. Future public release notes should include board/profile, version, checksums, test status and known limitations.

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

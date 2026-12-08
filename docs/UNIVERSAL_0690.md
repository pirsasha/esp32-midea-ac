# Universal firmware 0.6.90 / Универсальная прошивка

**Preview / предварительная версия** — 8 December 2026.

- [ESP32-C6 package](../release/universal-esp32c6/0.6.90/) — Wi-Fi, Matter or Zigbee
- [ESP32-C3 package](../release/universal-esp32c3/0.6.90/) — Wi-Fi
- [Zigbee2MQTT converter](../zigbee2mqtt/pirogovx-universal-lab.mjs)
- [Browser installer](https://flash.pirogovx.ru/)

These binary distributions are identical to the prepared WebFlash 0.6.90 packages. The complete universal source is not included in this repository. The historical open Midea implementation remains available under its existing license. Third-party license obligations remain applicable.

## Flashing / Прошивка

**Fresh install only. Do not OTA-flash this C6 package onto an older layout.** The C6 NVS partition moves to 0x3f0000 (64 KiB) and dedicated Zigbee storage is added. Full flash erase destroys old configuration, accounts and pairings. Back up anything required before migrating. Never flash a connected live AC; disconnect mains and detach the ESP.

**Только чистая установка. Не обновляйте старую C6 через OTA этим пакетом.** NVS перенесён; добавлены разделы Zigbee. Полное стирание удалит настройки и сопряжения. Сохраните нужные данные до миграции, обесточьте кондиционер и отсоедините ESP.

The browser installer is recommended. For a manual installation, verify the chip, port and all SHA256SUMS before erasing; use the exact offsets from the matching manifest. Do not use an old manifest with new binaries.

| Offset | C6 | C3 |
|---|---|---|
| 0x00000 | bootloader.bin | bootloader.bin |
| 0x08000 | partition-table.bin | partition-table.bin |
| 0x0f000 | ota_data_initial.bin | ota_data_initial.bin |
| 0x20000 | universal_ac_c6_product.bin | universal_ac_c3_product.bin |
| 0x2f0000 | recovery.bin | — |

C6 main is at 0x20000, never at the recovery offset. C3 uses its own A/B partition table. Both packages target 4 MB flash. Never mix files from different boards or builds.

## Zigbee2MQTT

New C6 identity: manufacturer PirogovX, modelID Universal-AC. Install the supplied .mjs as an external converter using the [Zigbee2MQTT instructions](https://www.zigbee2mqtt.io/advanced/more/external_converters.html), restart Zigbee2MQTT, pair or interview the device. The capabilities descriptor is version 6; older versions 1–5 remain understood. Exposed functions depend on the detected AC profile. Matter and Zigbee cannot run simultaneously. Keep the historical esp-ac.js for ZB-MIDEA-AC; it is not the universal converter.

## Validation / Проверки

| Check | Result |
|---|---|
| 0.6.90 C6 and C3 builds | Compiled successfully; images fit their main partitions |
| Bundle integrity | All nine binary artifacts match metadata SHA256 and sizes |
| Predecessor 0.6.89 laboratory firmware | 17,300 host checks, 0 failures |
| Zigbee profile matrix | 15,874 checks across 17 registered profiles; two profiles excluded from Zigbee |
| WebFlash browser selection | 52 checks passed (RU/EN and stale catalog) |
| Android 1.16-lab unit suite | 1,270 tests, 0 failures |
| Hardware | Predecessor C6 flashed and booted; Midea/TCL switching confirmed by owner |

The exact 0.6.90 clean installation, long-running Zigbee stability and complete Matter/OTA recovery HIL are still pending. Not every profile or capability is hardware-tested. No automatic legacy OTA migration, no native ZHA claim and no Zigbee OTA claim for the new universal build. Samsung/NASA are excluded from current Zigbee support, and additional command testing is required for Haier/Rusklimat.

## SHA256

| File | SHA256 |
|---|---|
| C6 main | `acbb3a70c0b6e24c08230ce0a0b5c949e40dd7b926b037947bebeecffe265e55` |
| C3 main | `6205fa6e741325bde4d9fc822dfea26b15bb5a7e7cf42bebac611db232da2100` |
| Universal converter | `1480809be6c0bfe9f931797ab280e9fe2e6085a16177999f82005b36defde143` |

See each bundle's SHA256SUMS.txt and release-metadata.json for the remaining hashes and build provenance. Historical OTA URLs are untouched.

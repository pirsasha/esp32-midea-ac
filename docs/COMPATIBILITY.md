# Compatibility and testing

[Project home](../README.md) · [Русский](COMPATIBILITY_RU.md)

Use the [live model catalog and installer](https://flash.pirogovx.ru) to choose available firmware. Brand names alone do not determine compatibility.

## Evidence levels

| Level | Required evidence |
|---|---|
| Physical AC verified | Exact indoor-unit model, hardware revision if known, ESP32 board, firmware version and results of actual command/state tests |
| Hardware bench / emulator | ESP32 connected to an emulator or bench; list tested commands and whether real AC hardware was absent |
| Protocol-vector tests | Parser/encoder or captured-frame tests only; not a physical device claim |
| Experimental | Implementation or investigation without sufficient validation |
| Requested | Model reported by community; no verified implementation yet |

A successful detection is not proof that commands work. A compatible model is not proof that all features work.

## Submit a report

Open a [GitHub issue](https://github.com/pirsasha/esp32-midea-ac/issues/new) or contact [Telegram](https://t.me/pirogovc). Include:

- Manufacturer, exact indoor-unit model and original communication module/app.
- ESP32 chip/board, firmware version and selected profile.
- Connector, verified signal voltage/interface, wiring (without guessing).
- Whether detection, power, mode, target temperature, fan, swing and status feedback work; mark each untested feature.
- Whether tested on a real AC, emulator or packet capture, and which integration was used.
- Sanitized logs and reproducible steps, if available.

Disconnect mains before wiring. Do not probe unknown voltage interfaces without proper equipment. Remove Wi-Fi passwords, MQTT credentials, QR pairing data, account tokens and identifiers that can expose your account from logs or screenshots.

Do not issue unsupported commands. Stop if the unit behaves unexpectedly. A stable designation requires evidence for the exact build and supported features.

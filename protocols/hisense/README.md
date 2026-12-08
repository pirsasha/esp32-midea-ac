# Hisense / Kelon RS-485

[Русский](README_RU.md) · [Protocol index](../README.md)

**Profiles:** `hisense_rs485`

**Interface:** 9600 8N1, RS-485 transceiver

Logical frame starts F4 F5 and ends F4 FB. Length = byte 4 + 9. 16-bit BE checksum sums bytes from offset 2 up to (excluding) checksum. Escape internal F4 by doubling it. Command byte 13: poll 66, write 65. Poll vector: `F4 F5 00 40 0C 00 00 01 01 FE 01 00 00 66 00 00 00 01 B3 F4 FB`. Logical offsets: fan 16, sleep 17, power/mode 18, target 19, room 20, pipe 21, outdoor 44. These offsets are driver interpretations, not guaranteed across revisions. Need real model captures (Hisense/NewTek/Ballu), electrical verification and extended telemetry. Reference: https://github.com/Druidblack/AC-Hisense

Offsets are zero-based; capture passively first. Never connect ESP32 directly to unknown signal levels or RS-485.

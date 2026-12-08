# Haier SmartAir2

[Русский](README_RU.md) · [Protocol index](../README.md)

**Profiles:** `haier_smartair2`

**Interface:** 9600 8N1

Sync FF FF. Logical header: length, flags, five reserved bytes, type; payload; additive checksum (including inserted 55 after FF), optional CRC16 (0xA001, init 0, big endian on wire). Escape FF as FF 55. Control type 01, status 02. Poll subcommand 4D01, power on/off 4D02/4D03, control 4D5F with 24 control bytes. Use validated observed state as SET baseline. Host regression; real Zigbee command confirmation pending. Need model-specific startup, sensors, louvers and presets.

Offsets are zero-based; capture passively first. Never connect ESP32 directly to unknown signal levels or RS-485.

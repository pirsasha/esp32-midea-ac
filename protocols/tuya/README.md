# Tuya MCU UART

[Русский](README_RU.md) · [Protocol index](../README.md)

**Profiles:** `tuya`

**Interface:** 9600 8N1

Frame 55 AA | version | command | length BE16 | payload | SUM8. Checksum is sum of all preceding bytes mod 256. Host version 00, MCU 03. 00 heartbeat, 06 SET, 07 DP report, 08 query-all. DP = ID, type, length BE16, value. Types: 0 raw, 1 bool, 2 value, 3 string, 4 enum, 5 bitmap. Example driver mapping: 1 power, 2 target, 3 room, 4 mode, 5 fan, 8 eco, 101 sleep, 104 display, 106/107 swing. These IDs are not universal; observe the device's DP map first. Heartbeat, unknown DPs or empty reports must not mark AC ready. Emulator/session tests; need physical startup sequences and per-model DP captures.

Offsets are zero-based; capture passively first. Never connect ESP32 directly to unknown signal levels or RS-485.

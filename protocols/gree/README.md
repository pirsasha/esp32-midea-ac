# Gree / JAX

[Русский](README_RU.md) · [Protocol index](../README.md)

**Profiles:** `gree, gree_4800`

**Interface:** 9600 8N1 / 4800 8E1

Frame 7E 7E | LEN | DATA[LEN−1] | SUM8. LEN counts data and checksum. Checksum = LEN + sum(DATA) mod 256. Control length field 2C, byte 7 command 00 query / AF apply, byte 8 mode/fan, byte 9 (C−16)<<4, byte 10 display, byte 12 swing. Status length fields 2F/31: byte 8 power/mode/fan, byte 9 target, byte 46 room/2, byte 48 evaporator/2 where present. JAX capture evidence; check 4800 revisions and optional fields independently. Open: outdoor sensor, presets and revision-specific framing.

Offsets are zero-based; capture passively first. Never connect ESP32 directly to unknown signal levels or RS-485.

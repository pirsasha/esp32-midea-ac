# RusClimate / GoldStar

[Русский](README_RU.md) · [Protocol index](../README.md)

**Profiles:** `rusclimate`

**Interface:** 9600 8N1

Poll `AA 02 01 AD`. Status: 22 bytes, AA 14 01, last byte SUM8 over preceding 21. SET/ACK type 02 is not confirmed status. Offsets: byte 3 power, byte 7 mode (0 auto/1 cool/2 dry/3 heat/4 fan), byte 9 fan, byte 10 target, byte 11 room; byte 8 flags sleep=1, health=2, quiet=4, turbo=8, display=16. Preserve unknown fields; confirm against fresh status. Emulator UART tests, physical subscriber appliance testing pending. Reference: https://github.com/yuschkof/rusklimat-esphome

Offsets are zero-based; capture passively first. Never connect ESP32 directly to unknown signal levels or RS-485.

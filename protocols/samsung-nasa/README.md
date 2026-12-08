# Samsung NASA F1/F2 and legacy Samsung

[Русский](README_RU.md) · [Protocol index](../README.md)

**Profiles:** `samsung_nasa, samsung`

**Interface:** 9600 8E1 (NASA, RS-485)

NASA frame: 32 | size BE16 (= total−2) | SRC 3B | DST 3B | command 3B | count | messages | CRC16 BE | 34. CRC16-CCITT 0x1021, init 0, MSB-first over offsets 3 through length−4 inclusive. Message number BE16, type bits 9–10 select 1/2/4-byte value or structure. 4000 power, 4001 mode, 4006 fan, 4011 vertical swing, 407E horizontal, 4201 target, 4204 room, 8204 outdoor (signed °C×10), 8413 power candidate, 8414 cumulative value. Listen passively; no active probes. Target actual indoor address, never broadcast SET. Legacy samsung EU-OSK103 is a diagnostic skeleton, control disabled; distinct from NASA. Both excluded from Zigbee. Multi-unit host tests; physical verification pending. References: https://github.com/Aranyalma2/SamsungNASA and https://github.com/omerfaruk-aran/esphome_samsung_hvac_bus

Offsets are zero-based; capture passively first. Never connect ESP32 directly to unknown signal levels or RS-485.

# Haier hOn

[Русский](README_RU.md) · [Protocol index](../README.md)

**Profiles:** `haier_hon`

**Interface:** 9600 8N1

Same Haier FF FF framing and escaping as SmartAir2; CRC flag 0x40. Optional CRC16 reflected 0xA001, init 0, big endian. Poll 4D01, SET 6001 with 10 control bytes. Parser expects at least 18 sensor bytes after control. Do not assume SmartAir2 offsets match hOn. Need verified model-specific sensor scales, startup, fixed swing positions and Zigbee command confirmation; host regression only for these paths.

Offsets are zero-based; capture passively first. Never connect ESP32 directly to unknown signal levels or RS-485.

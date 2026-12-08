# AUX

[Русский](README_RU.md) · [Protocol index](../README.md)

**Profiles:** `aux`

**Interface:** 4800 8E1

Frame BB 00 TYPE ... LEN at byte 6; 8-byte header, LEN payload bytes, two-byte BE checksum. Sum BE 16-bit words, pad odd payload with zero, fold carry and invert. Observed heartbeat: `BB 00 01 00 00 01 00 00 43 FE`. TYPE 07 CMD 11 indoor status (25 bytes); 07/21 sensors (34 bytes); 07/01 ACK. TYPE 06 CMD 11/21 polls, 06/01 SET. Heartbeat and ACK are not proof of state. Live heartbeat and host tests; verify actual commands and temperature mapping. Public reference: https://github.com/GrKoR/AUX_HVAC_Protocol

Offsets are zero-based; capture passively first. Never connect ESP32 directly to unknown signal levels or RS-485.

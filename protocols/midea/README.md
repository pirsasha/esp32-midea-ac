# Midea UART / OEM

[Русский](README_RU.md) · [Protocol index](../README.md)

**Profiles:** `midea_profile3, midea_profile0, midea_profile2, midea_v3_classic, midea_osk103_legacy`

**Interface:** 9600 8N1

Frame: AA | length | AC | b3 | 00 00 00 00 | b8 | message type | payload | CRC8 | checksum. Total length is byte 1 + 1. Payload CRC8 uses reflected polynomial 0x8C (normal 0x31). Final checksum is the negative sum modulo 256 of bytes 1 through the byte before checksum.

Header b3/b8: profile0 = 00/00, profile2 = 00/02 (partial, no auto-probe), profile3 = 00/03, classic = (length XOR AC)/00, OSK103 legacy = 00/03 plus BB heartbeat and legacy quirks.

B1 short discovery vector: `AA 0D AC 00 00 00 00 00 00 03 B1 00 C6 CD`. Poll payload starts 41 81. 0x64 provisioning and 0x0D module-network status are not AC status. Some Royal Clima models require a pairing request from the remote (LED seven times).

In normal C0 status, payload bytes 11/12 are indoor/outdoor temperature candidates. Do not reuse that layout blindly for A0: issue #4 reports that A0 bytes differ. C1 energy decoding varies by model. Verify outdoor/energy availability and scaling before claiming support.

Open questions: A0 notification layout, C1 selector/energy scaling, legacy pairing timing, ECO bits, model-specific presets. Evidence: physical Midea/TCL switching reported; host vectors and UART emulator handshake tests. Not all five variants tested on appliances.

## Public references

- https://github.com/0xbw/midea-msmart
- https://github.com/dudanov/MideaUART
- https://github.com/pirsasha/esp32-midea-ac/issues/4

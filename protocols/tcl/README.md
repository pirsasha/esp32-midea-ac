# TCL / TCL 4800

[Русский](README_RU.md) · [Protocol index](../README.md)

**Profiles:** `tcl, tcl_4800`

**Interface:** 9600 8E1 / 4800 8E1

Frame: BB | address | sequence | type | payload length | payload | XOR. Total bytes = byte 4 + 6. XOR all preceding bytes. Read-only query: `BB 00 01 04 02 01 00 BD`. Status type 04; observed 61/65-byte variants. SET type 03, 35 bytes.

Status offsets (zero based): byte 7 bits 0–3 mode (1 cool, 2 fan, 3 dry, 4 heat, 5 auto), bit 4 power, bit 5 display, bit 6 eco, bit 7 turbo; byte 8 low nibble target +16, bits 4–6 fan; byte 9 bit 2 inverted health (candidate), bit 3 anti-mildew; byte 19 bit 0 sleep; byte 33 bit 7 quiet. Byte 10 bits 5/6 horizontal/vertical swing; offsets 51/52 are additional observed swing indicators.

SET: byte 7 bit 2 power, bit 5 beep, bit 6 display, bit 7 eco; byte 8 low nibble mode, bits 4/5 health/anti-mildew, bits 6/7 turbo/quiet; byte 9 target encoded as 31−C; byte 10 bits 0–2 fan. SET fan codes auto=0, low=2, low-medium=6, medium=3, medium-high=7, high=5. Quiet/turbo are modifiers. Preserve other observed settings when changing a single field. Anti-mildew is cooling-only.

Open questions: outdoor temperature (byte 35 minus 20 is a hypothesis), Clean, I Feel, model-specific health polarity and swing confirmation. Physical TCL captures and host regression exist; verify each feature on your unit.

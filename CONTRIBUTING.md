# Contributing protocol research

[Русский](CONTRIBUTING_RU.md) · [Protocol index](protocols/README.md)

Open an issue or pull request. Include exact AC indoor model and revision, original module, electrical interface (UART voltage or RS-485), baud/data/parity/stop, firmware version, direction convention, and evidence category (physical capture, emulator, synthetic, external reference).

Provide sanitized CSV: timestamp_ms,direction,length,hex,action. Direction is relative to the ESP/module (RX = from AC). Record a baseline, change one parameter using normal controls, record after state and repeat. Include checksum validation, proposed byte/bit offsets (zero-based), units, signedness, scaling and whether a value was actually observed. Mark ambiguous bytes as unknown.

Never publish credentials, personal device identifiers, pairing secrets or proprietary dumps. Do not submit unsafe electrical connections or experimental writes to an appliance. For a new mapping, include an offline test and negative/invalid frame example. Use your own work or cite compatible sources. See LICENSE and THIRD_PARTY_NOTICES.md.

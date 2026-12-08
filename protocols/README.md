# Air conditioner wire protocol knowledge base

[Русский](README_RU.md) · [Project](../README.md)

Community research notes for the universal PirogovX firmware C6 0.6.92 / C3 0.6.90 preview. This is an independent, incomplete description of driver behavior, not an official manufacturer's specification. Electrical compatibility and every feature must be verified on the exact appliance.

| Family | Registered variants | Notes |
|---|---:|---|
| [Midea UART / OEM](midea/README.md) | 5 | Research and validation |
| [TCL](tcl/README.md) | 2 | Research and validation |
| [Haier SmartAir2](haier-smartair2/README.md) | 1 | Research and validation |
| [Haier hOn](haier-hon/README.md) | 1 | Research and validation |
| [Hisense RS-485](hisense/README.md) | 1 | Research and validation |
| [Gree / JAX](gree/README.md) | 2 | Research and validation |
| [AUX](aux-uart/README.md) | 1 | Research and validation |
| [Tuya MCU](tuya/README.md) | 1 | Research and validation |
| [RusClimate / GoldStar](rusclimate/README.md) | 1 | Research and validation |
| [Samsung / NASA](samsung-nasa/README.md) | 2 | Research and validation |

17 registered profiles total; the legacy Samsung profile is diagnostic-only and Midea profile2 is partial. NASA passive identification is distinct from active probing. Samsung/NASA are excluded from Zigbee in the current preview. Host and emulator tests do not establish appliance compatibility.

## How to contribute

See [CONTRIBUTING.md](../CONTRIBUTING.md). Capture the original remote/module behavior passively, change one parameter at a time, and record TX/RX separately. Do not submit passwords, tokens, pairing secrets, serial numbers or private device addresses. Clearly label observed fields, candidate interpretations and synthetic vectors. Do not send unknown commands to a live appliance. Disconnect mains before installing hardware; verify supply and voltage levels. Use an appropriate transceiver for RS-485.

[Offline checksum examples](check_vectors.py) and [fixtures](vectors.json) validate framing only, not complete semantic decoding. No full universal firmware source is published here. Contributions must be yours to share and compatible with the repository license.

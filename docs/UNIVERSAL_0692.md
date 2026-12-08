# Universal AC — ESP32-C6 0.6.92 / ESP32-C3 0.6.90 (Preview)

[Protocol knowledge base](../protocols/README.md) · [База протоколов](../protocols/README_RU.md) · [GitHub downloads](https://github.com/pirsasha/esp32-midea-ac/releases/tag/v0.6.92) · [Browser installer](https://flash.pirogovx.ru/)

## English

C6 0.6.92 is a fresh-install preview; C3 remains 0.6.90. The C6 changes confirm local OTA health during onboarding and before Wi-Fi wait, make Matter opt-in on new installations while preserving existing preferences, and reject cloud bootstrap when the contiguous TLS heap is insufficient. Matter and Zigbee are mutually exclusive. The converter remains the same profile-aware version as 0.6.90. The 17-profile driver registry and its limitations are documented in the protocol knowledge base.

**Fresh installation only.** Erase the whole C6 flash when migrating from an older partition layout. Settings and pairings are lost. Do not use these binaries for legacy-layout OTA. Historical OTA channels are unchanged. The exact binaries match their WebFlash release metadata (five C6 and four C3 artifacts); this is not a claim of full physical HVAC, long-run Zigbee or Matter/OTA recovery validation.

## Русский

C6 0.6.92 — предварительная версия для новой установки; C3 остаётся на 0.6.90. Для C6 исправлены подтверждение работоспособности локальной OTA при первичной настройке и перед ожиданием Wi-Fi, выбор Matter при новой установке (сохранённая настройка не меняется) и отказ от Cloud bootstrap при недостаточном непрерывном блоке памяти для TLS. Matter и Zigbee не работают одновременно. Конвертер Zigbee2MQTT соответствует версии 0.6.90. 17 вариантов драйверов и ограничения описаны в базе протоколов.

**Только чистая установка.** При переходе со старой разметки C6 полностью сотрите флеш-память; настройки и сопряжения будут потеряны. Не используйте эти образы для OTA старой разметки. Исторические OTA-каналы не изменены. Сверены пять бинарников C6 и четыре C3 с release-metadata WebFlash. Полная проверка реального кондиционера, длительной работы Zigbee и восстановления Matter/OTA ещё не подтверждена.

## SHA-256

See SHA256SUMS.txt inside each archive and the checksums attached to the GitHub release. / Контрольные суммы внутри архивов и в файле релиза.

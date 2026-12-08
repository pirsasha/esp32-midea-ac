<div align="center">

<a href="https://pirogovx.ru">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/pirogovx-logo-horizontal-dark.webp">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/pirogovx-logo-horizontal.webp">
    <img src="docs/assets/pirogovx-logo-horizontal.webp" width="460" alt="PirogovX">
  </picture>
</a>

# PirogovX — Universal ESP32 AC Controller

Универсальная платформа локального управления кондиционерами · ESP32 · Home Assistant · MQTT · Matter · Zigbee

[English](README.md) | **Русский**

[![Web installer](https://img.shields.io/badge/Web%20installer-flash.pirogovx.ru-2563eb?style=for-the-badge)](https://flash.pirogovx.ru)
[![License](https://img.shields.io/badge/License-Apache%202.0-0f766e?style=for-the-badge)](LICENSE)
[![ESP32](https://img.shields.io/badge/ESP32-C3%20%7C%20C6-e11d48?style=for-the-badge)](https://www.espressif.com/)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-Local%20control-41BDF5?style=for-the-badge)](https://www.home-assistant.io/)

<br>

[![Telegram](https://img.shields.io/badge/Telegram-@pirogovc-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/pirogovc)
[![YouTube](https://img.shields.io/badge/YouTube-@pirogovx-FF0000?style=flat-square&logo=youtube&logoColor=white)](https://www.youtube.com/@pirogovx)
[![Instagram](https://img.shields.io/badge/Instagram-@pirogovx-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/pirogovx/)

</div>

PirogovX заменяет штатный модуль связи совместимого кондиционера платой ESP32. В отличие от ИК-пульта, проводной протокол позволяет получать фактическое состояние кондиционера, включая изменения со штатного пульта, если это поддерживает конкретная модель.

**[Прошить ESP32](https://flash.pirogovx.ru) · [Проверить модель](https://flash.pirogovx.ru) · [Релизы GitHub](https://github.com/pirsasha/esp32-midea-ac/releases) · [Запросить поддержку](https://github.com/pirsasha/esp32-midea-ac/issues/new)**

> [!IMPORTANT]
> Этот репозиторий — публичная страница проекта PirogovX с открытой исходной реализацией Midea UART, файлами интеграций и историческими пакетами прошивок. Новая универсальная прошивка распространяется готовыми образами через веб-установщик и версионные пакеты ниже; её полные исходники здесь не опубликованы. Apache-2.0 распространяется на опубликованный здесь код, а не автоматически на все внешние сборки.

## Универсальная прошивка — C6 0.6.92 / C3 0.6.90 (декабрь 2026)

**Предварительная версия для новой установки.** Старые отдельные сборки больше не развиваются; их файлы и OTA-каналы сохранены. Переход на новую разметку C6 требует полного стирания памяти и повторной настройки.

| Плата | Интеграции | Загрузка |
|---|---|---|
| ESP32-C6 | Wi-Fi, BLE, MQTT, WQTT, Matter или Zigbee | [0.6.92 Preview](https://github.com/pirsasha/esp32-midea-ac/releases/tag/v0.6.92) |
| ESP32-C3 | Wi-Fi, BLE, MQTT, WQTT | [Пакет 0.6.90](release/universal-esp32c3/0.6.90/) |

[Прошивка через браузер](https://flash.pirogovx.ru/) · [Новый конвертер Zigbee2MQTT](zigbee2mqtt/pirogovx-universal-lab.mjs)

## Протоколы кондиционеров

17 зарегистрированных вариантов драйверов, а не 17 гарантированно поддерживаемых моделей.

[Open protocol knowledge base / База протоколов](protocols/README_RU.md)

| Семейство | Профили |
|---|---|
| Midea UART / OEM | midea_profile3, midea_profile0, midea_profile2, midea_v3_classic, midea_osk103_legacy |
| TCL | tcl, tcl_4800 |
| Haier | haier_smartair2, haier_hon |
| Hisense | hisense_rs485 |
| Gree / JAX | gree, gree_4800 |
| AUX | aux |
| Tuya UART | tuya |
| Rusklimat | rusclimate |
| Samsung | samsung, samsung_nasa |

Midea profile2 — частичная реализация без автоопроса. Samsung NASA (F1/F2) определяется пассивно или выбирается вручную (без активных проб) и требует интерфейс RS-485. Samsung/NASA исключены из текущей поддержки Zigbee. Haier и Rusklimat требуют дополнительных проверок команд Zigbee. Возможности зависят от конкретной модели. [Совместимость и тестирование](docs/COMPATIBILITY_RU.md).

## Что нового

- Одна прошивка C6 с выбором Matter или Zigbee (не одновременно). C3 — универсальная Wi-Fi.
- Zigbee2MQTT: дескриптор v6, конвертер поддерживает v1–6, функции и датчики зависят от обнаруженного профиля.
- TCL: Auto, Quiet, Low, Low-Medium, Medium, Medium-High, High, Turbo; Display, Eco, Sleep, Health, Anti-mildew (только охлаждение); оба направления жалюзи.
- Сохранение настроек TCL при изменении температуры. Неподтверждённая наружная температура не показывается. Clean и I Feel ещё не подтверждены.
- Midea сохраняет собственные скорости, пресеты и телеметрию. Переключение Midea/TCL подтверждено на тестовом оборудовании.
- Web, MQTT и Android учитывают возможности профиля. Исправления запуска Zigbee и восстановления радиосвязи на лабораторной C6.
- Android 1.16-lab — отдельное тестовое приложение; подписанный релиз готовится отдельно.

## Установка

1. Обесточьте кондиционер, отсоедините ESP от кондиционера, подключите ESP по USB к компьютеру.
2. Откройте [flash.pirogovx.ru](https://flash.pirogovx.ru/) в Chrome или Edge, выберите C6 или C3. Для перехода на новую разметку C6 обязательно **Erase device**. Настройки и сопряжения будут удалены.
3. Проверьте питание и электрический интерфейс. TX подключается к RX, RX к TX, общий GND. Типовые UART GPIO универсальной сборки: C6 TX7/RX6, C3 TX5/RX6; проверьте конфигурацию. Логика ESP32 — 3,3 В; применяйте согласование уровней. Не подключайте RS-485 напрямую к GPIO.
4. Настройте Wi-Fi и профиль через Web или Android. Для Zigbee включите соответствующую интеграцию, установите конвертер, перезапустите Zigbee2MQTT и выполните сопряжение или Interview.

[Ручная установка и контрольные суммы](docs/UNIVERSAL_0692.md) · [Архив 0.6.90](docs/UNIVERSAL_0690.md) · [Историческая инструкция Midea](MIDEA_GUIDE_RU.md).

## Интеграции и загрузки

Локальное управление через Web, Android и MQTT не требует облака. WQTT/Алиса и PirogovX Cloud — опциональные интеграции в поддерживаемых сборках. Штатная поддержка ZHA и Zigbee OTA новой универсальной сборки пока не заявлена.

Новый Zigbee ID: `PirogovX / Universal-AC`. Старый [esp-ac.js](zigbee2mqtt/esp-ac.js) предназначен для прежних устройств ZB-MIDEA-AC. Не заменяйте им новый конвертер.

[Исторические пакеты](release/) · [Исторические релизы GitHub](https://github.com/pirsasha/esp32-midea-ac/releases).

## Помочь проекту

[Сообщить о проблеме или предложить модель](https://github.com/pirsasha/esp32-midea-ac/issues/new) · [Сообщество в Telegram](https://t.me/pirogovc)

Укажите точную модель, штатный модуль/приложение, плату ESP32, версию прошивки, интеграцию, наблюдаемое поведение и обезличенные логи. Не публикуйте пароли Wi-Fi, секреты сопряжения, MQTT-учётные данные и токены. [Инструкция по отчётам и испытаниям на реальном оборудовании](docs/COMPATIBILITY_RU.md).

Приветствуются исправления открытой Midea-реализации, интеграций, документации, переводы и отчёты о тестах на реальных кондиционерах.

## Поддержать проект ❤️

Если PirogovX оказался полезен, можно поддержать дальнейшую разработку, покупку оборудования для тестов, исследование протоколов и добавление новых моделей кондиционеров.

### Поддержать в России

<div align="center">

[![CloudTips](https://img.shields.io/badge/Поддержать-CloudTips-7C3AED?style=for-the-badge&logo=heart&logoColor=white)](https://pay.cloudtips.ru/p/b9d5fc99)

</div>

### Криптовалюта

![USDT TRC20](https://img.shields.io/badge/USDT-TRON%20%2F%20TRC20-26A17B?style=flat-square)

```text
TU6h4ycD2cALZVTYidQxqigux5ce1swJv6
```

![USDT TON](https://img.shields.io/badge/USDT-TON-0098EA?style=flat-square)

```text
UQDhOx70Zg48VI2FzBc_3QvwdwOMXurkzgl8doFUgobpHDdZ
```

![Bitcoin](https://img.shields.io/badge/Bitcoin-BTC-F7931A?style=flat-square&logo=bitcoin&logoColor=white)

```text
1Q3koHNsypvvhrpRfSDxFZWAN3nwYRXuHt
```

> [!IMPORTANT]
> Перед отправкой обязательно проверьте **монету и сеть**. Криптовалютные транзакции необратимы. Эти адреса предназначены только для добровольной поддержки проекта.

Спасибо всем, кто помогает тестировать новое оборудование и развивать PirogovX. ❤️

## Лицензия и благодарности

Опубликованный код проекта распространяется по [Apache-2.0](LICENSE). Коммерческое использование, изменение и распространение разрешены при соблюдении условий лицензии; права на бренд PirogovX автоматически не предоставляются. Для внешних сборок могут действовать отдельные условия и обязательства сторонних лицензий.

См. [NOTICE](NOTICE), [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), [midea-msmart](https://github.com/0xbw/midea-msmart) и [MideaUART](https://github.com/dudanov/MideaUART).

[Сайт проекта](https://pirogovx.ru) · [Исходная инструкция Midea](MIDEA_GUIDE_RU.md) · [English](README.md)

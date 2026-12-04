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
[![ESP32](https://img.shields.io/badge/ESP32-C3%20%7C%20C6%20%7C%20H2-e11d48?style=for-the-badge)](https://www.espressif.com/)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-Local%20control-41BDF5?style=for-the-badge)](https://www.home-assistant.io/)

<br>

[![Telegram](https://img.shields.io/badge/Telegram-@pirogovc-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/pirogovc)
[![YouTube](https://img.shields.io/badge/YouTube-@pirogovx-FF0000?style=flat-square&logo=youtube&logoColor=white)](https://www.youtube.com/@pirogovx)
[![Instagram](https://img.shields.io/badge/Instagram-@pirogovx-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/pirogovx/)

</div>

PirogovX заменяет штатный модуль связи совместимого кондиционера платой ESP32. В отличие от ИК-пульта, проводной протокол позволяет получать фактическое состояние кондиционера, включая изменения со штатного пульта, если это поддерживает конкретная модель.

**[Прошить ESP32](https://flash.pirogovx.ru) · [Проверить модель](https://flash.pirogovx.ru) · [Релизы GitHub](https://github.com/pirsasha/esp32-midea-ac/releases) · [Запросить поддержку](https://github.com/pirsasha/esp32-midea-ac/issues/new)**

> [!IMPORTANT]
> Этот репозиторий — публичная страница проекта PirogovX с открытой исходной реализацией Midea UART, файлами интеграций и историческими пакетами прошивок. Новая универсальная прошивка распространяется готовыми образами через веб-установщик; её полные исходники здесь не опубликованы. Apache-2.0 распространяется на опубликованный здесь код, а не автоматически на все внешние сборки.

## Какую прошивку выбрать

| | Универсальная PirogovX | Открытая Midea |
|---|---|---|
| Для кого | Пользователи, широкая совместимость | Разработчики, свои сборки, Midea OEM |
| Установка | [Веб-установщик](https://flash.pirogovx.ru) | [Исходная инструкция](MIDEA_GUIDE_RU.md) / [релизы](https://github.com/pirsasha/esp32-midea-ac/releases) |
| Исходники | Не опубликованы полностью | [Код](main) · Apache-2.0 |
| Совместимость | Несколько семейств протоколов, зависит от профиля | Midea UART и совместимое оборудование |
| Обновления | Сайт / OTA в поддерживаемых сборках | Пакеты репозитория и совместимые Zigbee OTA |

## Поддерживаемые кондиционеры

Совместимость определяется платой, протоколом и электрическим интерфейсом, а не только брендом. У одного производителя могут быть разные платформы.

| Семейство протоколов | Статус / особенности |
|---|---|
| Midea UART / OEM (Royal Clima, Kentatsu, Hommyn, Neoline) | Открытая реализация; есть универсальные профили |
| Midea legacy OSK103 / 0x64 | Отдельный профиль; некоторым моделям требуется сопряжение |
| TCL UART | Указан в веб-установщике |
| Haier SmartAir2 / hOn | Haier указан в установщике; проверяйте конкретный протокол и модель |
| Hisense / NewTek RS-485 | Отдельный профиль; нужен подходящий интерфейс RS-485 |
| Gree / JAX | Указан в универсальном установщике |
| Samsung NASA F1/F2 | Указан в универсальном установщике; проверьте электрический интерфейс |
| Tuya UART / AUX | Разработка и проверка; доступность стабильной версии не гарантируется |
| Rusklimat | Исследование совместимости / тестирование сообществом |
| Electrolux | Запросы по моделям и исследование; общей поддержки бренда не заявляем |

**Как читать статусы:** указано в установщике — не означает, что каждая модель испытана физически; разработка/исследование — не обещание стабильного релиза. Проверка на эмуляторе или тестовых пакетах не заменяет испытание на реальном кондиционере. [Как сообщить о совместимости и результатах тестирования](docs/COMPATIBILITY_RU.md). Актуальные доступные сборки — на [сайте прошивки](https://flash.pirogovx.ru).

## Интеграции умного дома

| Интеграция | Как работает |
|---|---|
| Home Assistant | Локальный MQTT Discovery, Zigbee2MQTT или Matter — по сборке |
| MQTT / Node-RED | Свой брокер, топики команд и состояния конкретного устройства |
| Matter | Сборки ESP32-C6; возможности зависят от профиля и контроллера |
| Zigbee2MQTT | Midea-сборки C6/H2, режим роутера, OTA и состояние |
| WQTT / Яндекс Алиса | Опциональная интеграция WQTT; для этого пути нужен облачный аккаунт |
| PirogovX Android | Настройка по Wi-Fi/BLE и локальное управление; загрузка с сайта |
| PirogovX Cloud | Отдельный проект для опционального удалённого управления; доступность зависит от выпущенной прошивки и приложения |
| ZHA | Открыты к вкладу сообщества; штатная поддержка не гарантируется |

```mermaid
flowchart LR
    AC[Кондиционер] <-->|Проводной протокол| ESP[ESP32]
    ESP <-->|Локальный MQTT| HA[Home Assistant / Node-RED]
    ESP <-->|Zigbee или Matter| SMART[Контроллер умного дома]
    ESP <-->|Локальный Wi-Fi| APP[Android / веб-интерфейс]
    ESP -.->|Опциональный сервис| CLOUD[Облачные интеграции]
```

В зависимости от модели и сборки доступны: включение, режимы, целевая температура, скорость вентилятора, шторки, пресеты, дисплей/звук, внутренняя и наружная температура, обратная связь и OTA. Неподдерживаемые функции не следует считать доступными.

## Платы ESP32

| Плата | Варианты прошивок |
|---|---|
| ESP32-C3 | Wi-Fi / MQTT; совместимые универсальные или модельные профили |
| ESP32-C6 | Универсальная мультипротокольная, Wi-Fi / MQTT, отдельные Matter и Zigbee-сборки |
| ESP32-H2 | Отдельные Zigbee-сборки Midea; без Wi-Fi |

Не все сочетания протоколов и интеграций доступны на каждом чипе. Перед прошивкой проверьте выбранную сборку.

## Установка

1. Найдите модель внутреннего блока и подходящий интерфейс на [flash.pirogovx.ru](https://flash.pirogovx.ru).
2. Подключите подходящую ESP32 по USB к компьютеру с Chrome или Edge, выберите прошивку.
3. Отключите USB и сетевое питание кондиционера до монтажа. Проверьте распиновку, питание, уровни сигналов и интерфейс выбранного профиля.
4. Настройте доступную интеграцию: веб-панель, Android, MQTT, Matter или Zigbee.

**Не переносите распиновку и адреса прошивки между разными профилями.** [Исходная инструкция Midea с распиновкой и ручной прошивкой](MIDEA_GUIDE_RU.md). Разъём, похожий на USB, может использовать собственный интерфейс. GPIO ESP32 рассчитаны на логику 3,3 В; при необходимости используйте согласователь уровней или подходящий изолированный интерфейс.

## Загрузки и обновления

- Актуальные доступные универсальные сборки: [веб-установщик](https://flash.pirogovx.ru).
- Исторические пакеты и Zigbee OTA: [GitHub Releases](https://github.com/pirsasha/esp32-midea-ac/releases), [release/](release/).
- Конвертер: [zigbee2mqtt/esp-ac.js](zigbee2mqtt/esp-ac.js). Оба upstream PR приняты: [конвертер #12918](https://github.com/Koenkk/zigbee-herdsman-converters/pull/12918), [изображение #5414](https://github.com/Koenkk/zigbee2mqtt.io/pull/5414). Для старых версий Zigbee2MQTT может понадобиться внешний конвертер.

Пакеты GitHub не обязательно соответствуют последней универсальной версии. Для следующих публичных релизов стоит указывать плату, профиль, версию, контрольные суммы, статус испытаний и известные ограничения.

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

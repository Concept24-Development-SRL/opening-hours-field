# Opening Hours Field

[Laravel](https://laravel.com) [Nova](https://nova.laravel.com) custom field for [Spatie Opening Hours](https://github.com/spatie/opening-hours)

Fork of [sadekd/nova-opening-hours-field](https://github.com/sadekd/nova-opening-hours-field), with the namespace `Concept24\OpeningHoursField`.

## Requirements

| | Versions |
|---|---|
| PHP | 8.2 or newer |
| Laravel Nova | 5 |
| spatie/opening-hours | 2 |

## Screenshots

### Index

![Screenshot Index](screenshot-index.png)

### Form

![Screenshot Form](screenshot-form.png)

### Detail

![Screenshot Detail](screenshot-detail.png)

## Installation

You can install the package in to a [Laravel](https://laravel.com) app that uses [Nova](https://nova.laravel.com) via composer:

```bash
composer require concept24/opening-hours-field
```

## Usage

Laravel Migration

```php
$table->json('opening_hours');  // can be ->nullable()
```

Laravel Model

```php
protected $casts = [
    'opening_hours' => 'array',
];
```

Nova Resource

```php
use Concept24\OpeningHoursField\OpeningHoursField;

OpeningHoursField::make(__('Opening Hours'), 'opening_hours'),
// ->allowExceptions(FALSE)    // TRUE by default
// ->allowOverflowMidnight(TRUE)  // FALSE by default
// ->useTextInputs(TRUE)  // FALSE by default
```

## Known issues

- Lazy validation on time field - losing focus when live(help needed)
- Editing date in exceptions causes row jumping - key from date(help needed)
- Browser time input does not support 24:00
- Browser date input does not support recurring format

## Versions

| Version | Changes |
|---|---|
| 1.0.0 | First version published under `concept24` |

## License

The MIT License (MIT). Please see [License File](LICENSE.md) for more information.

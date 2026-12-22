# File manager tool for Laravel Nova

[![Latest Version on Packagist](https://img.shields.io/packagist/v/stepanenko3/nova-filemanager.svg?style=flat-square)](https://packagist.org/packages/stepanenko3/nova-filemanager)
[![Total Downloads](https://img.shields.io/packagist/dt/stepanenko3/nova-filemanager.svg?style=flat-square)](https://packagist.org/packages/stepanenko3/nova-filemanager)
[![License](https://poser.pugx.org/stepanenko3/nova-filemanager/license)](https://packagist.org/packages/stepanenko3/nova-filemanager)

A File manager Tool and Field for Laravel Nova

![screenshot of tool](screenshots/tool.png)

## Requirements

- `php: ^8.2`
- `laravel/framework: ^12.0|^13.0`
- `laravel/nova: ^5.0`
- `ext-zip` to unzip archives, `ext-gd` for image sizes (both optional)

## Installation

```bash
composer require stepanenko3/nova-filemanager

# optional: publish the config (disks, filters, upload, update checker)
php artisan vendor:publish --tag=nova-file-manager-config
```

The disks you can browse are the ones listed in `available_disks` that also exist in `config/filesystems.php`
(`default_disk` / `NOVA_FILE_MANAGER_DISK` is opened first, `public` by default).

## The tool

Register it in `app/Providers/NovaServiceProvider.php`:

```php
use Stepanenko3\NovaFileManager\FileManagerTool;

public function tools(): array
{
    return [
        FileManagerTool::make()
            ->canSee(fn ($request) => $request->user()->isAdmin())
            // every action can be hidden (show...) and/or forbidden (can...):
            ->canDeleteFile(fn ($request) => $request->user()->isAdmin())
            ->showUnzipFile(fn ($request) => false),
    ];
}
```

Actions: `CreateFolder`, `RenameFolder`, `DeleteFolder`, `UploadFile`, `RenameFile`, `DuplicateFile`,
`DeleteFile`, `UnzipFile` (each with `show...()` and `can...()`), plus `showCropImage()`.
Upload validation: `->uploadRules('max:10240', 'mimes:jpg,png,pdf')`.

## The field

```php
use Stepanenko3\NovaFileManager\FileManager;

FileManager::make(__('Image'), 'image'),

FileManager::make(__('Gallery'), 'gallery')
    ->multiple()
    ->limit(10)
    ->filesystem(fn ($request) => 's3'),   // a disk name (default: the tool's disk)
```

Cast the attribute so you get the stored file(s) back:

```php
use Stepanenko3\NovaFileManager\Casts\Asset;
use Stepanenko3\NovaFileManager\Casts\AssetCollection;

protected function casts(): array
{
    return [
        'image' => Asset::class,
        'gallery' => AssetCollection::class,
    ];
}
```

The same `show...()` / `can...()` methods work on the field.

## Screenshots

![screenshot of tool](screenshots/tool-inside.png)
![screenshot of tool](screenshots/tool-inside-dark.png)
![screenshot of tool](screenshots/tool-list.png)
![screenshot of tool](screenshots/tool-detail.png)
![screenshot of tool](screenshots/tool-detail-dark.png)

### Changelog

Please see [CHANGELOG](CHANGELOG.md) for more information on what has changed recently.

### Security

If you discover any security related issues, please using the issue tracker.

## Credits

- [Artem Stepanenko](https://github.com/stepanenko3)
- [Eric Lagarda](https://github.com/Krato)
- [Spatie Nova Tool Skeleton](https://github.com/spatie/skeleton-nova-tool)

## Contributing

Thank you for considering contributing to this package! Please create a pull request with your contributions with detailed explanation of the changes you are proposing.

## License

This package is open-sourced software licensed under the [MIT license](LICENSE.md).

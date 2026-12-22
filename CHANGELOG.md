# Release Notes

## 8.0.1

- Fixed: the `FileManager` field did not work since 6.0. Nova looks fields up as `form-nova-file-manager-field`,
  but the components were registered as `form-file-manager-field`, so the field was never shown and any form
  with it failed to submit (`fill is not a function`). The field's form, detail and index views were also
  placeholders; they are now implemented:
  - form: shows the chosen files, opens the file browser to pick files (one, or several up to `->limit()`),
    removes files, and saves them as `{ disk, path }` for the `Asset` / `AssetCollection` casts;
  - detail: the files with thumbnails; index: the first image and the number of files.
- The browser opened from a field calls the API in field mode (resource, attribute, model id, wrapper), so the
  field's own `->filesystem()`, URL resolver and `canSee()` apply instead of the tool's.

## 8.0.0

- Requires PHP 8.2+, Laravel 12 or 13 and Nova 5. Dropped `stepanenko3/laravel-helpers` and
  `stepanenko3/laravel-pagination` (Laravel's paginator is used).
- Fixed: all icons were blank on Nova 5 (#94): icons come from `laravel-nova-ui` (Heroicons v2).
- Fixed: paths with `../` returned a 500 (Flysystem's traversal guard); they now fail validation.
- Fixed: unzip printed the target folder into the JSON response.
- Fixed: duplicating `name(1).ext` or files without an extension; copies are `name(n).ext` next to the original.
- Fixed: the manager was a singleton built from the first request (stale disk/path in Octane, queues, tests).
- Fixed: the tool page failed when GitHub could not be reached (update checker); it now fails silently.
- Fixed: image sizes need no helper package; unreadable images no longer break the listing.
- Only disks that exist in `config/filesystems.php` are offered.
- Build: Vite 8; `laravel-nova` / `laravel-nova-ui` come from Nova; removed unused Pintura, sass, md5, filesize, Inertia 0.x.
- Tests: PHPUnit against a Nova stub (API, permissions, unzip, traversal, tool page), a JSDOM test of the UI, CI.
- The Nova Composer repository is now `https://nova.laravel.com`.

## v3.0

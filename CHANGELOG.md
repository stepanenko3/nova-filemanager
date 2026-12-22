# Release Notes

## 8.0.0 (unreleased)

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

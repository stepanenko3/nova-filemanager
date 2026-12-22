<?php

namespace Stepanenko3\NovaFileManager\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Routing\Controller;

class DiskController extends Controller
{
    public function available(): JsonResponse
    {
        // Only disks that are configured in config/filesystems.php can be opened.
        return response()->json(
            collect(config('nova-file-manager.available_disks', []))
                ->filter(fn ($disk) => is_string($disk) && array_key_exists($disk, config('filesystems.disks', [])))
                ->values(),
        );
    }
}

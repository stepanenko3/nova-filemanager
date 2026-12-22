<?php

use Illuminate\Support\Str;

if (!function_exists('get_file_type')) {
    function get_file_type(string $mime): string
    {
        $types = config('nova-file-manager.mime_types', []);

        foreach ($types as $type => $contents) {
            if (Str::contains($mime, $contents)) {
                return $type;
            }
        }

        return 'file';
    }
}

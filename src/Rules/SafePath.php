<?php

namespace Stepanenko3\NovaFileManager\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use League\Flysystem\CorruptedPathDetected;
use League\Flysystem\PathTraversalDetected;
use League\Flysystem\WhitespacePathNormalizer;

/**
 * Rejects paths that leave the disk's root (../), so they fail validation
 * instead of reaching the filesystem.
 */
class SafePath implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if (!is_string($value)) {
            return;
        }

        try {
            (new WhitespacePathNormalizer())->normalizePath($value);
        } catch (PathTraversalDetected | CorruptedPathDetected) {
            $fail(__('The :attribute must stay inside the disk.'));
        }
    }
}

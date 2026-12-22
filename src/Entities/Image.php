<?php

namespace Stepanenko3\NovaFileManager\Entities;

use Throwable;

class Image extends Entity
{
    public function meta(): array
    {
        $contents = $this->manager->filesystem()->get(
            path: $this->path,
        );

        try {
            $image = imagecreatefromstring($contents);
            $width = imagesx($image);
            $height = imagesy($image);

            return [
                'type' => 'image',
                'width' => $width,
                'height' => $height,
                'aspectRatio' => $this->aspectRatio($width, $height),
            ];
        } catch (Throwable) { // no GD, or not an image GD can read (e.g. SVG)
            return [
                'type' => 'image',
                'source' => $contents,
            ];
        }
    }

    private function aspectRatio(int $width, int $height): string
    {
        [$a, $b] = [$width, $height];

        while ($b !== 0) {
            [$a, $b] = [$b, $a % $b];
        }

        $divisor = max($a, 1);

        return intdiv($width, $divisor) . ':' . intdiv($height, $divisor);
    }
}

<?php

namespace Stepanenko3\NovaFileManager\Services;

use Closure;
use Illuminate\Contracts\Filesystem\Filesystem;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use League\Flysystem\UnableToRetrieveMetadata;
use Stepanenko3\NovaFileManager\Contracts\Services\FileManagerContract;
use Stepanenko3\NovaFileManager\Contracts\Support\ResolvesUrl as ResolvesUrlContract;
use Stepanenko3\NovaFileManager\Entities\Entity;
use Stepanenko3\NovaFileManager\Traits\Support\ResolvesUrl;
use ZipArchive;

class FileManagerService implements FileManagerContract, ResolvesUrlContract
{
    use ResolvesUrl;

    public string $disk;

    public Filesystem $filesystem;

    public bool $shouldShowHiddenFiles;

    public array $filterCallbacks = [];

    public array $availableSorts = [
        'size',
        'size-desc',
        'name',
        'name-desc',
        'date',
        'date-desc',
    ];

    public function __construct(
        string | Filesystem | null $disk = null,
        public ?string $path = \DIRECTORY_SEPARATOR,
        public int $page = 1,
        public int $perPage = 15,
        public ?string $search = null,
        public ?string $filter = null,
        public ?string $sort = null,
        public ?string $period = null,
    ) {
        $this->setDisk(
            $disk ?? config('nova-file-manager.default_disk'),
        );

        $this->shouldShowHiddenFiles = config('nova-file-manager.show_hidden_files');
    }

    public static function make(
        string | Filesystem | null $disk = null,
        ?string $path = null,
        int $page = 1,
        int $perPage = 15,
        ?string $search = null,
        ?string $filter = null,
        ?string $sort = null,
        ?string $period = null,
    ): static {
        return new self(
            disk: $disk,
            path: $path,
            page: $page,
            perPage: $perPage,
            search: $search,
            filter: $filter,
            sort: $sort,
            period: $period,
        );
    }

    public function setDisk(
        string | Filesystem $disk,
    ): self {
        if ($disk instanceof Filesystem) {
            $this->disk = 'default';

            $this->filesystem = $disk;
        } else {
            $this->disk = $disk;

            // create a new Filesystem instance based on the given disk
            $this->filesystem = Storage::disk($this->disk);
        }

        return $this;
    }

    public function getPath(): string
    {
        return $this->path;
    }

    public function getDisk(): string
    {
        return $this->disk;
    }

    public function path(string $path): self
    {
        $this->path = $path;

        return $this;
    }

    public function showHiddenFiles(
        bool $show = true,
    ): self {
        $this->shouldShowHiddenFiles = $show;

        return $this;
    }

    public function filesystem(): Filesystem
    {
        return $this->filesystem;
    }

    public function files(): Collection
    {
        // register by default a call to omit hidden files
        $this->omitHiddenFilesAndDirectories();

        // register the search callback
        $this->applySearchCallback();
        $this->applyFilterCallback();
        $this->applyPeriodCallback();

        return collect($this->filesystem->files($this->path))
            ->filter(
                fn (string $file) => $this->applyFilterCallbacks($file)
            )
            ->when(
                !empty($this->sort) && in_array($this->sort, $this->availableSorts),
                fn ($collection) => $collection
                    ->when(
                        $this->sort === 'date',
                        fn ($collection) => $collection->sortBy(
                            fn ($file) => $this->filesystem->lastModified($file)
                        ),
                    )
                    ->when(
                        $this->sort === 'date-desc',
                        fn ($collection) => $collection->sortByDesc(
                            fn ($file) => $this->filesystem->lastModified($file)
                        ),
                    )
                    ->when(
                        $this->sort === 'name',
                        fn ($collection) => $collection->sortBy(
                            fn ($file) => basename($file)
                        ),
                    )
                    ->when(
                        $this->sort === 'name-desc',
                        fn ($collection) => $collection->sortByDesc(
                            fn ($file) => basename($file)
                        ),
                    )
                    ->when(
                        $this->sort === 'size',
                        fn ($collection) => $collection->sortBy(
                            fn ($file) => $this->filesystem->size($file)
                        ),
                    )
                    ->when(
                        $this->sort === 'size-desc',
                        fn ($collection) => $collection->sortByDesc(
                            fn ($file) => $this->filesystem->size($file)
                        ),
                    )
            );
    }

    public function omitHiddenFilesAndDirectories(): void
    {
        $this->filterCallbacks[] = $this->shouldShowHiddenFiles
            ? static fn () => true
            : static fn (string $path) => !str($path)
                ->afterLast('/')
                ->startsWith('.');
    }

    public function applyFilterCallback(): void
    {
        $extensions = config('nova-file-manager.filters.' . $this->filter, []);

        if (empty($this->filter) || empty($extensions)) {
            return;
        }

        $this->filterCallbacks[] = function (string $path) use ($extensions) {
            $ext = pathinfo($path, PATHINFO_EXTENSION);

            return in_array($ext, $extensions);
        };
    }

    public function applyPeriodCallback(): void
    {
        if (empty($this->period)) {
            return;
        }

        $time = strtotime('-' . $this->period);

        $this->filterCallbacks[] = fn (string $path) => $this->filesystem->lastModified($path) >= $time;
    }

    public function applySearchCallback(): void
    {
        if (blank($this->search)) {
            return;
        }

        $this->filterCallbacks[] = function (string $path) {
            // split search string into words
            if (!$words = preg_split('/[\s]+/', $this->search)) {
                return true;
            }

            // join words with .* expression
            $words = implode('.*', array_map(fn (string $word) => preg_quote($word, '/'), $words));

            return preg_match("/(.*{$words}.*)/i", $path);
        };
    }

    public function applyFilterCallbacks(
        string $value,
    ): bool {
        foreach ($this->filterCallbacks as $callback) {
            // if we fail the callback, we exit
            if (!$callback($value)) {
                return false;
            }
        }

        return true;
    }

    public function directories(): Collection
    {
        $this->omitHiddenFilesAndDirectories();

        return collect($this->filesystem->directories($this->path))
            ->filter(fn (string $folder) => $this->applyFilterCallbacks($folder))
            // we map the folder to an array with an id, path and name
            ->map(fn (string $path) => [
                'id' => sha1($path),
                'path' => str($path)->start(\DIRECTORY_SEPARATOR),
                'name' => pathinfo($path, PATHINFO_BASENAME),
                'type' => 'folder',
            ])
            ->sortBy('path')
            ->values();
    }

    public function breadcrumbs(): Collection
    {
        $paths = collect();

        str($this->path)
            ->ltrim(\DIRECTORY_SEPARATOR)
            ->explode(\DIRECTORY_SEPARATOR)
            ->filter(fn (string $item) => !blank($item))
            ->each(fn (string $item) => $paths->push($paths->last() . \DIRECTORY_SEPARATOR . $item));

        // we map the folders to match the breadcrumbs format
        return $paths->map(fn (string $item) => [
            'id' => sha1($item),
            'path' => $item,
            'name' => str($item)->afterLast('/'),
            'current' => $item === $this->path,
        ]);
    }

    public function mkdir(
        string $path,
    ): bool {
        if (!$this->filesystem->exists($path)) {
            return $this->filesystem->makeDirectory($path);
        }

        return false;
    }

    public function rmdir(
        string $path,
    ): bool {
        return $this->filesystem->deleteDirectory($path);
    }

    public function rename(
        string $from,
        string $to,
    ): bool {
        return $this->filesystem->move($from, $to);
    }

    public function duplicate(
        string $path,
    ): bool {
        if (!$this->filesystem->fileExists($path)) {
            return false;
        }

        // "dir/name(2).ext" -> "dir/name(3).ext", or the next free number.
        $directory = pathinfo($path, PATHINFO_DIRNAME);
        $directory = in_array($directory, ['.', ''], true) ? '' : $directory . '/';
        $extension = pathinfo($path, PATHINFO_EXTENSION);
        $extension = $extension === '' ? '' : '.' . $extension;
        $name = pathinfo($path, PATHINFO_FILENAME);

        if (preg_match('/^(.*)\((\d+)\)$/', $name, $match)) {
            $name = $match[1];
        }

        $copy = 1;

        while ($this->filesystem->exists($newPath = "{$directory}{$name}({$copy}){$extension}")) {
            $copy++;
        }

        return $this->filesystem->copy($path, $newPath);
    }

    public function delete(
        string $path,
    ): bool {
        return $this->filesystem->delete($path);
    }

    public function unzip(
        string $path,
    ): bool {
        // we check the mime type to ensure it is a zip file
        if ($this->filesystem->mimeType($path) !== 'application/zip') {
            return false;
        }

        // if ext-zip is not available, we do nothing
        if (!class_exists(ZipArchive::class)) {
            return false;
        }

        $zip = new ZipArchive();

        // open the zip archive
        $zip->open($this->filesystem->path($path));

        // create the target folder
        $destination = Str::beforeLast(
            subject: $path,
            search: '.',
        );

        if (!$this->mkdir($destination)) {
            return false;
        }

        // extract the contents
        $zip->extractTo($this->filesystem->path($destination));

        return $zip->close();
    }

    public function paginate(
        Collection $data,
    ): LengthAwarePaginator {
        return new LengthAwarePaginator(
            items: $data
                ->forPage($this->page, $this->perPage)
                ->values()
                ->map($this->mapIntoEntity())
                ->toArray(),
            total: $data->count(),
            perPage: max($this->perPage, 1),
            currentPage: $this->page,
        );
    }

    public function forPage(
        int $page,
        int $perPage,
    ): self {
        $this->page = $page;

        $this->perPage = $perPage;

        return $this;
    }

    public function mapIntoEntity(): Closure
    {
        return fn (string $path) => $this->makeEntity(
            path: $path,
            disk: $this->getDisk(),
        );
    }

    public function makeEntity(
        string $path,
        string $disk,
    ): Entity {
        try {
            $ext = pathinfo($path, PATHINFO_EXTENSION);
            $mimes = MimeTypes::checkMimeType($ext);

            $mime = $mimes === false
                ? $this->filesystem->mimeType($path)
                : $mime = $mimes[0];

            $type = get_file_type($mime);
        } catch (UnableToRetrieveMetadata $e) {
            report($e);

            $type = 'default';
        }

        return $this->entityClassForType($type)::make(
            $this,
            $path,
            $disk,
        );
    }

    public function filters(): array
    {
        $data = $this->files();

        $filters = config('nova-file-manager.filters', []);

        if (count($filters) > 0) {
            return collect($filters)
                ->filter(function ($extensions) use ($data) {
                    foreach ($data as $file) {
                        if (in_array(pathinfo($file, PATHINFO_EXTENSION), $extensions)) {
                            return true;
                        }
                    }

                    return false;
                })
                ->toArray();
        }

        return [];
    }

    public function entityClassForType(
        string $type,
    ): string {
        return config('nova-file-manager.entities.' . $type) ?? config('nova-file-manager.entities.default');
    }
}

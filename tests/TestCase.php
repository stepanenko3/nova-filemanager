<?php

namespace Stepanenko3\NovaFileManager\Tests;

use Illuminate\Support\Facades\Storage;
use Laravel\Nova\Nova;
use Orchestra\Testbench\TestCase as Orchestra;
use Pion\Laravel\ChunkUpload\Providers\ChunkUploadServiceProvider;
use Stepanenko3\NovaFileManager\FileManagerTool;
use Stepanenko3\NovaFileManager\ToolServiceProvider;

abstract class TestCase extends Orchestra
{
    protected FileManagerTool $tool;

    protected function setUp(): void
    {
        parent::setUp();

        Nova::flush();
        Nova::tools([$this->tool = new FileManagerTool()]);
        Storage::fake('public');
    }

    protected function getPackageProviders($app): array
    {
        return [ChunkUploadServiceProvider::class, ToolServiceProvider::class];
    }

    protected function defineEnvironment($app): void
    {
        // Laravel Nova is not installed in tests: tests/Fixtures/nova-stub stands in
        // for the few Nova classes this package uses. Its middleware groups are empty.
        $app['router']->middlewareGroup('nova', []);
        $app['router']->middlewareGroup('nova:api', []);
    }
}

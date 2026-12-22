<?php

namespace Stepanenko3\NovaFileManager\Tests;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use PHPUnit\Framework\Attributes\Test;
use ZipArchive;

class FileManagerApiTest extends TestCase
{
    private const API = '/nova-vendor/nova-file-manager';

    #[Test]
    public function it_lists_folders_and_paginates_files(): void
    {
        $disk = Storage::disk('public');
        $disk->makeDirectory('docs');
        foreach (range(1, 5) as $i) {
            $disk->put("file-{$i}.txt", "content {$i}");
        }

        $response = $this->getJson(self::API . '?disk=public&path=/&perPage=2&page=2&sort=name')->assertOk();

        $response->assertJsonPath('disk', 'public');
        $response->assertJsonPath('folders.0.name', 'docs');
        $this->assertSame(['file-3.txt', 'file-4.txt'], array_column($response->json('files'), 'name'));
        $response->assertJsonPath('pagination.current_page', 2);
        $response->assertJsonPath('pagination.last_page', 3);
        $response->assertJsonPath('pagination.from', 3);
        $response->assertJsonPath('pagination.total', 5);
        $this->assertContains('2', array_column($response->json('pagination.links'), 'label'));

        // A second request in the same application sees its own path (no stale manager).
        $disk->put('docs/inner.txt', 'x');
        $this->getJson(self::API . '?disk=public&path=docs')
            ->assertJsonPath('path', 'docs')
            ->assertJsonPath('files.0.name', 'inner.txt');
    }

    #[Test]
    public function images_get_their_size_and_aspect_ratio(): void
    {
        Storage::disk('public')->putFileAs('', UploadedFile::fake()->image('wide.png', 1920, 1080), 'wide.png');
        Storage::disk('public')->put('broken.png', 'not an image');

        $files = collect($this->getJson(self::API . '?disk=public&path=%2F')->assertOk()->json('files'))->keyBy('name');

        $this->assertSame(['type' => 'image', 'width' => 1920, 'height' => 1080, 'aspectRatio' => '16:9'], $files['wide.png']['meta']);
        $this->assertSame('image', $files['broken.png']['meta']['type']);
    }

    #[Test]
    public function it_uploads_renames_duplicates_and_deletes_files(): void
    {
        $disk = Storage::disk('public');
        $disk->makeDirectory('docs');

        $this->post(self::API . '/files/upload', [
            'disk' => 'public',
            'path' => 'docs',
            'file' => UploadedFile::fake()->createWithContent('report.txt', 'hello'),
            'resumableFilename' => 'report.txt',
        ], ['Accept' => 'application/json'])->assertOk();
        $disk->assertExists('docs/report.txt');

        $this->postJson(self::API . '/files/duplicate', ['disk' => 'public', 'path' => 'docs/report.txt'])->assertOk();
        $this->postJson(self::API . '/files/duplicate', ['disk' => 'public', 'path' => 'docs/report.txt'])->assertOk();
        $disk->assertExists(['docs/report(1).txt', 'docs/report(2).txt']);
        $this->postJson(self::API . '/files/duplicate', ['disk' => 'public', 'path' => 'docs/report(1).txt'])->assertOk();
        $disk->assertExists('docs/report(3).txt');

        $disk->put('docs/README', 'no extension');
        $this->postJson(self::API . '/files/duplicate', ['disk' => 'public', 'path' => 'docs/README'])->assertOk();
        $disk->assertExists('docs/README(1)');

        $disk->makeDirectory('report.txt-dir');
        $disk->put('report.txt-dir/report.txt', 'y');
        $this->postJson(self::API . '/files/duplicate', ['disk' => 'public', 'path' => 'report.txt-dir/report.txt'])->assertOk();
        $disk->assertExists('report.txt-dir/report(1).txt');

        $this->postJson(self::API . '/files/rename', ['disk' => 'public', 'from' => 'docs/report.txt', 'to' => 'docs/final.txt'])->assertOk();
        $disk->assertMissing('docs/report.txt');
        $this->assertSame('hello', $disk->get('docs/final.txt'));

        $this->postJson(self::API . '/files/delete', ['disk' => 'public', 'paths' => ['docs/final.txt', 'docs/README']])->assertOk();
        $disk->assertMissing(['docs/final.txt', 'docs/README']);
    }

    #[Test]
    public function it_creates_renames_and_deletes_folders(): void
    {
        $disk = Storage::disk('public');

        $this->postJson(self::API . '/folders/create', ['disk' => 'public', 'path' => 'new-folder'])->assertOk();
        $this->assertTrue($disk->directoryExists('new-folder'));

        $this->postJson(self::API . '/folders/rename', ['disk' => 'public', 'from' => 'new-folder', 'to' => 'renamed'])->assertOk();
        $this->assertTrue($disk->directoryExists('renamed'));

        $this->postJson(self::API . '/folders/delete', ['disk' => 'public', 'path' => 'renamed'])->assertOk();
        $this->assertFalse($disk->directoryExists('renamed'));
    }

    #[Test]
    public function it_unzips_an_archive_into_a_folder_and_keeps_entries_inside(): void
    {
        $disk = Storage::disk('public');
        $disk->makeDirectory('archives');
        $zip = new ZipArchive();
        $zip->open($disk->path('archives/bundle.zip'), ZipArchive::CREATE);
        $zip->addFromString('a.txt', 'A');
        $zip->addFromString('nested/b.txt', 'B');
        $zip->addFromString('../escaped.txt', 'evil');
        $zip->close();

        $response = $this->postJson(self::API . '/files/unzip', ['disk' => 'public', 'path' => 'archives/bundle.zip']);

        $response->assertOk()->assertJsonStructure(['message']);
        $this->assertSame('A', $disk->get('archives/bundle/a.txt'));
        $this->assertSame('B', $disk->get('archives/bundle/nested/b.txt'));
        $disk->assertMissing('archives/escaped.txt');
    }

    #[Test]
    public function it_does_not_leave_the_disk(): void
    {
        file_put_contents(dirname(Storage::disk('public')->path('')) . '/outside.txt', 'secret');

        $response = $this->getJson(self::API . '?disk=public&path=../');

        $this->assertNotContains('outside.txt', array_column($response->json('files') ?? [], 'name'));
        $this->postJson(self::API . '/files/delete', ['disk' => 'public', 'paths' => ['../outside.txt']])->assertStatus(422);
        $this->assertFileExists(dirname(Storage::disk('public')->path('')) . '/outside.txt');
    }

    #[Test]
    public function only_configured_disks_are_allowed(): void
    {
        config(['nova-file-manager.available_disks' => ['public', 'upload', 'local']]);

        // "upload" is in the package's default list but not in a fresh app's filesystems.php.
        $this->getJson(self::API . '/disks/available')->assertExactJson(['public', 'local']);
        config(['nova-file-manager.available_disks' => ['public']]);

        $this->getJson(self::API . '?disk=local&path=%2F')->assertStatus(422)->assertJsonValidationErrors('disk');
    }

    #[Test]
    public function can_see_protects_the_api(): void
    {
        $this->tool->canSee(fn () => false);

        $this->getJson(self::API . '?disk=public&path=%2F')->assertForbidden();
    }

    #[Test]
    public function permissions_of_the_tool_are_applied(): void
    {
        Storage::disk('public')->put('keep.txt', 'x');
        $this->tool->canDeleteFile(fn () => false);

        $this->postJson(self::API . '/files/delete', ['disk' => 'public', 'paths' => ['keep.txt']])->assertStatus(422);
        Storage::disk('public')->assertExists('keep.txt');
    }
}

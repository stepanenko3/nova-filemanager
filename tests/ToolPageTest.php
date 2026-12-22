<?php

namespace Stepanenko3\NovaFileManager\Tests;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use PHPUnit\Framework\Attributes\Test;

class ToolPageTest extends TestCase
{
    #[Test]
    public function the_page_renders_when_github_cannot_be_reached(): void
    {
        Http::fake(fn () => throw new ConnectionException('offline'));

        $this->get('/nova/file-manager', ['X-Inertia' => 'true'])
            ->assertOk()
            ->assertJsonPath('component', 'NovaFileManager')
            ->assertJsonPath('props.config.outdated', false);
    }

    #[Test]
    public function it_reports_a_newer_release(): void
    {
        Http::fake(['api.github.com/*' => Http::response(['tag_name' => 'v999.0.0'])]);

        $this->get('/nova/file-manager', ['X-Inertia' => 'true'])
            ->assertOk()
            ->assertJsonPath('props.config.outdated', true);
    }

    #[Test]
    public function the_update_check_can_be_disabled(): void
    {
        config(['nova-file-manager.update_checker.enabled' => false]);
        Http::fake();

        $this->get('/nova/file-manager', ['X-Inertia' => 'true'])->assertJsonPath('props.config.outdated', false);
        Http::assertNothingSent();
    }
}

<?php

declare(strict_types=1);

namespace ParticleAcademy\Zoom\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\Zoom\Actions\TranscriptGet;
use ParticleAcademy\Zoom\Zoom;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/transcript-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/transcript-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */
/**
 * Get transcript, run on a fancy-flow-php host.
 *
 * The PHP twin of `zoomTranscriptGetExecutor` in @particle-academy/zoom-js:
 * the same request, built from the node's config by the same
 * `Actions\TranscriptGet` a host would call directly, and the same value on
 * `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Zoom. To reach a real estate, pass a `ConnectorClient`
 * that knows the host's connections — or bind one in the container, which
 * resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/zoom_transcript_get',
    aliases: [
        'zoom_transcript_get',
    ],
    category: 'io',
    label: 'Get transcript',
    description: 'Find a Zoom meeting\'s transcript and whether it can be downloaded.',
    icon: '📝',
    inputs: [
        [
            'id' => 'in',
        ],
    ],
    outputs: [
        [
            'id' => 'out',
        ],
    ],
    sideEffects: 'none',
    outputShape: [
        [
            'path' => 'data.meeting_id',
            'type' => 'string',
            'description' => 'The meeting.',
        ],
        [
            'path' => 'data.meeting_topic',
            'type' => 'string',
            'description' => 'The title.',
        ],
        [
            'path' => 'data.transcript_created_time',
            'type' => 'string',
            'description' => 'ISO 8601 UTC.',
        ],
        [
            'path' => 'data.can_download',
            'type' => 'boolean',
            'description' => 'Whether download_url may be fetched. When false, download_restriction_reason says why.',
        ],
        [
            'path' => 'data.download_restriction_reason',
            'type' => 'string',
            'description' => 'Why the transcript cannot be downloaded, when it cannot.',
        ],
        [
            'path' => 'data.download_url',
            'type' => 'string',
            'description' => 'The transcript file; fetch it with the user\'s OAuth token as a Bearer header. This connector does not download it.',
        ],
        [
            'path' => 'data.auto_delete_date',
            'type' => 'string',
            'description' => 'When Zoom will delete it, if auto-delete is on.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class TranscriptGetExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            Zoom::descriptor(),
            TranscriptGet::OPERATION,
            $config,
            [
                'method' => TranscriptGet::METHOD,
                'path' => TranscriptGet::path($config),
                'query' => TranscriptGet::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'zoom transcript_get'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}

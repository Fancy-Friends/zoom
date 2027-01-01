<?php

declare(strict_types=1);

namespace ParticleAcademy\Zoom\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\Zoom\Actions\PastMeetingGet;
use ParticleAcademy\Zoom\Zoom;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/past-meeting-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/past-meeting-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */
/**
 * Get past meeting, run on a fancy-flow-php host.
 *
 * The PHP twin of `zoomPastMeetingGetExecutor` in @particle-academy/zoom-js:
 * the same request, built from the node's config by the same
 * `Actions\PastMeetingGet` a host would call directly, and the same value on
 * `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Zoom. To reach a real estate, pass a `ConnectorClient`
 * that knows the host's connections — or bind one in the container, which
 * resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/zoom_past_meeting_get',
    aliases: [
        'zoom_past_meeting_get',
    ],
    category: 'io',
    label: 'Get past meeting',
    description: 'Read how a finished Zoom meeting went: when it ran, for how long, and how many joined.',
    icon: '🎥',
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
            'path' => 'data.uuid',
            'type' => 'string',
            'description' => 'The instance\'s UUID.',
        ],
        [
            'path' => 'data.id',
            'type' => 'number',
            'description' => 'The meeting id.',
        ],
        [
            'path' => 'data.topic',
            'type' => 'string',
            'description' => 'The title.',
        ],
        [
            'path' => 'data.start_time',
            'type' => 'string',
            'description' => 'When it started, ISO 8601 UTC.',
        ],
        [
            'path' => 'data.end_time',
            'type' => 'string',
            'description' => 'When it ended.',
        ],
        [
            'path' => 'data.duration',
            'type' => 'number',
            'description' => 'Minutes.',
        ],
        [
            'path' => 'data.participants_count',
            'type' => 'number',
            'description' => 'How many joined.',
        ],
        [
            'path' => 'data.has_meeting_summary',
            'type' => 'boolean',
            'description' => 'Whether Zoom\'s AI Companion wrote a summary.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class PastMeetingGetExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            Zoom::descriptor(),
            PastMeetingGet::OPERATION,
            $config,
            [
                'method' => PastMeetingGet::METHOD,
                'path' => PastMeetingGet::path($config),
                'query' => PastMeetingGet::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'zoom past_meeting_get'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}

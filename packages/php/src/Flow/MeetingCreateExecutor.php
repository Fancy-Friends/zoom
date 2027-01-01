<?php

declare(strict_types=1);

namespace ParticleAcademy\Zoom\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\Zoom\Actions\MeetingCreate;
use ParticleAcademy\Zoom\Zoom;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-create.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-create.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */
/**
 * Create meeting, run on a fancy-flow-php host.
 *
 * The PHP twin of `zoomMeetingCreateExecutor` in @particle-academy/zoom-js:
 * the same request, built from the node's config by the same
 * `Actions\MeetingCreate` a host would call directly, and the same value on
 * `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Zoom. To reach a real estate, pass a `ConnectorClient`
 * that knows the host's connections — or bind one in the container, which
 * resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/zoom_meeting_create',
    aliases: [
        'zoom_meeting_create',
    ],
    category: 'io',
    label: 'Create meeting',
    description: 'Schedule a Zoom meeting and get its join link.',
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
    sideEffects: 'unsafe-to-replay',
    outputShape: [
        [
            'path' => 'data.id',
            'type' => 'number',
            'description' => 'The new meeting\'s id.',
        ],
        [
            'path' => 'data.uuid',
            'type' => 'string',
            'description' => 'Its UUID.',
        ],
        [
            'path' => 'data.join_url',
            'type' => 'string',
            'description' => 'The link participants join with.',
        ],
        [
            'path' => 'data.start_url',
            'type' => 'string',
            'description' => 'The link the HOST starts it with. Expires after two hours; meeting_get answers a fresh one. Treat as a secret.',
        ],
        [
            'path' => 'data.password',
            'type' => 'string',
            'description' => 'The passcode, when the meeting has one.',
        ],
        [
            'path' => 'data.start_time',
            'type' => 'string',
            'description' => 'ISO 8601 UTC.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class MeetingCreateExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            Zoom::descriptor(),
            MeetingCreate::OPERATION,
            $config,
            [
                'method' => MeetingCreate::METHOD,
                'path' => MeetingCreate::path($config),
                'json' => MeetingCreate::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'zoom meeting_create'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}

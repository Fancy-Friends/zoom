<?php

declare(strict_types=1);

namespace ParticleAcademy\Zoom\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\Zoom\Actions\PastParticipantList;
use ParticleAcademy\Zoom\Zoom;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/past-participant-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/past-participant-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */
/**
 * List past participants, run on a fancy-flow-php host.
 *
 * The PHP twin of `zoomPastParticipantListExecutor` in
 * @particle-academy/zoom-js: the same request, built from the node's config by
 * the same `Actions\PastParticipantList` a host would call directly, and the
 * same value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Zoom. To reach a real estate, pass a `ConnectorClient`
 * that knows the host's connections — or bind one in the container, which
 * resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/zoom_past_participant_list',
    aliases: [
        'zoom_past_participant_list',
    ],
    category: 'io',
    label: 'List past participants',
    description: 'List who joined a finished Zoom meeting, when, and for how long.',
    icon: '👥',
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
            'path' => 'data.participants',
            'type' => 'array',
            'description' => 'One row per join.',
        ],
        [
            'path' => 'data.participants[].name',
            'type' => 'string',
            'description' => 'The name shown in the meeting.',
        ],
        [
            'path' => 'data.participants[].user_email',
            'type' => 'string',
            'description' => 'Their email, when Zoom knows it.',
        ],
        [
            'path' => 'data.participants[].join_time',
            'type' => 'string',
            'description' => 'ISO 8601 UTC.',
        ],
        [
            'path' => 'data.participants[].leave_time',
            'type' => 'string',
            'description' => 'ISO 8601 UTC.',
        ],
        [
            'path' => 'data.participants[].duration',
            'type' => 'number',
            'description' => 'Seconds in the meeting for this join. 0 while Zoom is still processing.',
        ],
        [
            'path' => 'data.next_page_token',
            'type' => 'string',
            'description' => 'Empty on the last page; otherwise pass it back as Page token within 15 minutes.',
        ],
        [
            'path' => 'data.page_size',
            'type' => 'number',
            'description' => 'The page size Zoom used.',
        ],
        [
            'path' => 'data.total_records',
            'type' => 'number',
            'description' => 'How many participants there are in all.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class PastParticipantListExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            Zoom::descriptor(),
            PastParticipantList::OPERATION,
            $config,
            [
                'method' => PastParticipantList::METHOD,
                'path' => PastParticipantList::path($config),
                'query' => PastParticipantList::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'zoom past_participant_list'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}

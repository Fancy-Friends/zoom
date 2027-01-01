<?php

declare(strict_types=1);

namespace ParticleAcademy\Zoom\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\Zoom\Actions\RecordingList;
use ParticleAcademy\Zoom\Zoom;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/recording-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/recording-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */
/**
 * List recordings, run on a fancy-flow-php host.
 *
 * The PHP twin of `zoomRecordingListExecutor` in @particle-academy/zoom-js:
 * the same request, built from the node's config by the same
 * `Actions\RecordingList` a host would call directly, and the same value on
 * `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Zoom. To reach a real estate, pass a `ConnectorClient`
 * that knows the host's connections — or bind one in the container, which
 * resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/zoom_recording_list',
    aliases: [
        'zoom_recording_list',
    ],
    category: 'io',
    label: 'List recordings',
    description: 'List a Zoom user\'s cloud recordings, transcripts included, in a date window.',
    icon: '📼',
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
            'path' => 'data.meetings',
            'type' => 'array',
            'description' => 'Each recorded meeting, with its files.',
        ],
        [
            'path' => 'data.meetings[].uuid',
            'type' => 'string',
            'description' => 'The recorded instance\'s UUID.',
        ],
        [
            'path' => 'data.meetings[].id',
            'type' => 'number',
            'description' => 'The meeting id.',
        ],
        [
            'path' => 'data.meetings[].topic',
            'type' => 'string',
            'description' => 'The title.',
        ],
        [
            'path' => 'data.meetings[].start_time',
            'type' => 'string',
            'description' => 'ISO 8601 UTC.',
        ],
        [
            'path' => 'data.meetings[].recording_files',
            'type' => 'array',
            'description' => 'Each file: file_type (MP4, M4A, TRANSCRIPT, CC, CHAT, TIMELINE, SUMMARY ...), file_extension (MP4, M4A, VTT, TXT, JSON ...), download_url, status, recording_start and recording_end. A CC or TIMELINE file has no id, status or file_size.',
        ],
        [
            'path' => 'data.meetings[].share_url',
            'type' => 'string',
            'description' => 'The link to share the recording.',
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
            'description' => 'How many recorded meetings there are in all.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class RecordingListExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            Zoom::descriptor(),
            RecordingList::OPERATION,
            $config,
            [
                'method' => RecordingList::METHOD,
                'path' => RecordingList::path($config),
                'query' => RecordingList::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'zoom recording_list'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}

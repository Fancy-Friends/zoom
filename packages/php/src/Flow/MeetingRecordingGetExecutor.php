<?php

declare(strict_types=1);

namespace ParticleAcademy\Zoom\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\Zoom\Actions\MeetingRecordingGet;
use ParticleAcademy\Zoom\Zoom;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-recording-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-recording-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */
/**
 * Get meeting recordings, run on a fancy-flow-php host.
 *
 * The PHP twin of `zoomMeetingRecordingGetExecutor` in
 * @particle-academy/zoom-js: the same request, built from the node's config by
 * the same `Actions\MeetingRecordingGet` a host would call directly, and the
 * same value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Zoom. To reach a real estate, pass a `ConnectorClient`
 * that knows the host's connections — or bind one in the container, which
 * resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/zoom_meeting_recording_get',
    aliases: [
        'zoom_meeting_recording_get',
    ],
    category: 'io',
    label: 'Get meeting recordings',
    description: 'List the recording files of one Zoom meeting -- video, audio, transcript and chat.',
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
            'path' => 'data.uuid',
            'type' => 'string',
            'description' => 'The recorded instance\'s UUID.',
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
            'description' => 'ISO 8601 UTC.',
        ],
        [
            'path' => 'data.recording_files',
            'type' => 'array',
            'description' => 'Each file: file_type (MP4, M4A, TRANSCRIPT, CC, CHAT, TIMELINE, SUMMARY ...), file_extension (MP4, M4A, VTT, TXT, JSON ...), download_url, status, recording_start and recording_end. A CC or TIMELINE file has no id, status or file_size.',
        ],
        [
            'path' => 'data.share_url',
            'type' => 'string',
            'description' => 'The link to share the recording.',
        ],
        [
            'path' => 'data.download_access_token',
            'type' => 'string',
            'description' => 'Only when asked for: a Bearer token for download_url. A secret.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class MeetingRecordingGetExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            Zoom::descriptor(),
            MeetingRecordingGet::OPERATION,
            $config,
            [
                'method' => MeetingRecordingGet::METHOD,
                'path' => MeetingRecordingGet::path($config),
                'query' => MeetingRecordingGet::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'zoom meeting_recording_get'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}

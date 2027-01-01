<?php

declare(strict_types=1);

namespace ParticleAcademy\Zoom;

use ParticleAcademy\Connectors\FakeRequest;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/fixtures/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/fixtures/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */
/**
 * The Zoom faker — the PHP twin of the js package's `src/faker.ts`.
 *
 * Bit-for-bit identical: the same FNV-1a seed and the same xorshift32
 * sequence, so a golden fixture asserts the exact faked payload and BOTH
 * runtimes have to produce it. That turns the faker into a parity test rather
 * than a convenience.
 */
final class ZoomFaker
{
    /** @param array<string,mixed> $request */
    public static function respond(string $operation, array $request): mixed
    {
        /** @var array<string,mixed> $config */
        $config = $request['config'] ?? [];
        /** @var FakeValuesLike $fake */
        $fake = $request['fake'];

        return match ($operation) {
            'meeting_create' => self::MeetingCreate($config, $fake),
            'meeting_delete' => self::MeetingDelete($config, $fake),
            'meeting_end' => self::MeetingEnd($config, $fake),
            'meeting_get' => self::MeetingGet($config, $fake),
            'meeting_list' => self::MeetingList($config, $fake),
            'meeting_recording_delete' => self::MeetingRecordingDelete($config, $fake),
            'meeting_recording_get' => self::MeetingRecordingGet($config, $fake),
            'meeting_update' => self::MeetingUpdate($config, $fake),
            'obf_token_create' => self::ObfTokenCreate($config, $fake),
            'past_instance_list' => self::PastInstanceList($config, $fake),
            'past_meeting_get' => self::PastMeetingGet($config, $fake),
            'past_participant_list' => self::PastParticipantList($config, $fake),
            'recording_list' => self::RecordingList($config, $fake),
            'transcript_get' => self::TranscriptGet($config, $fake),
            default => throw new \InvalidArgumentException(
                // A faker asked for an operation it has no shape for must SAY so.
                // Making something up would produce a green run whose output
                // silently has none of the fields the author is about to reference.
                'zoom: no fake response is defined for "'.$operation.'". '
                    .'Add a fixture under provider/fixtures/ and regenerate — a connector without a faker '
                    .'cannot be developed against, tested, or demonstrated.'
            ),
        };
    }

    /** @param array<string,mixed> $config */
    private static function MeetingCreate(array $config, mixed $fake): array|\stdClass
    {
        return [
        'uuid' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'id' => implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 10))),
        'host_id' => $fake->id('u'),
        'topic' => 'Weekly sync',
        'type' => 2,
        'start_time' => '2026-09-22T14:00:00Z',
        'duration' => 30,
        'timezone' => 'America/New_York',
        'agenda' => '',
        'created_at' => '2026-09-15T10:00:00Z',
        'join_url' => 'https://zoom.us/j/1234567890?pwd=fake',
        'start_url' => 'https://zoom.us/s/1234567890?zak=fake',
        'password' => implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 6))),
        'status' => 'waiting',
        'settings' => [
            'auto_recording' => 'none',
            'waiting_room' => true,
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function MeetingDelete(array $config, mixed $fake): array|\stdClass
    {
        return new \stdClass();
    }

    /** @param array<string,mixed> $config */
    private static function MeetingEnd(array $config, mixed $fake): array|\stdClass
    {
        return new \stdClass();
    }

    /** @param array<string,mixed> $config */
    private static function MeetingGet(array $config, mixed $fake): array|\stdClass
    {
        return [
        'id' => ((($v = $config['meetingId'] ?? null) !== null && $v !== '') ? (is_numeric($v) ? (int) $v : null) : implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 10)))),
        'uuid' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'host_id' => $fake->id('u'),
        'topic' => 'Weekly sync',
        'type' => 2,
        'status' => 'waiting',
        'start_time' => '2026-09-22T14:00:00Z',
        'duration' => 30,
        'timezone' => 'America/New_York',
        'agenda' => '',
        'join_url' => 'https://zoom.us/j/1234567890?pwd=fake',
        'password' => implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 6))),
        'settings' => [
            'waiting_room' => true,
            'join_before_host' => false,
            'approval_type' => 2,
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function MeetingList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'next_page_token' => '',
        'page_count' => 1,
        'page_number' => 1,
        'page_size' => 30,
        'total_records' => 1,
        'meetings' => [
            [
                'uuid' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'id' => implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 10))),
                'host_id' => $fake->id('u'),
                'topic' => 'Weekly sync',
                'type' => 2,
                'start_time' => '2026-09-22T14:00:00Z',
                'duration' => 30,
                'timezone' => 'America/New_York',
                'agenda' => '',
                'created_at' => '2026-09-15T10:00:00Z',
                'join_url' => 'https://zoom.us/j/1234567890?pwd=fake',
                'pmi' => '',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function MeetingRecordingDelete(array $config, mixed $fake): array|\stdClass
    {
        return new \stdClass();
    }

    /** @param array<string,mixed> $config */
    private static function MeetingRecordingGet(array $config, mixed $fake): array|\stdClass
    {
        return [
        'uuid' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'id' => ((($v = $config['meetingId'] ?? null) !== null && $v !== '') ? (is_numeric($v) ? (int) $v : null) : implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 10)))),
        'account_id' => $fake->id('acct'),
        'host_id' => $fake->id('u'),
        'topic' => 'Weekly sync',
        'type' => 2,
        'start_time' => '2026-09-22T14:00:51Z',
        'duration' => 29,
        'total_size' => 3145728,
        'recording_count' => 3,
        'share_url' => 'https://zoom.us/rec/share/fake',
        'recording_files' => [
            [
                'id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'meeting_id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'recording_start' => '2026-09-22T14:01:02Z',
                'recording_end' => '2026-09-22T14:29:10Z',
                'file_type' => 'MP4',
                'file_extension' => 'MP4',
                'file_size' => 1048576,
                'play_url' => 'https://zoom.us/rec/play/fake',
                'download_url' => 'https://zoom.us/rec/download/fake',
                'status' => 'completed',
                'recording_type' => 'shared_screen_with_speaker_view',
            ],
            [
                'id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'meeting_id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'recording_start' => '2026-09-22T14:01:02Z',
                'recording_end' => '2026-09-22T14:29:10Z',
                'file_type' => 'M4A',
                'file_extension' => 'M4A',
                'file_size' => 1048576,
                'play_url' => 'https://zoom.us/rec/play/fake',
                'download_url' => 'https://zoom.us/rec/download/fake',
                'status' => 'completed',
                'recording_type' => 'audio_only',
            ],
            [
                'id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'meeting_id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'recording_start' => '2026-09-22T14:01:02Z',
                'recording_end' => '2026-09-22T14:29:10Z',
                'file_type' => 'TRANSCRIPT',
                'file_extension' => 'VTT',
                'file_size' => 1048576,
                'play_url' => 'https://zoom.us/rec/play/fake',
                'download_url' => 'https://zoom.us/rec/download/fake',
                'status' => 'completed',
                'recording_type' => 'audio_transcript',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function MeetingUpdate(array $config, mixed $fake): array|\stdClass
    {
        return new \stdClass();
    }

    /** @param array<string,mixed> $config */
    private static function ObfTokenCreate(array $config, mixed $fake): array|\stdClass
    {
        return [
        'token' => $fake->id('obf'),
    ];
    }

    /** @param array<string,mixed> $config */
    private static function PastInstanceList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'meetings' => [
            [
                'uuid' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'start_time' => '2026-09-15T14:00:48Z',
            ],
            [
                'uuid' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'start_time' => '2026-09-22T14:00:51Z',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function PastMeetingGet(array $config, mixed $fake): array|\stdClass
    {
        return [
        'uuid' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'id' => implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 10))),
        'host_id' => $fake->id('u'),
        'type' => 2,
        'topic' => 'Weekly sync',
        'user_name' => 'Ada Lovelace',
        'user_email' => 'ada@example.test',
        'start_time' => '2026-09-22T14:00:51Z',
        'end_time' => '2026-09-22T14:29:12Z',
        'duration' => 29,
        'total_minutes' => 84,
        'participants_count' => 3,
        'dept' => '',
        'source' => 'Zoom',
        'has_meeting_summary' => false,
    ];
    }

    /** @param array<string,mixed> $config */
    private static function PastParticipantList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'next_page_token' => '',
        'page_count' => 1,
        'page_size' => 30,
        'total_records' => 2,
        'participants' => [
            [
                'id' => $fake->id('p'),
                'user_id' => implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 8))),
                'name' => 'Ada Lovelace',
                'user_email' => 'ada@example.test',
                'join_time' => '2026-09-22T14:00:51Z',
                'leave_time' => '2026-09-22T14:29:12Z',
                'duration' => 1701,
                'status' => 'in_meeting',
                'failover' => false,
                'internal_user' => true,
                'registrant_id' => '',
            ],
            [
                'id' => $fake->id('p'),
                'user_id' => implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 8))),
                'name' => 'Grace Hopper',
                'user_email' => 'grace@example.test',
                'join_time' => '2026-09-22T14:02:10Z',
                'leave_time' => '2026-09-22T14:29:12Z',
                'duration' => 1622,
                'status' => 'in_meeting',
                'failover' => false,
                'internal_user' => false,
                'registrant_id' => '',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function RecordingList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'from' => ((($v = $config['from'] ?? null) !== null && $v !== '') ? (string) $v : '2026-09-01'),
        'to' => ((($v = $config['to'] ?? null) !== null && $v !== '') ? (string) $v : '2026-09-30'),
        'page_count' => 1,
        'page_size' => 30,
        'total_records' => 1,
        'next_page_token' => '',
        'meetings' => [
            [
                'uuid' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'id' => implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 10))),
                'account_id' => $fake->id('acct'),
                'host_id' => $fake->id('u'),
                'topic' => 'Weekly sync',
                'type' => 2,
                'start_time' => '2026-09-22T14:00:51Z',
                'duration' => 29,
                'total_size' => 3145728,
                'recording_count' => 3,
                'share_url' => 'https://zoom.us/rec/share/fake',
                'recording_files' => [
                    [
                        'id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                        'meeting_id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                        'recording_start' => '2026-09-22T14:01:02Z',
                        'recording_end' => '2026-09-22T14:29:10Z',
                        'file_type' => 'MP4',
                        'file_extension' => 'MP4',
                        'file_size' => 1048576,
                        'play_url' => 'https://zoom.us/rec/play/fake',
                        'download_url' => 'https://zoom.us/rec/download/fake',
                        'status' => 'completed',
                        'recording_type' => 'shared_screen_with_speaker_view',
                    ],
                    [
                        'id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                        'meeting_id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                        'recording_start' => '2026-09-22T14:01:02Z',
                        'recording_end' => '2026-09-22T14:29:10Z',
                        'file_type' => 'M4A',
                        'file_extension' => 'M4A',
                        'file_size' => 1048576,
                        'play_url' => 'https://zoom.us/rec/play/fake',
                        'download_url' => 'https://zoom.us/rec/download/fake',
                        'status' => 'completed',
                        'recording_type' => 'audio_only',
                    ],
                    [
                        'id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                        'meeting_id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                        'recording_start' => '2026-09-22T14:01:02Z',
                        'recording_end' => '2026-09-22T14:29:10Z',
                        'file_type' => 'TRANSCRIPT',
                        'file_extension' => 'VTT',
                        'file_size' => 1048576,
                        'play_url' => 'https://zoom.us/rec/play/fake',
                        'download_url' => 'https://zoom.us/rec/download/fake',
                        'status' => 'completed',
                        'recording_type' => 'audio_transcript',
                    ],
                ],
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function TranscriptGet(array $config, mixed $fake): array|\stdClass
    {
        return [
        'meeting_id' => ((($v = $config['meetingId'] ?? null) !== null && $v !== '') ? (string) $v : implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 10)))),
        'account_id' => $fake->id('acct'),
        'host_id' => $fake->id('u'),
        'meeting_topic' => 'Weekly sync',
        'transcript_created_time' => '2026-09-22T14:35:02Z',
        'can_download' => true,
        'download_restriction_reason' => '',
        'download_url' => 'https://zoom.us/rec/download/fake-transcript',
        'auto_delete' => false,
        'auto_delete_date' => '',
    ];
    }
}

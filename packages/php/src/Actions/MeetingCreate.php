<?php

declare(strict_types=1);

namespace ParticleAcademy\Zoom\Actions;

use ParticleAcademy\Zoom\Zoom;
use ParticleAcademy\Connectors\ConnectorConfigException;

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
 * Schedule a Zoom meeting and get its join link.
 *
 * POST /users/{userId}/meetings —
 * https://developers.zoom.us/docs/api/meetings/
 *
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Zoom or calls the faker.
 */
final class MeetingCreate
{
    public const OPERATION = 'meeting_create';
    public const METHOD = 'POST';
    public const PATH = '/users/{userId}/meetings';
    public const SIDE_EFFECTS = 'unsafe-to-replay';

    /**
     * Build the JSON body for one call.
     *
     * Validation fails loudly and specifically here, rather than three frames
     * later as an "invalid request" from Zoom.
     *
     * @param array<string,mixed> $config
     * An EMPTY body is `{}`, not `[]` — and PHP cannot tell those apart, because
     * both are `array()` and `json_encode` picks the list. So an empty one is
     * returned as an object. TypeScript and Python have no such ambiguity, which
     * is why this is a difference only the byte-parity suite can see.
     *
     * @return array<string,mixed>|\stdClass
     */
    public static function body(array $config): array|\stdClass
    {
        if (($config['userId'] ?? null) === null || ($config['userId'] ?? null) === '') {
            throw new ConnectorConfigException('meeting_create: "userId" is required (User).');
        }

        $meeting = $config['meeting'] ?? null;
        if ($meeting === null || $meeting === '') {
            throw new ConnectorConfigException('meeting_create: "meeting" is required (Meeting).');
        }
        if (is_string($meeting) && $meeting !== '') {
            try {
                json_decode($meeting, false, 512, JSON_THROW_ON_ERROR);
            } catch (\JsonException $e) {
                throw new ConnectorConfigException(
                    'meeting_create: "meeting" must be JSON: '.$e->getMessage(),
                );
            }
        }
        if ($meeting !== null && $meeting !== '') {
            $meetingDecoded = is_string($meeting) ? json_decode($meeting, false, 512, JSON_THROW_ON_ERROR) : $meeting;
            if (! ($meetingDecoded instanceof \stdClass) && ! (is_array($meetingDecoded) && $meetingDecoded !== [] && ! array_is_list($meetingDecoded))) {
                throw new ConnectorConfigException('meeting_create: "meeting" must be a JSON object — its keys become the request body.');
            }
        }

        $body = [];

        $value = $config['meeting'] ?? null;
        if ($value !== null && $value !== '') {
            $record = is_string($value) ? json_decode($value, false, 512, JSON_THROW_ON_ERROR) : $value;
            foreach ((array) $record as $name => $item) {
                $body[$name] = $item;
            }
        }

        $body = $body === [] ? new \stdClass() : $body;
        return $body;
    }

    /**
     * The request path, with each config value URL-ENCODED into it.
     *
     * `PATH` above is the TEMPLATE, which is what the descriptor advertises;
     * this is what a caller sends. A value interpolated raw changes which URL
     * is called — a range like `Sheet1!A:B` or a sheet named `Q1/Q2` — and the
     * provider answers 404 about the document rather than about the encoding.
     *
     * @param array<string,mixed> $config
     */
    public static function path(array $config): string
    {
        return '/users/'.rawurlencode((string) ($config['userId'] ?? '')).'/meetings';
    }
}

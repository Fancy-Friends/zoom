<?php

declare(strict_types=1);

namespace ParticleAcademy\Zoom\Actions;

use ParticleAcademy\Zoom\Zoom;
use ParticleAcademy\Connectors\ConnectorConfigException;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-update.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-update.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */
/**
 * Change a Zoom meeting's topic, time or settings.
 *
 * PATCH /meetings/{meetingId} — https://developers.zoom.us/docs/api/meetings/
 *
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Zoom or calls the faker.
 */
final class MeetingUpdate
{
    public const OPERATION = 'meeting_update';
    public const METHOD = 'PATCH';
    public const PATH = '/meetings/{meetingId}';
    public const SIDE_EFFECTS = 'idempotent';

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
        if (($config['meetingId'] ?? null) === null || ($config['meetingId'] ?? null) === '') {
            throw new ConnectorConfigException('meeting_update: "meetingId" is required (Meeting ID).');
        }

        $changes = $config['changes'] ?? null;
        if ($changes === null || $changes === '') {
            throw new ConnectorConfigException('meeting_update: "changes" is required (Changes).');
        }
        if (is_string($changes) && $changes !== '') {
            try {
                json_decode($changes, false, 512, JSON_THROW_ON_ERROR);
            } catch (\JsonException $e) {
                throw new ConnectorConfigException(
                    'meeting_update: "changes" must be JSON: '.$e->getMessage(),
                );
            }
        }
        if ($changes !== null && $changes !== '') {
            $changesDecoded = is_string($changes) ? json_decode($changes, false, 512, JSON_THROW_ON_ERROR) : $changes;
            if (! ($changesDecoded instanceof \stdClass) && ! (is_array($changesDecoded) && $changesDecoded !== [] && ! array_is_list($changesDecoded))) {
                throw new ConnectorConfigException('meeting_update: "changes" must be a JSON object — its keys become the request body.');
            }
        }

        $body = [];

        $value = $config['changes'] ?? null;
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
        return '/meetings/'.rawurlencode((string) ($config['meetingId'] ?? ''));
    }

    /**
     * The QUERY parameters, which are not the same as the body.
     *
     * A POST can carry both. Sent in the body instead, a parameter like
     * Sheets' `valueInputOption` is IGNORED and the provider falls back to its
     * own default — so the request succeeds and does the wrong thing.
     *
     * @param array<string,mixed> $config
     * @return array<string,mixed>|\stdClass
     */
    public static function query(array $config): array|\stdClass
    {
        $body = [];

        $value = $config['occurrenceId'] ?? null;
        if ($value !== null && $value !== '') {
            $body['occurrence_id'] = (string) $value;
        }

        $body = $body === [] ? new \stdClass() : $body;
        return $body;
    }
}

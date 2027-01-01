/**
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
 * List the recording files of one Zoom meeting -- video, audio, transcript and
 * chat.
 *
 * GET /meetings/{meetingId}/recordings —
 * https://developers.zoom.us/docs/api/meetings/
 *
 * Notice what is NOT here: no key, no base URL, no mode check, no retry loop,
 * no fake/real branch. This describes the request; callConnector resolves the
 * connection, picks the estate, and either calls Zoom or calls the faker.
 */

import {
  callConnector,
  type ConnectorResult,
  type RequestedMode,
  type Transport,
} from "@particle-academy/fancy-connector-core";
import { ZOOM } from "../service.js";

export const MEETING_RECORDING_GET_OPERATION = "meeting_recording_get";

export type MeetingRecordingGetOptions = {
  /** The node's resolved config. Keys: meetingId, includeFields. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function zoomMeetingRecordingGet(options: MeetingRecordingGetOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.meetingId === undefined || config.meetingId === null || config.meetingId === "") {
    throw new Error(`meeting_recording_get: "meetingId" is required (Meeting ID or UUID).`);
  }

  return callConnector(ZOOM, {
    operation: MEETING_RECORDING_GET_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: `/meetings/${encodeURIComponent(String(config.meetingId))}/recordings`,
      query: {
        ...(config.includeFields !== undefined && config.includeFields !== null && config.includeFields !== "" ? { "include_fields": String(config.includeFields) } : {}),
      },
    },
  });
}

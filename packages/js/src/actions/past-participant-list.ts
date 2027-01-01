/**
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
 * List who joined a finished Zoom meeting, when, and for how long.
 *
 * GET /past_meetings/{meetingId}/participants —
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

export const PAST_PARTICIPANT_LIST_OPERATION = "past_participant_list";

export type PastParticipantListOptions = {
  /** The node's resolved config. Keys: meetingId, pageSize, nextPageToken. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function zoomPastParticipantList(options: PastParticipantListOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.meetingId === undefined || config.meetingId === null || config.meetingId === "") {
    throw new Error(`past_participant_list: "meetingId" is required (Meeting ID or UUID).`);
  }

  {
    const n = Number(config.pageSize);
    const given = config.pageSize !== undefined && config.pageSize !== null && config.pageSize !== "";
    if (given && !(Number.isInteger(n))) {
      throw new Error(
        `past_participant_list: "pageSize" must be a integer, got ${JSON.stringify(config.pageSize)}.`,
      );
    }
  }

  return callConnector(ZOOM, {
    operation: PAST_PARTICIPANT_LIST_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: `/past_meetings/${encodeURIComponent(String(config.meetingId))}/participants`,
      query: {
        ...(config.pageSize !== undefined && config.pageSize !== null && config.pageSize !== "" ? { "page_size": Math.trunc(Number(config.pageSize)) } : {}),
        ...(config.nextPageToken !== undefined && config.nextPageToken !== null && config.nextPageToken !== "" ? { "next_page_token": String(config.nextPageToken) } : {}),
      },
    },
  });
}

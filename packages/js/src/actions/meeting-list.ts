/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * List a Zoom user's scheduled, live, upcoming or previous meetings.
 *
 * GET /users/{userId}/meetings — https://developers.zoom.us/docs/api/meetings/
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

export const MEETING_LIST_OPERATION = "meeting_list";

export type MeetingListOptions = {
  /** The node's resolved config. Keys: userId, type, pageSize, nextPageToken. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function zoomMeetingList(options: MeetingListOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.userId === undefined || config.userId === null || config.userId === "") {
    throw new Error(`meeting_list: "userId" is required (User).`);
  }

  {
    const n = Number(config.pageSize);
    const given = config.pageSize !== undefined && config.pageSize !== null && config.pageSize !== "";
    if (given && !(Number.isInteger(n))) {
      throw new Error(
        `meeting_list: "pageSize" must be a integer, got ${JSON.stringify(config.pageSize)}.`,
      );
    }
  }

  return callConnector(ZOOM, {
    operation: MEETING_LIST_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: `/users/${encodeURIComponent(String(config.userId))}/meetings`,
      query: {
        ...(config.type !== undefined && config.type !== null && config.type !== "" ? { "type": String(config.type) } : {}),
        ...(config.pageSize !== undefined && config.pageSize !== null && config.pageSize !== "" ? { "page_size": Math.trunc(Number(config.pageSize)) } : {}),
        ...(config.nextPageToken !== undefined && config.nextPageToken !== null && config.nextPageToken !== "" ? { "next_page_token": String(config.nextPageToken) } : {}),
      },
    },
  });
}

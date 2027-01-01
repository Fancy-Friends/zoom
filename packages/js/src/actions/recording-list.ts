/**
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
 * List a Zoom user's cloud recordings, transcripts included, in a date window.
 *
 * GET /users/{userId}/recordings —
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

export const RECORDING_LIST_OPERATION = "recording_list";

export type RecordingListOptions = {
  /** The node's resolved config. Keys: userId, from, to, pageSize, nextPageToken. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function zoomRecordingList(options: RecordingListOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.userId === undefined || config.userId === null || config.userId === "") {
    throw new Error(`recording_list: "userId" is required (User).`);
  }

  if (config.from === undefined || config.from === null || config.from === "") {
    throw new Error(`recording_list: "from" is required (From).`);
  }

  {
    const n = Number(config.pageSize);
    const given = config.pageSize !== undefined && config.pageSize !== null && config.pageSize !== "";
    if (given && !(Number.isInteger(n))) {
      throw new Error(
        `recording_list: "pageSize" must be a integer, got ${JSON.stringify(config.pageSize)}.`,
      );
    }
  }

  return callConnector(ZOOM, {
    operation: RECORDING_LIST_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: `/users/${encodeURIComponent(String(config.userId))}/recordings`,
      query: {
        "from": String(config.from),
        ...(config.to !== undefined && config.to !== null && config.to !== "" ? { "to": String(config.to) } : {}),
        ...(config.pageSize !== undefined && config.pageSize !== null && config.pageSize !== "" ? { "page_size": Math.trunc(Number(config.pageSize)) } : {}),
        ...(config.nextPageToken !== undefined && config.nextPageToken !== null && config.nextPageToken !== "" ? { "next_page_token": String(config.nextPageToken) } : {}),
      },
    },
  });
}

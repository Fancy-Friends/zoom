/**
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
 * Notice what is NOT here: no key, no base URL, no mode check, no retry loop,
 * no fake/real branch. This describes the request; callConnector resolves the
 * connection, picks the estate, and either calls Zoom or calls the faker.
 *
 * sideEffects: unsafe-to-replay.
 */

import {
  callConnector,
  type ConnectorResult,
  type RequestedMode,
  type Transport,
} from "@particle-academy/fancy-connector-core";
import { ZOOM } from "../service.js";

export const MEETING_CREATE_OPERATION = "meeting_create";

export type MeetingCreateOptions = {
  /** The node's resolved config. Keys: userId, meeting. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function zoomMeetingCreate(options: MeetingCreateOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.userId === undefined || config.userId === null || config.userId === "") {
    throw new Error(`meeting_create: "userId" is required (User).`);
  }

  if (config.meeting === undefined || config.meeting === null || config.meeting === "") {
    throw new Error(`meeting_create: "meeting" is required (Meeting).`);
  }
  if (typeof config.meeting === "string" && config.meeting !== "") {
    try {
      JSON.parse(config.meeting);
    } catch (error) {
      throw new Error(`meeting_create: "meeting" must be JSON: ${(error as Error).message}`);
    }
  }
  if (config.meeting !== undefined && config.meeting !== null && config.meeting !== "") {
    const parsed: unknown = typeof config.meeting === "string" ? JSON.parse(config.meeting) : config.meeting;
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("meeting_create: \"meeting\" must be a JSON object — its keys become the request body.");
    }
  }

  return callConnector(ZOOM, {
    operation: MEETING_CREATE_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "POST",
      path: `/users/${encodeURIComponent(String(config.userId))}/meetings`,
      json: {
        ...(config.meeting !== undefined && config.meeting !== null && config.meeting !== "" ? ((typeof config.meeting === "string" ? JSON.parse(config.meeting) : config.meeting) as Record<string, unknown>) : {}),
      },
    },
  });
}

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
 * Create meeting — Schedule a Zoom meeting and get its join link.
 *
 * https://developers.zoom.us/docs/api/meetings/
 *
 * `unsafe-to-replay`.
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_MEETING_CREATE_KIND = "@particle-academy/zoom_meeting_create";
export const ZOOM_MEETING_CREATE_OPERATION = "meeting_create";

export const ZOOM_MEETING_CREATE_META = zoomMeta("action", "create a Zoom meeting", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_MEETING_CREATE_OUTPUT: OutputField[] = [
  {
    "path": "data.id",
    "type": "number",
    "description": "The new meeting's id."
  },
  {
    "path": "data.uuid",
    "type": "string",
    "description": "Its UUID."
  },
  {
    "path": "data.join_url",
    "type": "string",
    "description": "The link participants join with."
  },
  {
    "path": "data.start_url",
    "type": "string",
    "description": "The link the HOST starts it with. Expires after two hours; meeting_get answers a fresh one. Treat as a secret."
  },
  {
    "path": "data.password",
    "type": "string",
    "description": "The passcode, when the meeting has one."
  },
  {
    "path": "data.start_time",
    "type": "string",
    "description": "ISO 8601 UTC."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const zoomMeetingCreateKind: NodeKindDefinition = defineConnectorKind(ZOOM_MEETING_CREATE_META, {
  name: ZOOM_MEETING_CREATE_KIND,
  aliases: ["zoom_meeting_create"],
  label: "Create meeting",
  description: "Schedule a Zoom meeting and get its join link.",
  icon: "🎥",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "unsafe-to-replay",
  outputShape: ZOOM_MEETING_CREATE_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "userId",
      "label": "User",
      "required": true,
      "default": "me",
      "description": "A Zoom user id or email. `me` is the user whose token is on the connection."
    },
    {
      "type": "json",
      "key": "meeting",
      "label": "Meeting",
      "required": true,
      "description": "Zoom's meeting object -- e.g. {\"topic\": \"Weekly sync\", \"type\": 2, \"start_time\": \"2026-09-22T14:00:00Z\", \"duration\": 30, \"settings\": {\"auto_recording\": \"cloud\"}}. type 1 is instant, 2 scheduled, 3 recurring with no fixed time, 8 recurring with a fixed time."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(ZOOM_MEETING_CREATE_META, config as Record<string, unknown>, "create a Zoom meeting"),
});

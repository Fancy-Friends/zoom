/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-delete.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-delete.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * Delete meeting — Delete a Zoom meeting, or one occurrence of a recurring
 * one.
 *
 * https://developers.zoom.us/docs/api/meetings/
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_MEETING_DELETE_KIND = "@particle-academy/zoom_meeting_delete";
export const ZOOM_MEETING_DELETE_OPERATION = "meeting_delete";

export const ZOOM_MEETING_DELETE_META = zoomMeta("action", "delete a Zoom meeting", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_MEETING_DELETE_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against. Zoom answers 204 with no body."
  }
];

export const zoomMeetingDeleteKind: NodeKindDefinition = defineConnectorKind(ZOOM_MEETING_DELETE_META, {
  name: ZOOM_MEETING_DELETE_KIND,
  aliases: ["zoom_meeting_delete"],
  label: "Delete meeting",
  description: "Delete a Zoom meeting, or one occurrence of a recurring one.",
  icon: "🗑️",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: ZOOM_MEETING_DELETE_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "meetingId",
      "label": "Meeting ID",
      "required": true,
      "description": "The meeting's numeric id, from its join URL or meeting_list."
    },
    {
      "type": "text",
      "key": "occurrenceId",
      "label": "Occurrence ID",
      "description": "Delete only this occurrence. Empty deletes the whole series."
    },
    {
      "type": "switch",
      "key": "cancelMeetingReminder",
      "label": "Email the cancellation",
      "default": false,
      "description": "Tell the host and alternative hosts by email."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(ZOOM_MEETING_DELETE_META, config as Record<string, unknown>, "delete a Zoom meeting"),
});

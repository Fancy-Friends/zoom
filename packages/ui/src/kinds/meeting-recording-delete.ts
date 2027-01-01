/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-recording-delete.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-recording-delete.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * Delete meeting recordings — Move a Zoom meeting's cloud recordings to the
 * trash, or delete them permanently.
 *
 * https://developers.zoom.us/docs/api/meetings/
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_MEETING_RECORDING_DELETE_KIND = "@particle-academy/zoom_meeting_recording_delete";
export const ZOOM_MEETING_RECORDING_DELETE_OPERATION = "meeting_recording_delete";

export const ZOOM_MEETING_RECORDING_DELETE_META = zoomMeta("action", "delete a meeting's recordings", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_MEETING_RECORDING_DELETE_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against. Zoom answers 204 with no body."
  }
];

export const zoomMeetingRecordingDeleteKind: NodeKindDefinition = defineConnectorKind(ZOOM_MEETING_RECORDING_DELETE_META, {
  name: ZOOM_MEETING_RECORDING_DELETE_KIND,
  aliases: ["zoom_meeting_recording_delete"],
  label: "Delete meeting recordings",
  description: "Move a Zoom meeting's cloud recordings to the trash, or delete them permanently.",
  icon: "🗑️",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: ZOOM_MEETING_RECORDING_DELETE_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "meetingId",
      "label": "Meeting ID or UUID",
      "required": true,
      "description": "The meeting's numeric id (recordings of its LATEST instance) or one instance's UUID, from past_instance_list or a webhook."
    },
    {
      "type": "select",
      "key": "action",
      "label": "How",
      "default": "trash",
      "description": "trash keeps them recoverable for 30 days; delete is permanent.",
      "options": [
        {
          "value": "trash",
          "label": "move to trash"
        },
        {
          "value": "delete",
          "label": "delete permanently"
        }
      ]
    }
  ],
  defaultConfig: {
    "mode": "auto",
    "action": "trash"
  },
  renderBody: ({ config }) =>
    summarize(ZOOM_MEETING_RECORDING_DELETE_META, config as Record<string, unknown>, "delete a meeting's recordings"),
});

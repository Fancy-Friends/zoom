/**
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
 * Update meeting — Change a Zoom meeting's topic, time or settings.
 *
 * https://developers.zoom.us/docs/api/meetings/
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_MEETING_UPDATE_KIND = "@particle-academy/zoom_meeting_update";
export const ZOOM_MEETING_UPDATE_OPERATION = "meeting_update";

export const ZOOM_MEETING_UPDATE_META = zoomMeta("action", "update a Zoom meeting", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_MEETING_UPDATE_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against. Zoom answers 204 with no body; meeting_get reads the result."
  }
];

export const zoomMeetingUpdateKind: NodeKindDefinition = defineConnectorKind(ZOOM_MEETING_UPDATE_META, {
  name: ZOOM_MEETING_UPDATE_KIND,
  aliases: ["zoom_meeting_update"],
  label: "Update meeting",
  description: "Change a Zoom meeting's topic, time or settings.",
  icon: "🎥",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: ZOOM_MEETING_UPDATE_OUTPUT,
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
      "description": "Change only this occurrence of a recurring meeting. Empty changes the whole series."
    },
    {
      "type": "json",
      "key": "changes",
      "label": "Changes",
      "required": true,
      "description": "The fields to change, as one JSON object -- e.g. {\"topic\": \"Q1 review\", \"settings\": {\"auto_recording\": \"cloud\"}}. A start_time in the past is ignored."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(ZOOM_MEETING_UPDATE_META, config as Record<string, unknown>, "update a Zoom meeting"),
});

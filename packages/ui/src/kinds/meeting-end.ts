/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-end.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-end.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * End meeting — End a Zoom meeting that is in progress, for everyone.
 *
 * https://developers.zoom.us/docs/api/meetings/
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_MEETING_END_KIND = "@particle-academy/zoom_meeting_end";
export const ZOOM_MEETING_END_OPERATION = "meeting_end";

export const ZOOM_MEETING_END_META = zoomMeta("action", "end a Zoom meeting", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_MEETING_END_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against. Zoom answers 204 with no body."
  }
];

export const zoomMeetingEndKind: NodeKindDefinition = defineConnectorKind(ZOOM_MEETING_END_META, {
  name: ZOOM_MEETING_END_KIND,
  aliases: ["zoom_meeting_end"],
  label: "End meeting",
  description: "End a Zoom meeting that is in progress, for everyone.",
  icon: "⏹️",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: ZOOM_MEETING_END_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "meetingId",
      "label": "Meeting ID",
      "required": true,
      "description": "The meeting's numeric id, from its join URL or meeting_list."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(ZOOM_MEETING_END_META, config as Record<string, unknown>, "end a Zoom meeting"),
});

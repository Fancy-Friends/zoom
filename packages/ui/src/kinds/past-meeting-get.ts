/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/past-meeting-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/past-meeting-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * Get past meeting — Read how a finished Zoom meeting went: when it ran, for
 * how long, and how many joined.
 *
 * https://developers.zoom.us/docs/api/meetings/
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_PAST_MEETING_GET_KIND = "@particle-academy/zoom_past_meeting_get";
export const ZOOM_PAST_MEETING_GET_OPERATION = "past_meeting_get";

export const ZOOM_PAST_MEETING_GET_META = zoomMeta("action", "a finished Zoom meeting", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_PAST_MEETING_GET_OUTPUT: OutputField[] = [
  {
    "path": "data.uuid",
    "type": "string",
    "description": "The instance's UUID."
  },
  {
    "path": "data.id",
    "type": "number",
    "description": "The meeting id."
  },
  {
    "path": "data.topic",
    "type": "string",
    "description": "The title."
  },
  {
    "path": "data.start_time",
    "type": "string",
    "description": "When it started, ISO 8601 UTC."
  },
  {
    "path": "data.end_time",
    "type": "string",
    "description": "When it ended."
  },
  {
    "path": "data.duration",
    "type": "number",
    "description": "Minutes."
  },
  {
    "path": "data.participants_count",
    "type": "number",
    "description": "How many joined."
  },
  {
    "path": "data.has_meeting_summary",
    "type": "boolean",
    "description": "Whether Zoom's AI Companion wrote a summary."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const zoomPastMeetingGetKind: NodeKindDefinition = defineConnectorKind(ZOOM_PAST_MEETING_GET_META, {
  name: ZOOM_PAST_MEETING_GET_KIND,
  aliases: ["zoom_past_meeting_get"],
  label: "Get past meeting",
  description: "Read how a finished Zoom meeting went: when it ran, for how long, and how many joined.",
  icon: "🎥",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: ZOOM_PAST_MEETING_GET_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "meetingId",
      "label": "Meeting ID or UUID",
      "required": true,
      "description": "The meeting's numeric id (details of its LATEST instance) or one instance's UUID, from past_instance_list or a webhook."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(ZOOM_PAST_MEETING_GET_META, config as Record<string, unknown>, "a finished Zoom meeting"),
});

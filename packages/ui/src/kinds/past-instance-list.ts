/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/past-instance-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/past-instance-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * List past instances — List each time a Zoom meeting has run, with each run's
 * UUID.
 *
 * https://developers.zoom.us/docs/api/meetings/
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_PAST_INSTANCE_LIST_KIND = "@particle-academy/zoom_past_instance_list";
export const ZOOM_PAST_INSTANCE_LIST_OPERATION = "past_instance_list";

export const ZOOM_PAST_INSTANCE_LIST_META = zoomMeta("action", "a meeting's past runs", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_PAST_INSTANCE_LIST_OUTPUT: OutputField[] = [
  {
    "path": "data.meetings",
    "type": "array",
    "description": "One entry per run."
  },
  {
    "path": "data.meetings[].uuid",
    "type": "string",
    "description": "That run's UUID."
  },
  {
    "path": "data.meetings[].start_time",
    "type": "string",
    "description": "When it started, ISO 8601 UTC."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const zoomPastInstanceListKind: NodeKindDefinition = defineConnectorKind(ZOOM_PAST_INSTANCE_LIST_META, {
  name: ZOOM_PAST_INSTANCE_LIST_KIND,
  aliases: ["zoom_past_instance_list"],
  label: "List past instances",
  description: "List each time a Zoom meeting has run, with each run's UUID.",
  icon: "🗓️",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: ZOOM_PAST_INSTANCE_LIST_OUTPUT,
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
    summarize(ZOOM_PAST_INSTANCE_LIST_META, config as Record<string, unknown>, "a meeting's past runs"),
});

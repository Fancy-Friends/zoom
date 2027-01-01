/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/past-participant-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/past-participant-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * List past participants — List who joined a finished Zoom meeting, when, and
 * for how long.
 *
 * https://developers.zoom.us/docs/api/meetings/
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_PAST_PARTICIPANT_LIST_KIND = "@particle-academy/zoom_past_participant_list";
export const ZOOM_PAST_PARTICIPANT_LIST_OPERATION = "past_participant_list";

export const ZOOM_PAST_PARTICIPANT_LIST_META = zoomMeta("action", "a finished meeting's participants", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_PAST_PARTICIPANT_LIST_OUTPUT: OutputField[] = [
  {
    "path": "data.participants",
    "type": "array",
    "description": "One row per join."
  },
  {
    "path": "data.participants[].name",
    "type": "string",
    "description": "The name shown in the meeting."
  },
  {
    "path": "data.participants[].user_email",
    "type": "string",
    "description": "Their email, when Zoom knows it."
  },
  {
    "path": "data.participants[].join_time",
    "type": "string",
    "description": "ISO 8601 UTC."
  },
  {
    "path": "data.participants[].leave_time",
    "type": "string",
    "description": "ISO 8601 UTC."
  },
  {
    "path": "data.participants[].duration",
    "type": "number",
    "description": "Seconds in the meeting for this join. 0 while Zoom is still processing."
  },
  {
    "path": "data.next_page_token",
    "type": "string",
    "description": "Empty on the last page; otherwise pass it back as Page token within 15 minutes."
  },
  {
    "path": "data.page_size",
    "type": "number",
    "description": "The page size Zoom used."
  },
  {
    "path": "data.total_records",
    "type": "number",
    "description": "How many participants there are in all."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const zoomPastParticipantListKind: NodeKindDefinition = defineConnectorKind(ZOOM_PAST_PARTICIPANT_LIST_META, {
  name: ZOOM_PAST_PARTICIPANT_LIST_KIND,
  aliases: ["zoom_past_participant_list"],
  label: "List past participants",
  description: "List who joined a finished Zoom meeting, when, and for how long.",
  icon: "👥",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: ZOOM_PAST_PARTICIPANT_LIST_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "meetingId",
      "label": "Meeting ID or UUID",
      "required": true,
      "description": "The meeting's numeric id (participants of its LATEST instance) or one instance's UUID, from past_instance_list or a webhook."
    },
    {
      "type": "number",
      "key": "pageSize",
      "label": "Page size",
      "min": 1,
      "max": 300,
      "description": "How many participants per page (Zoom's default is 30)."
    },
    {
      "type": "text",
      "key": "nextPageToken",
      "label": "Page token",
      "description": "next_page_token from the previous page. Empty for the first. Zoom expires it after 15 minutes."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(ZOOM_PAST_PARTICIPANT_LIST_META, config as Record<string, unknown>, "a finished meeting's participants"),
});

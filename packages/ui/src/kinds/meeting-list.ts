/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * List meetings — List a Zoom user's scheduled, live, upcoming or previous
 * meetings.
 *
 * https://developers.zoom.us/docs/api/meetings/
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_MEETING_LIST_KIND = "@particle-academy/zoom_meeting_list";
export const ZOOM_MEETING_LIST_OPERATION = "meeting_list";

export const ZOOM_MEETING_LIST_META = zoomMeta("action", "a user's Zoom meetings", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_MEETING_LIST_OUTPUT: OutputField[] = [
  {
    "path": "data.meetings",
    "type": "array",
    "description": "The meetings on this page."
  },
  {
    "path": "data.meetings[].id",
    "type": "number",
    "description": "The meeting id."
  },
  {
    "path": "data.meetings[].uuid",
    "type": "string",
    "description": "This instance's UUID."
  },
  {
    "path": "data.meetings[].topic",
    "type": "string",
    "description": "The title."
  },
  {
    "path": "data.meetings[].start_time",
    "type": "string",
    "description": "ISO 8601 UTC."
  },
  {
    "path": "data.meetings[].join_url",
    "type": "string",
    "description": "The join link."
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
    "description": "How many meetings there are in all."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const zoomMeetingListKind: NodeKindDefinition = defineConnectorKind(ZOOM_MEETING_LIST_META, {
  name: ZOOM_MEETING_LIST_KIND,
  aliases: ["zoom_meeting_list"],
  label: "List meetings",
  description: "List a Zoom user's scheduled, live, upcoming or previous meetings.",
  icon: "🎥",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: ZOOM_MEETING_LIST_OUTPUT,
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
      "type": "select",
      "key": "type",
      "label": "Which meetings",
      "default": "scheduled",
      "description": "scheduled is Zoom's default. upcoming, upcoming_meetings and previous_meetings reach back at most six months.",
      "options": [
        {
          "value": "scheduled",
          "label": "scheduled"
        },
        {
          "value": "live",
          "label": "live"
        },
        {
          "value": "upcoming",
          "label": "upcoming"
        },
        {
          "value": "upcoming_meetings",
          "label": "upcoming meetings"
        },
        {
          "value": "previous_meetings",
          "label": "previous meetings"
        }
      ]
    },
    {
      "type": "number",
      "key": "pageSize",
      "label": "Page size",
      "min": 1,
      "max": 300,
      "description": "How many meetings per page (Zoom's default is 30)."
    },
    {
      "type": "text",
      "key": "nextPageToken",
      "label": "Page token",
      "description": "next_page_token from the previous page. Empty for the first. Zoom expires it after 15 minutes."
    }
  ],
  defaultConfig: {
    "mode": "auto",
    "type": "scheduled"
  },
  renderBody: ({ config }) =>
    summarize(ZOOM_MEETING_LIST_META, config as Record<string, unknown>, "a user's Zoom meetings"),
});

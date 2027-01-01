/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/recording-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/recording-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * List recordings — List a Zoom user's cloud recordings, transcripts included,
 * in a date window.
 *
 * https://developers.zoom.us/docs/api/meetings/
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_RECORDING_LIST_KIND = "@particle-academy/zoom_recording_list";
export const ZOOM_RECORDING_LIST_OPERATION = "recording_list";

export const ZOOM_RECORDING_LIST_META = zoomMeta("action", "a user's Zoom recordings", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_RECORDING_LIST_OUTPUT: OutputField[] = [
  {
    "path": "data.meetings",
    "type": "array",
    "description": "Each recorded meeting, with its files."
  },
  {
    "path": "data.meetings[].uuid",
    "type": "string",
    "description": "The recorded instance's UUID."
  },
  {
    "path": "data.meetings[].id",
    "type": "number",
    "description": "The meeting id."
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
    "path": "data.meetings[].recording_files",
    "type": "array",
    "description": "Each file: file_type (MP4, M4A, TRANSCRIPT, CC, CHAT, TIMELINE, SUMMARY ...), file_extension (MP4, M4A, VTT, TXT, JSON ...), download_url, status, recording_start and recording_end. A CC or TIMELINE file has no id, status or file_size."
  },
  {
    "path": "data.meetings[].share_url",
    "type": "string",
    "description": "The link to share the recording."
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
    "description": "How many recorded meetings there are in all."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const zoomRecordingListKind: NodeKindDefinition = defineConnectorKind(ZOOM_RECORDING_LIST_META, {
  name: ZOOM_RECORDING_LIST_KIND,
  aliases: ["zoom_recording_list"],
  label: "List recordings",
  description: "List a Zoom user's cloud recordings, transcripts included, in a date window.",
  icon: "📼",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: ZOOM_RECORDING_LIST_OUTPUT,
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
      "type": "text",
      "key": "from",
      "label": "From",
      "required": true,
      "placeholder": "2026-09-01",
      "description": "The first day, yyyy-mm-dd UTC. The window is at most one month."
    },
    {
      "type": "text",
      "key": "to",
      "label": "To",
      "placeholder": "2026-09-30",
      "description": "The last day, yyyy-mm-dd UTC. Empty is Zoom's default."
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
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(ZOOM_RECORDING_LIST_META, config as Record<string, unknown>, "a user's Zoom recordings"),
});

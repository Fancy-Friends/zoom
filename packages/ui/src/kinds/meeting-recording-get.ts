/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-recording-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-recording-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * Get meeting recordings — List the recording files of one Zoom meeting --
 * video, audio, transcript and chat.
 *
 * https://developers.zoom.us/docs/api/meetings/
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_MEETING_RECORDING_GET_KIND = "@particle-academy/zoom_meeting_recording_get";
export const ZOOM_MEETING_RECORDING_GET_OPERATION = "meeting_recording_get";

export const ZOOM_MEETING_RECORDING_GET_META = zoomMeta("action", "a meeting's recordings", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_MEETING_RECORDING_GET_OUTPUT: OutputField[] = [
  {
    "path": "data.uuid",
    "type": "string",
    "description": "The recorded instance's UUID."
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
    "description": "ISO 8601 UTC."
  },
  {
    "path": "data.recording_files",
    "type": "array",
    "description": "Each file: file_type (MP4, M4A, TRANSCRIPT, CC, CHAT, TIMELINE, SUMMARY ...), file_extension (MP4, M4A, VTT, TXT, JSON ...), download_url, status, recording_start and recording_end. A CC or TIMELINE file has no id, status or file_size."
  },
  {
    "path": "data.share_url",
    "type": "string",
    "description": "The link to share the recording."
  },
  {
    "path": "data.download_access_token",
    "type": "string",
    "description": "Only when asked for: a Bearer token for download_url. A secret."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const zoomMeetingRecordingGetKind: NodeKindDefinition = defineConnectorKind(ZOOM_MEETING_RECORDING_GET_META, {
  name: ZOOM_MEETING_RECORDING_GET_KIND,
  aliases: ["zoom_meeting_recording_get"],
  label: "Get meeting recordings",
  description: "List the recording files of one Zoom meeting -- video, audio, transcript and chat.",
  icon: "📼",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: ZOOM_MEETING_RECORDING_GET_OUTPUT,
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
      "key": "includeFields",
      "label": "Include download token",
      "default": "",
      "description": "download_access_token asks for a token that downloads the files without the user's OAuth token. Zoom accepts no other value.",
      "options": [
        {
          "value": "",
          "label": "no"
        },
        {
          "value": "download_access_token",
          "label": "yes"
        }
      ]
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(ZOOM_MEETING_RECORDING_GET_META, config as Record<string, unknown>, "a meeting's recordings"),
});

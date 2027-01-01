/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/transcript-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/transcript-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * Get transcript — Find a Zoom meeting's transcript and whether it can be
 * downloaded.
 *
 * https://developers.zoom.us/docs/api/meetings/
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { zoomMeta } from "../service.js";

export const ZOOM_TRANSCRIPT_GET_KIND = "@particle-academy/zoom_transcript_get";
export const ZOOM_TRANSCRIPT_GET_OPERATION = "transcript_get";

export const ZOOM_TRANSCRIPT_GET_META = zoomMeta("action", "a meeting's transcript", "https://developers.zoom.us/docs/api/meetings/");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const ZOOM_TRANSCRIPT_GET_OUTPUT: OutputField[] = [
  {
    "path": "data.meeting_id",
    "type": "string",
    "description": "The meeting."
  },
  {
    "path": "data.meeting_topic",
    "type": "string",
    "description": "The title."
  },
  {
    "path": "data.transcript_created_time",
    "type": "string",
    "description": "ISO 8601 UTC."
  },
  {
    "path": "data.can_download",
    "type": "boolean",
    "description": "Whether download_url may be fetched. When false, download_restriction_reason says why."
  },
  {
    "path": "data.download_restriction_reason",
    "type": "string",
    "description": "Why the transcript cannot be downloaded, when it cannot."
  },
  {
    "path": "data.download_url",
    "type": "string",
    "description": "The transcript file; fetch it with the user's OAuth token as a Bearer header. This connector does not download it."
  },
  {
    "path": "data.auto_delete_date",
    "type": "string",
    "description": "When Zoom will delete it, if auto-delete is on."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const zoomTranscriptGetKind: NodeKindDefinition = defineConnectorKind(ZOOM_TRANSCRIPT_GET_META, {
  name: ZOOM_TRANSCRIPT_GET_KIND,
  aliases: ["zoom_transcript_get"],
  label: "Get transcript",
  description: "Find a Zoom meeting's transcript and whether it can be downloaded.",
  icon: "📝",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: ZOOM_TRANSCRIPT_GET_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "meetingId",
      "label": "Meeting ID or UUID",
      "required": true,
      "description": "The meeting's numeric id (the transcript of its LATEST instance) or one instance's UUID, from past_instance_list or a webhook."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(ZOOM_TRANSCRIPT_GET_META, config as Record<string, unknown>, "a meeting's transcript"),
});

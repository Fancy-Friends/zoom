/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/manifest.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/manifest.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * Zoom's node kinds for fancy-flow.
 *
 * Install this on every host. The TypeScript executors live in the js
 * package's `./flow` subpath; PHP and Python hosts run their own and need only
 * this.
 */

export * from "./service.js";
export * from "./kinds/meeting-create.js";
export * from "./kinds/meeting-delete.js";
export * from "./kinds/meeting-end.js";
export * from "./kinds/meeting-get.js";
export * from "./kinds/meeting-list.js";
export * from "./kinds/meeting-recording-delete.js";
export * from "./kinds/meeting-recording-get.js";
export * from "./kinds/meeting-update.js";
export * from "./kinds/obf-token-create.js";
export * from "./kinds/past-instance-list.js";
export * from "./kinds/past-meeting-get.js";
export * from "./kinds/past-participant-list.js";
export * from "./kinds/recording-list.js";
export * from "./kinds/transcript-get.js";

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { zoomMeetingCreateKind } from "./kinds/meeting-create.js";
import { zoomMeetingDeleteKind } from "./kinds/meeting-delete.js";
import { zoomMeetingEndKind } from "./kinds/meeting-end.js";
import { zoomMeetingGetKind } from "./kinds/meeting-get.js";
import { zoomMeetingListKind } from "./kinds/meeting-list.js";
import { zoomMeetingRecordingDeleteKind } from "./kinds/meeting-recording-delete.js";
import { zoomMeetingRecordingGetKind } from "./kinds/meeting-recording-get.js";
import { zoomMeetingUpdateKind } from "./kinds/meeting-update.js";
import { zoomObfTokenCreateKind } from "./kinds/obf-token-create.js";
import { zoomPastInstanceListKind } from "./kinds/past-instance-list.js";
import { zoomPastMeetingGetKind } from "./kinds/past-meeting-get.js";
import { zoomPastParticipantListKind } from "./kinds/past-participant-list.js";
import { zoomRecordingListKind } from "./kinds/recording-list.js";
import { zoomTranscriptGetKind } from "./kinds/transcript-get.js";

/** Every Zoom kind, for a host that registers the lot. */
export const ZOOM_KINDS: NodeKindDefinition[] = [
  zoomMeetingCreateKind,
  zoomMeetingDeleteKind,
  zoomMeetingEndKind,
  zoomMeetingGetKind,
  zoomMeetingListKind,
  zoomMeetingRecordingDeleteKind,
  zoomMeetingRecordingGetKind,
  zoomMeetingUpdateKind,
  zoomObfTokenCreateKind,
  zoomPastInstanceListKind,
  zoomPastMeetingGetKind,
  zoomPastParticipantListKind,
  zoomRecordingListKind,
  zoomTranscriptGetKind,
];

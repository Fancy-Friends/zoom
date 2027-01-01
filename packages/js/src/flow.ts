/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ + triggers/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ + triggers/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * Zoom's node kinds with their TypeScript executors attached — for hosts that
 * EXECUTE on TS.
 *
 * The authoring surface in @particle-academy/zoom-ui carries no executor: the
 * editor is React on every host, so a PHP or Python project installs the ui
 * package and never this one.
 */

import type { NodeExecutor, NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import {
  idempotencyKeyFor,
  NO_IDEMPOTENCY_KEY_WARNING,
  resolveConnection,
  triggerEvent,
  type RequestedMode,
} from "@particle-academy/fancy-connector-core";
import { ZOOM } from "./service.js";

import {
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
} from "@particle-academy/zoom-ui";

import { zoomMeetingCreate } from "./actions/meeting-create.js";
import { zoomMeetingDelete } from "./actions/meeting-delete.js";
import { zoomMeetingEnd } from "./actions/meeting-end.js";
import { zoomMeetingGet } from "./actions/meeting-get.js";
import { zoomMeetingList } from "./actions/meeting-list.js";
import { zoomMeetingRecordingDelete } from "./actions/meeting-recording-delete.js";
import { zoomMeetingRecordingGet } from "./actions/meeting-recording-get.js";
import { zoomMeetingUpdate } from "./actions/meeting-update.js";
import { zoomObfTokenCreate } from "./actions/obf-token-create.js";
import { zoomPastInstanceList } from "./actions/past-instance-list.js";
import { zoomPastMeetingGet } from "./actions/past-meeting-get.js";
import { zoomPastParticipantList } from "./actions/past-participant-list.js";
import { zoomRecordingList } from "./actions/recording-list.js";
import { zoomTranscriptGet } from "./actions/transcript-get.js";

export const zoomMeetingCreateExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomMeetingCreate({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom meeting_create ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomMeetingDeleteExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomMeetingDelete({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom meeting_delete ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomMeetingEndExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomMeetingEnd({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom meeting_end ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomMeetingGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomMeetingGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom meeting_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomMeetingListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomMeetingList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom meeting_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomMeetingRecordingDeleteExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomMeetingRecordingDelete({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom meeting_recording_delete ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomMeetingRecordingGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomMeetingRecordingGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom meeting_recording_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomMeetingUpdateExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomMeetingUpdate({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom meeting_update ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomObfTokenCreateExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomObfTokenCreate({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom obf_token_create ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomPastInstanceListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomPastInstanceList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom past_instance_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomPastMeetingGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomPastMeetingGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom past_meeting_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomPastParticipantListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomPastParticipantList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom past_participant_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomRecordingListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomRecordingList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom recording_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const zoomTranscriptGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await zoomTranscriptGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `zoom transcript_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

/** The kinds a TypeScript host registers. */
export const ZOOM_RUNNABLE_KINDS: NodeKindDefinition[] = [
  { ...zoomMeetingCreateKind, executor: zoomMeetingCreateExecutor },
  { ...zoomMeetingDeleteKind, executor: zoomMeetingDeleteExecutor },
  { ...zoomMeetingEndKind, executor: zoomMeetingEndExecutor },
  { ...zoomMeetingGetKind, executor: zoomMeetingGetExecutor },
  { ...zoomMeetingListKind, executor: zoomMeetingListExecutor },
  { ...zoomMeetingRecordingDeleteKind, executor: zoomMeetingRecordingDeleteExecutor },
  { ...zoomMeetingRecordingGetKind, executor: zoomMeetingRecordingGetExecutor },
  { ...zoomMeetingUpdateKind, executor: zoomMeetingUpdateExecutor },
  { ...zoomObfTokenCreateKind, executor: zoomObfTokenCreateExecutor },
  { ...zoomPastInstanceListKind, executor: zoomPastInstanceListExecutor },
  { ...zoomPastMeetingGetKind, executor: zoomPastMeetingGetExecutor },
  { ...zoomPastParticipantListKind, executor: zoomPastParticipantListExecutor },
  { ...zoomRecordingListKind, executor: zoomRecordingListExecutor },
  { ...zoomTranscriptGetKind, executor: zoomTranscriptGetExecutor },
];

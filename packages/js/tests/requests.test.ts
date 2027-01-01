/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * What Zoom actually receives.
 *
 * Every assertion below is about the request rather than the response, and
 * none of it touches the network: the transport is a stub that records what it
 * was handed.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import type { PreparedRequest } from "@particle-academy/fancy-connector-core";

import { zoomMeetingCreate } from "../src/actions/meeting-create.js";
import { zoomMeetingDelete } from "../src/actions/meeting-delete.js";
import { zoomMeetingEnd } from "../src/actions/meeting-end.js";
import { zoomMeetingGet } from "../src/actions/meeting-get.js";
import { zoomMeetingList } from "../src/actions/meeting-list.js";
import { zoomMeetingRecordingDelete } from "../src/actions/meeting-recording-delete.js";
import { zoomMeetingRecordingGet } from "../src/actions/meeting-recording-get.js";
import { zoomMeetingUpdate } from "../src/actions/meeting-update.js";
import { zoomObfTokenCreate } from "../src/actions/obf-token-create.js";
import { zoomPastInstanceList } from "../src/actions/past-instance-list.js";
import { zoomPastMeetingGet } from "../src/actions/past-meeting-get.js";
import { zoomPastParticipantList } from "../src/actions/past-participant-list.js";
import { zoomRecordingList } from "../src/actions/recording-list.js";
import { zoomTranscriptGet } from "../src/actions/transcript-get.js";

/** Capture the prepared request instead of sending it. */
function capture() {
  const seen: PreparedRequest[] = [];

  return {
    seen,
    transport: async (request: PreparedRequest) => {
      seen.push(request);

      return { status: 200, body: JSON.stringify({ id: "captured" }), headers: {} };
    },
  };
}

const CREDENTIALS = {
  "clientId": "test_clientId",
  "clientSecret": "test_clientSecret",
  "accessToken": "test_accessToken",
  "refreshToken": "test_refreshToken"
};

test("meeting_create sends POST /users/{userId}/meetings", async () => {
  const { seen, transport } = capture();

  await zoomMeetingCreate({
    config: {
      "userId": "example-userId",
      "meeting": "{\"Name\":\"Acme\",\"NumberOfEmployees\":40,\"IsActive__c\":true,\"Address__c\":{\"City\":\"Oslo\"}}"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "POST");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/users/example-userId/meetings"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "Name": "Acme",
    "NumberOfEmployees": 40,
    "IsActive__c": true,
    "Address__c": {
      "City": "Oslo"
    }
  });
});

test("meeting_delete sends DELETE /meetings/{meetingId}", async () => {
  const { seen, transport } = capture();

  await zoomMeetingDelete({
    config: {
      "meetingId": "example-meetingId",
      "occurrenceId": "example-occurrenceId",
      "cancelMeetingReminder": true
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "DELETE");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/meetings/example-meetingId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "occurrence_id": "example-occurrenceId",
      "cancel_meeting_reminder": "true"
    },
  );
});

test("meeting_end sends PUT /meetings/{meetingId}/status", async () => {
  const { seen, transport } = capture();

  await zoomMeetingEnd({
    config: {
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "PUT");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/meetings/example-meetingId/status"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "action": "end"
  });
});

test("meeting_get sends GET /meetings/{meetingId}", async () => {
  const { seen, transport } = capture();

  await zoomMeetingGet({
    config: {
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/meetings/example-meetingId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("meeting_list sends GET /users/{userId}/meetings", async () => {
  const { seen, transport } = capture();

  await zoomMeetingList({
    config: {
      "userId": "example-userId",
      "type": "scheduled",
      "pageSize": 1000,
      "nextPageToken": "example-nextPageToken"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/users/example-userId/meetings"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "type": "scheduled",
      "page_size": "1000",
      "next_page_token": "example-nextPageToken"
    },
  );
});

test("meeting_recording_delete sends DELETE /meetings/{meetingId}/recordings", async () => {
  const { seen, transport } = capture();

  await zoomMeetingRecordingDelete({
    config: {
      "meetingId": "example-meetingId",
      "action": "trash"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "DELETE");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/meetings/example-meetingId/recordings"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "action": "trash"
    },
  );
});

test("meeting_recording_get sends GET /meetings/{meetingId}/recordings", async () => {
  const { seen, transport } = capture();

  await zoomMeetingRecordingGet({
    config: {
      "meetingId": "example-meetingId",
      "includeFields": "download_access_token"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/meetings/example-meetingId/recordings"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "include_fields": "download_access_token"
    },
  );
});

test("meeting_update sends PATCH /meetings/{meetingId}", async () => {
  const { seen, transport } = capture();

  await zoomMeetingUpdate({
    config: {
      "meetingId": "example-meetingId",
      "occurrenceId": "example-occurrenceId",
      "changes": "{\"Name\":\"Acme\",\"NumberOfEmployees\":40,\"IsActive__c\":true,\"Address__c\":{\"City\":\"Oslo\"}}"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "PATCH");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/meetings/example-meetingId"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "Name": "Acme",
    "NumberOfEmployees": 40,
    "IsActive__c": true,
    "Address__c": {
      "City": "Oslo"
    }
  });
});

test("obf_token_create sends GET /users/me/token", async () => {
  const { seen, transport } = capture();

  await zoomObfTokenCreate({
    config: {
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/users/me/token"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "meeting_id": "example-meetingId",
      "type": "onbehalf"
    },
  );
});

test("past_instance_list sends GET /past_meetings/{meetingId}/instances", async () => {
  const { seen, transport } = capture();

  await zoomPastInstanceList({
    config: {
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/past_meetings/example-meetingId/instances"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("past_meeting_get sends GET /past_meetings/{meetingId}", async () => {
  const { seen, transport } = capture();

  await zoomPastMeetingGet({
    config: {
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/past_meetings/example-meetingId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("past_participant_list sends GET /past_meetings/{meetingId}/participants", async () => {
  const { seen, transport } = capture();

  await zoomPastParticipantList({
    config: {
      "meetingId": "example-meetingId",
      "pageSize": 1000,
      "nextPageToken": "example-nextPageToken"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/past_meetings/example-meetingId/participants"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "page_size": "1000",
      "next_page_token": "example-nextPageToken"
    },
  );
});

test("recording_list sends GET /users/{userId}/recordings", async () => {
  const { seen, transport } = capture();

  await zoomRecordingList({
    config: {
      "userId": "example-userId",
      "from": "example-from",
      "to": "example-to",
      "pageSize": 1000,
      "nextPageToken": "example-nextPageToken"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/users/example-userId/recordings"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "from": "example-from",
      "to": "example-to",
      "page_size": "1000",
      "next_page_token": "example-nextPageToken"
    },
  );
});

test("transcript_get sends GET /meetings/{meetingId}/transcript", async () => {
  const { seen, transport } = capture();

  await zoomTranscriptGet({
    config: {
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/meetings/example-meetingId/transcript"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("the credential is placed the way the provider wants it", async () => {
  const { seen, transport } = capture();

  await zoomMeetingCreate({
    config: {
      "userId": "example-userId",
      "meeting": "{\"Name\":\"Acme\",\"NumberOfEmployees\":40,\"IsActive__c\":true,\"Address__c\":{\"City\":\"Oslo\"}}"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen[0]!.headers.Authorization, "Bearer test_accessToken");
});

test("a missing required field is refused BEFORE anything is sent", async () => {
  // Nothing was attempted, so there is nothing to classify — and the message names
  // the field, rather than letting the provider answer three frames later with
  // "invalid request".
  const { seen, transport } = capture();

  await assert.rejects(
    zoomMeetingCreate({
      config: {
        "meeting": "{\"Name\":\"Acme\",\"NumberOfEmployees\":40,\"IsActive__c\":true,\"Address__c\":{\"City\":\"Oslo\"}}"
      },
      credentials: CREDENTIALS,
      mode: "live",
      transport,
    }),
    new RegExp("userId"),
  );

  assert.equal(seen.length, 0, "the request must not have been sent");
});

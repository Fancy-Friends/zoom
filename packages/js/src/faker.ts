/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/fixtures/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/fixtures/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * The Zoom faker.
 *
 * Shapes, not behaviour: the goal is that a downstream node sees the field
 * NAMES Zoom actually publishes, so an author can wire {{ $json.data.id }}
 * against a fake and have it keep working against the real thing.
 *
 * Deterministic — same inputs, same output. A faker returning a fresh uuid
 * every call cannot be asserted on, so its fixtures degrade to "it did not
 * throw", which is the assertion that catches nothing.
 */

import type { ConnectorFaker, FakeRequest } from "@particle-academy/fancy-connector-core";

function fakeMeetingCreate({ config, fake }: FakeRequest): unknown {
  return {
    "uuid": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "id": Array.from({ length: 10 }, () => fake.int(0, 9)).join(""),
    "host_id": fake.id("u"),
    "topic": "Weekly sync",
    "type": 2,
    "start_time": "2026-09-22T14:00:00Z",
    "duration": 30,
    "timezone": "America/New_York",
    "agenda": "",
    "created_at": "2026-09-15T10:00:00Z",
    "join_url": "https://zoom.us/j/1234567890?pwd=fake",
    "start_url": "https://zoom.us/s/1234567890?zak=fake",
    "password": Array.from({ length: 6 }, () => fake.int(0, 9)).join(""),
    "status": "waiting",
    "settings": {
      "auto_recording": "none",
      "waiting_room": true,
    },
  };
}

function fakeMeetingDelete({ config, fake }: FakeRequest): unknown {
  return {};
}

function fakeMeetingEnd({ config, fake }: FakeRequest): unknown {
  return {};
}

function fakeMeetingGet({ config, fake }: FakeRequest): unknown {
  return {
    "id": (config.meetingId !== undefined && config.meetingId !== null && config.meetingId !== "" ? (Number.isFinite(Number(config.meetingId)) ? Math.trunc(Number(config.meetingId)) : null) : Array.from({ length: 10 }, () => fake.int(0, 9)).join("")),
    "uuid": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "host_id": fake.id("u"),
    "topic": "Weekly sync",
    "type": 2,
    "status": "waiting",
    "start_time": "2026-09-22T14:00:00Z",
    "duration": 30,
    "timezone": "America/New_York",
    "agenda": "",
    "join_url": "https://zoom.us/j/1234567890?pwd=fake",
    "password": Array.from({ length: 6 }, () => fake.int(0, 9)).join(""),
    "settings": {
      "waiting_room": true,
      "join_before_host": false,
      "approval_type": 2,
    },
  };
}

function fakeMeetingList({ config, fake }: FakeRequest): unknown {
  return {
    "next_page_token": "",
    "page_count": 1,
    "page_number": 1,
    "page_size": 30,
    "total_records": 1,
    "meetings": [
      {
        "uuid": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "id": Array.from({ length: 10 }, () => fake.int(0, 9)).join(""),
        "host_id": fake.id("u"),
        "topic": "Weekly sync",
        "type": 2,
        "start_time": "2026-09-22T14:00:00Z",
        "duration": 30,
        "timezone": "America/New_York",
        "agenda": "",
        "created_at": "2026-09-15T10:00:00Z",
        "join_url": "https://zoom.us/j/1234567890?pwd=fake",
        "pmi": "",
      },
    ],
  };
}

function fakeMeetingRecordingDelete({ config, fake }: FakeRequest): unknown {
  return {};
}

function fakeMeetingRecordingGet({ config, fake }: FakeRequest): unknown {
  return {
    "uuid": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "id": (config.meetingId !== undefined && config.meetingId !== null && config.meetingId !== "" ? (Number.isFinite(Number(config.meetingId)) ? Math.trunc(Number(config.meetingId)) : null) : Array.from({ length: 10 }, () => fake.int(0, 9)).join("")),
    "account_id": fake.id("acct"),
    "host_id": fake.id("u"),
    "topic": "Weekly sync",
    "type": 2,
    "start_time": "2026-09-22T14:00:51Z",
    "duration": 29,
    "total_size": 3145728,
    "recording_count": 3,
    "share_url": "https://zoom.us/rec/share/fake",
    "recording_files": [
      {
        "id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "meeting_id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "recording_start": "2026-09-22T14:01:02Z",
        "recording_end": "2026-09-22T14:29:10Z",
        "file_type": "MP4",
        "file_extension": "MP4",
        "file_size": 1048576,
        "play_url": "https://zoom.us/rec/play/fake",
        "download_url": "https://zoom.us/rec/download/fake",
        "status": "completed",
        "recording_type": "shared_screen_with_speaker_view",
      },
      {
        "id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "meeting_id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "recording_start": "2026-09-22T14:01:02Z",
        "recording_end": "2026-09-22T14:29:10Z",
        "file_type": "M4A",
        "file_extension": "M4A",
        "file_size": 1048576,
        "play_url": "https://zoom.us/rec/play/fake",
        "download_url": "https://zoom.us/rec/download/fake",
        "status": "completed",
        "recording_type": "audio_only",
      },
      {
        "id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "meeting_id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "recording_start": "2026-09-22T14:01:02Z",
        "recording_end": "2026-09-22T14:29:10Z",
        "file_type": "TRANSCRIPT",
        "file_extension": "VTT",
        "file_size": 1048576,
        "play_url": "https://zoom.us/rec/play/fake",
        "download_url": "https://zoom.us/rec/download/fake",
        "status": "completed",
        "recording_type": "audio_transcript",
      },
    ],
  };
}

function fakeMeetingUpdate({ config, fake }: FakeRequest): unknown {
  return {};
}

function fakeObfTokenCreate({ config, fake }: FakeRequest): unknown {
  return {
    "token": fake.id("obf"),
  };
}

function fakePastInstanceList({ config, fake }: FakeRequest): unknown {
  return {
    "meetings": [
      {
        "uuid": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "start_time": "2026-09-15T14:00:48Z",
      },
      {
        "uuid": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "start_time": "2026-09-22T14:00:51Z",
      },
    ],
  };
}

function fakePastMeetingGet({ config, fake }: FakeRequest): unknown {
  return {
    "uuid": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "id": Array.from({ length: 10 }, () => fake.int(0, 9)).join(""),
    "host_id": fake.id("u"),
    "type": 2,
    "topic": "Weekly sync",
    "user_name": "Ada Lovelace",
    "user_email": "ada@example.test",
    "start_time": "2026-09-22T14:00:51Z",
    "end_time": "2026-09-22T14:29:12Z",
    "duration": 29,
    "total_minutes": 84,
    "participants_count": 3,
    "dept": "",
    "source": "Zoom",
    "has_meeting_summary": false,
  };
}

function fakePastParticipantList({ config, fake }: FakeRequest): unknown {
  return {
    "next_page_token": "",
    "page_count": 1,
    "page_size": 30,
    "total_records": 2,
    "participants": [
      {
        "id": fake.id("p"),
        "user_id": Array.from({ length: 8 }, () => fake.int(0, 9)).join(""),
        "name": "Ada Lovelace",
        "user_email": "ada@example.test",
        "join_time": "2026-09-22T14:00:51Z",
        "leave_time": "2026-09-22T14:29:12Z",
        "duration": 1701,
        "status": "in_meeting",
        "failover": false,
        "internal_user": true,
        "registrant_id": "",
      },
      {
        "id": fake.id("p"),
        "user_id": Array.from({ length: 8 }, () => fake.int(0, 9)).join(""),
        "name": "Grace Hopper",
        "user_email": "grace@example.test",
        "join_time": "2026-09-22T14:02:10Z",
        "leave_time": "2026-09-22T14:29:12Z",
        "duration": 1622,
        "status": "in_meeting",
        "failover": false,
        "internal_user": false,
        "registrant_id": "",
      },
    ],
  };
}

function fakeRecordingList({ config, fake }: FakeRequest): unknown {
  return {
    "from": (config.from !== undefined && config.from !== null && config.from !== "" ? String(config.from) : "2026-09-01"),
    "to": (config.to !== undefined && config.to !== null && config.to !== "" ? String(config.to) : "2026-09-30"),
    "page_count": 1,
    "page_size": 30,
    "total_records": 1,
    "next_page_token": "",
    "meetings": [
      {
        "uuid": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "id": Array.from({ length: 10 }, () => fake.int(0, 9)).join(""),
        "account_id": fake.id("acct"),
        "host_id": fake.id("u"),
        "topic": "Weekly sync",
        "type": 2,
        "start_time": "2026-09-22T14:00:51Z",
        "duration": 29,
        "total_size": 3145728,
        "recording_count": 3,
        "share_url": "https://zoom.us/rec/share/fake",
        "recording_files": [
          {
            "id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
            "meeting_id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
            "recording_start": "2026-09-22T14:01:02Z",
            "recording_end": "2026-09-22T14:29:10Z",
            "file_type": "MP4",
            "file_extension": "MP4",
            "file_size": 1048576,
            "play_url": "https://zoom.us/rec/play/fake",
            "download_url": "https://zoom.us/rec/download/fake",
            "status": "completed",
            "recording_type": "shared_screen_with_speaker_view",
          },
          {
            "id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
            "meeting_id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
            "recording_start": "2026-09-22T14:01:02Z",
            "recording_end": "2026-09-22T14:29:10Z",
            "file_type": "M4A",
            "file_extension": "M4A",
            "file_size": 1048576,
            "play_url": "https://zoom.us/rec/play/fake",
            "download_url": "https://zoom.us/rec/download/fake",
            "status": "completed",
            "recording_type": "audio_only",
          },
          {
            "id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
            "meeting_id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
            "recording_start": "2026-09-22T14:01:02Z",
            "recording_end": "2026-09-22T14:29:10Z",
            "file_type": "TRANSCRIPT",
            "file_extension": "VTT",
            "file_size": 1048576,
            "play_url": "https://zoom.us/rec/play/fake",
            "download_url": "https://zoom.us/rec/download/fake",
            "status": "completed",
            "recording_type": "audio_transcript",
          },
        ],
      },
    ],
  };
}

function fakeTranscriptGet({ config, fake }: FakeRequest): unknown {
  return {
    "meeting_id": (config.meetingId !== undefined && config.meetingId !== null && config.meetingId !== "" ? String(config.meetingId) : Array.from({ length: 10 }, () => fake.int(0, 9)).join("")),
    "account_id": fake.id("acct"),
    "host_id": fake.id("u"),
    "meeting_topic": "Weekly sync",
    "transcript_created_time": "2026-09-22T14:35:02Z",
    "can_download": true,
    "download_restriction_reason": "",
    "download_url": "https://zoom.us/rec/download/fake-transcript",
    "auto_delete": false,
    "auto_delete_date": "",
  };
}

export const zoomFaker: ConnectorFaker = (operation, request) => {
  switch (operation) {
    case "meeting_create":
      return fakeMeetingCreate(request);

    case "meeting_delete":
      return fakeMeetingDelete(request);

    case "meeting_end":
      return fakeMeetingEnd(request);

    case "meeting_get":
      return fakeMeetingGet(request);

    case "meeting_list":
      return fakeMeetingList(request);

    case "meeting_recording_delete":
      return fakeMeetingRecordingDelete(request);

    case "meeting_recording_get":
      return fakeMeetingRecordingGet(request);

    case "meeting_update":
      return fakeMeetingUpdate(request);

    case "obf_token_create":
      return fakeObfTokenCreate(request);

    case "past_instance_list":
      return fakePastInstanceList(request);

    case "past_meeting_get":
      return fakePastMeetingGet(request);

    case "past_participant_list":
      return fakePastParticipantList(request);

    case "recording_list":
      return fakeRecordingList(request);

    case "transcript_get":
      return fakeTranscriptGet(request);

    default:
      // A faker asked for an operation it has no shape for must SAY so. Making
      // something up would produce a green run whose output silently has none
      // of the fields the author is about to reference.
      throw new Error(
        `zoom: no fake response is defined for "${operation}". ` +
          "Add a fixture under provider/fixtures/ and regenerate — a connector without a faker " +
          "cannot be developed against, tested, or demonstrated.",
      );
  }
};

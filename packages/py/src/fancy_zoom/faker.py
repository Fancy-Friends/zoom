# GENERATED FILE — do not edit.
#
# Emitted from provider/fixtures/ by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/fixtures/ (or weaver's template/) and regenerate:
#
# npm run provider -- zoom

"""The Zoom faker.

Bit-for-bit identical to the TypeScript and PHP fakers: the same FNV-1a seed
and the same xorshift32 sequence, so a golden fixture asserts the exact
faked payload and ALL THREE runtimes have to produce it. That turns the
faker into a parity test rather than a convenience — which matters, because
cross-runtime drift does not fail loudly. It completes, down one path, with
no error.
"""

from __future__ import annotations

from typing import Any

from ._fake import FakeValues


def _as_number(value: Any) -> float | None:
    """The coercion an `"as": "integer" | "number"` config binding uses: a value
    that IS a number, never int(float(...))'s uncaught ValueError on one that
    merely looks like text (a text field's auto-generated example, before an
    author has typed a real one).
    """
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _meeting_create(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "uuid": "-".join([fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]),
        "id": "".join(str(fake.int(0, 9)) for _ in range(10)),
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
        "password": "".join(str(fake.int(0, 9)) for _ in range(6)),
        "status": "waiting",
        "settings": {
            "auto_recording": "none",
            "waiting_room": True,
        },
    }


def _meeting_delete(config: dict[str, Any], fake: FakeValues) -> Any:
    return {}


def _meeting_end(config: dict[str, Any], fake: FakeValues) -> Any:
    return {}


def _meeting_get(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "id": (
            (int(_n) if (_n := _as_number(_v)) is not None else None)
            if (_v := config.get("meetingId")) is not None and _v != ""
            else "".join(str(fake.int(0, 9)) for _ in range(10))
        ),
        "uuid": "-".join([fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]),
        "host_id": fake.id("u"),
        "topic": "Weekly sync",
        "type": 2,
        "status": "waiting",
        "start_time": "2026-09-22T14:00:00Z",
        "duration": 30,
        "timezone": "America/New_York",
        "agenda": "",
        "join_url": "https://zoom.us/j/1234567890?pwd=fake",
        "password": "".join(str(fake.int(0, 9)) for _ in range(6)),
        "settings": {
            "waiting_room": True,
            "join_before_host": False,
            "approval_type": 2,
        },
    }


def _meeting_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "next_page_token": "",
        "page_count": 1,
        "page_number": 1,
        "page_size": 30,
        "total_records": 1,
        "meetings": [
            {
                "uuid": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "id": "".join(str(fake.int(0, 9)) for _ in range(10)),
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
    }


def _meeting_recording_delete(config: dict[str, Any], fake: FakeValues) -> Any:
    return {}


def _meeting_recording_get(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "uuid": "-".join([fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]),
        "id": (
            (int(_n) if (_n := _as_number(_v)) is not None else None)
            if (_v := config.get("meetingId")) is not None and _v != ""
            else "".join(str(fake.int(0, 9)) for _ in range(10))
        ),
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
                "id": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "meeting_id": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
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
                "id": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "meeting_id": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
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
                "id": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "meeting_id": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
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
    }


def _meeting_update(config: dict[str, Any], fake: FakeValues) -> Any:
    return {}


def _obf_token_create(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "token": fake.id("obf"),
    }


def _past_instance_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "meetings": [
            {
                "uuid": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "start_time": "2026-09-15T14:00:48Z",
            },
            {
                "uuid": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "start_time": "2026-09-22T14:00:51Z",
            },
        ],
    }


def _past_meeting_get(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "uuid": "-".join([fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]),
        "id": "".join(str(fake.int(0, 9)) for _ in range(10)),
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
        "has_meeting_summary": False,
    }


def _past_participant_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "next_page_token": "",
        "page_count": 1,
        "page_size": 30,
        "total_records": 2,
        "participants": [
            {
                "id": fake.id("p"),
                "user_id": "".join(str(fake.int(0, 9)) for _ in range(8)),
                "name": "Ada Lovelace",
                "user_email": "ada@example.test",
                "join_time": "2026-09-22T14:00:51Z",
                "leave_time": "2026-09-22T14:29:12Z",
                "duration": 1701,
                "status": "in_meeting",
                "failover": False,
                "internal_user": True,
                "registrant_id": "",
            },
            {
                "id": fake.id("p"),
                "user_id": "".join(str(fake.int(0, 9)) for _ in range(8)),
                "name": "Grace Hopper",
                "user_email": "grace@example.test",
                "join_time": "2026-09-22T14:02:10Z",
                "leave_time": "2026-09-22T14:29:12Z",
                "duration": 1622,
                "status": "in_meeting",
                "failover": False,
                "internal_user": False,
                "registrant_id": "",
            },
        ],
    }


def _recording_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "from": (
            str(_v)
            if (_v := config.get("from")) is not None and _v != ""
            else "2026-09-01"
        ),
        "to": (str(_v) if (_v := config.get("to")) is not None and _v != "" else "2026-09-30"),
        "page_count": 1,
        "page_size": 30,
        "total_records": 1,
        "next_page_token": "",
        "meetings": [
            {
                "uuid": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "id": "".join(str(fake.int(0, 9)) for _ in range(10)),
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
                        "id": "-".join(
                            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                        ),
                        "meeting_id": "-".join(
                            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                        ),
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
                        "id": "-".join(
                            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                        ),
                        "meeting_id": "-".join(
                            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                        ),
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
                        "id": "-".join(
                            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                        ),
                        "meeting_id": "-".join(
                            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                        ),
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
    }


def _transcript_get(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "meeting_id": (
            str(_v)
            if (_v := config.get("meetingId")) is not None and _v != ""
            else "".join(str(fake.int(0, 9)) for _ in range(10))
        ),
        "account_id": fake.id("acct"),
        "host_id": fake.id("u"),
        "meeting_topic": "Weekly sync",
        "transcript_created_time": "2026-09-22T14:35:02Z",
        "can_download": True,
        "download_restriction_reason": "",
        "download_url": "https://zoom.us/rec/download/fake-transcript",
        "auto_delete": False,
        "auto_delete_date": "",
    }


def respond(operation: str, request: dict[str, Any]) -> Any:
    """Dispatch to the fixture for one operation."""
    config: dict[str, Any] = request.get("config") or {}
    fake: FakeValues = request["fake"]

    if operation == "meeting_create":
        return _meeting_create(config, fake)

    if operation == "meeting_delete":
        return _meeting_delete(config, fake)

    if operation == "meeting_end":
        return _meeting_end(config, fake)

    if operation == "meeting_get":
        return _meeting_get(config, fake)

    if operation == "meeting_list":
        return _meeting_list(config, fake)

    if operation == "meeting_recording_delete":
        return _meeting_recording_delete(config, fake)

    if operation == "meeting_recording_get":
        return _meeting_recording_get(config, fake)

    if operation == "meeting_update":
        return _meeting_update(config, fake)

    if operation == "obf_token_create":
        return _obf_token_create(config, fake)

    if operation == "past_instance_list":
        return _past_instance_list(config, fake)

    if operation == "past_meeting_get":
        return _past_meeting_get(config, fake)

    if operation == "past_participant_list":
        return _past_participant_list(config, fake)

    if operation == "recording_list":
        return _recording_list(config, fake)

    if operation == "transcript_get":
        return _transcript_get(config, fake)

    # A faker asked for an operation it has no shape for must SAY so. Making
    # something up would produce a green run whose output silently has none of
    # the fields the author is about to reference.
    raise ValueError(
        f'zoom: no fake response is defined for "{operation}". '
        "Add a fixture under provider/fixtures/ and regenerate — a connector without a faker "
        "cannot be developed against, tested, or demonstrated."
    )

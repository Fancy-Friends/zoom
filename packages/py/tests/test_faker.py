# GENERATED FILE — do not edit.
#
# Emitted from provider/fixtures/ by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/fixtures/ (or weaver's template/) and regenerate:
#
# npm run provider -- zoom

"""The golden fixtures — the SAME values the TypeScript and PHP packages
assert.

Bit-for-bit identical is the claim, and this is what checks it for Python.
Cross-runtime drift does not fail loudly on its own: it completes, down one
path, with no error.
"""

import pytest

from fancy_zoom._fake import FakeValues, seed_for_call
from fancy_zoom.faker import respond


def test_meeting_create_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "meeting_create", config))

    faked = respond("meeting_create", {"config": config, "fake": fake})

    assert faked == {
        "uuid": "10e376b3-b890-db2d-1623-07fe8e4d10df",
        "id": "2727920414",
        "host_id": "u_fake_395493dacedf",
        "topic": "Weekly sync",
        "type": 2,
        "start_time": "2026-09-22T14:00:00Z",
        "duration": 30,
        "timezone": "America/New_York",
        "agenda": "",
        "created_at": "2026-09-15T10:00:00Z",
        "join_url": "https://zoom.us/j/1234567890?pwd=fake",
        "start_url": "https://zoom.us/s/1234567890?zak=fake",
        "password": "275815",
        "status": "waiting",
        "settings": {
            "auto_recording": "none",
            "waiting_room": True,
        },
    }


def test_meeting_delete_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "meeting_delete", config))

    faked = respond("meeting_delete", {"config": config, "fake": fake})

    assert faked == {}


def test_meeting_end_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "meeting_end", config))

    faked = respond("meeting_end", {"config": config, "fake": fake})

    assert faked == {}


def test_meeting_get_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "meeting_get", config))

    faked = respond("meeting_get", {"config": config, "fake": fake})

    assert faked == {
        "id": "9811075371",
        "uuid": "034dacf2-6ca5-4372-16fc-1db008fa8947",
        "host_id": "u_fake_1fe7dd5e6dc1",
        "topic": "Weekly sync",
        "type": 2,
        "status": "waiting",
        "start_time": "2026-09-22T14:00:00Z",
        "duration": 30,
        "timezone": "America/New_York",
        "agenda": "",
        "join_url": "https://zoom.us/j/1234567890?pwd=fake",
        "password": "798415",
        "settings": {
            "waiting_room": True,
            "join_before_host": False,
            "approval_type": 2,
        },
    }


def test_meeting_list_fakes_the_published_shape() -> None:
    config = {
        "type": "scheduled",
    }
    fake = FakeValues(seed_for_call("zoom", "meeting_list", config))

    faked = respond("meeting_list", {"config": config, "fake": fake})

    assert faked == {
        "next_page_token": "",
        "page_count": 1,
        "page_number": 1,
        "page_size": 30,
        "total_records": 1,
        "meetings": [
            {
                "uuid": "1c89cb06-98ca-5bbd-7b20-1f708d83d6dd",
                "id": "5718149101",
                "host_id": "u_fake_ad537fda97a3",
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


def test_meeting_recording_delete_fakes_the_published_shape() -> None:
    config = {
        "action": "trash",
    }
    fake = FakeValues(seed_for_call("zoom", "meeting_recording_delete", config))

    faked = respond("meeting_recording_delete", {"config": config, "fake": fake})

    assert faked == {}


def test_meeting_recording_get_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "meeting_recording_get", config))

    faked = respond("meeting_recording_get", {"config": config, "fake": fake})

    assert faked == {
        "uuid": "57eee36c-fbe7-b54c-31fb-ac1d42278f6d",
        "id": "9217123269",
        "account_id": "acct_fake_e92a69552413",
        "host_id": "u_fake_1f82e08331c6",
        "topic": "Weekly sync",
        "type": 2,
        "start_time": "2026-09-22T14:00:51Z",
        "duration": 29,
        "total_size": 3145728,
        "recording_count": 3,
        "share_url": "https://zoom.us/rec/share/fake",
        "recording_files": [
            {
                "id": "f830b549-3da5-b7d9-4aab-b5074c4bcd4e",
                "meeting_id": "a2c7e373-8b9c-de1d-46cd-47824410ef08",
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
                "id": "ce72e4ad-ce06-006a-9c67-e95a7a2065db",
                "meeting_id": "8c1f332e-2522-d026-0ca2-47ac19e856be",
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
                "id": "7e02c4a5-f458-46ba-66eb-e5bd63ff7196",
                "meeting_id": "98b6d358-1963-9055-b693-e2f9016f9844",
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


def test_meeting_update_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "meeting_update", config))

    faked = respond("meeting_update", {"config": config, "fake": fake})

    assert faked == {}


def test_obf_token_create_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "obf_token_create", config))

    faked = respond("obf_token_create", {"config": config, "fake": fake})

    assert faked == {
        "token": "obf_fake_5d85a56fcc2e",
    }


def test_past_instance_list_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "past_instance_list", config))

    faked = respond("past_instance_list", {"config": config, "fake": fake})

    assert faked == {
        "meetings": [
            {
                "uuid": "796d9650-bf59-6b91-95be-d9cc31c8a156",
                "start_time": "2026-09-15T14:00:48Z",
            },
            {
                "uuid": "314c0e9e-a36d-549e-6e6d-e6b6b813072c",
                "start_time": "2026-09-22T14:00:51Z",
            },
        ],
    }


def test_past_meeting_get_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "past_meeting_get", config))

    faked = respond("past_meeting_get", {"config": config, "fake": fake})

    assert faked == {
        "uuid": "5b90e1da-b2db-9e6e-c56f-c275b62ee2b9",
        "id": "3635581030",
        "host_id": "u_fake_81ae764aa385",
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


def test_past_participant_list_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "past_participant_list", config))

    faked = respond("past_participant_list", {"config": config, "fake": fake})

    assert faked == {
        "next_page_token": "",
        "page_count": 1,
        "page_size": 30,
        "total_records": 2,
        "participants": [
            {
                "id": "p_fake_64edc5dd5697",
                "user_id": "42758389",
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
                "id": "p_fake_88089ed9e1ad",
                "user_id": "74077441",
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


def test_recording_list_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "recording_list", config))

    faked = respond("recording_list", {"config": config, "fake": fake})

    assert faked == {
        "from": "2026-09-01",
        "to": "2026-09-30",
        "page_count": 1,
        "page_size": 30,
        "total_records": 1,
        "next_page_token": "",
        "meetings": [
            {
                "uuid": "7a526b8d-d359-cc6e-81d6-f89160284615",
                "id": "0761938497",
                "account_id": "acct_fake_adf3094057b6",
                "host_id": "u_fake_5a0a563e097e",
                "topic": "Weekly sync",
                "type": 2,
                "start_time": "2026-09-22T14:00:51Z",
                "duration": 29,
                "total_size": 3145728,
                "recording_count": 3,
                "share_url": "https://zoom.us/rec/share/fake",
                "recording_files": [
                    {
                        "id": "b973a2f2-689d-f9bc-e1b2-b5b64826eae4",
                        "meeting_id": "df22c5f4-741c-6a4d-ec8e-1422e1814a4e",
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
                        "id": "9b3d8807-6d92-fce9-54ee-9894413006fb",
                        "meeting_id": "243c5f70-5593-ea60-47f0-9c8cc54b8091",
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
                        "id": "8ad92636-6de9-ba79-6075-bb3df231aa01",
                        "meeting_id": "d6210b9c-1d0c-f81c-846a-a3ce66578f92",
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


def test_transcript_get_fakes_the_published_shape() -> None:
    config = {}
    fake = FakeValues(seed_for_call("zoom", "transcript_get", config))

    faked = respond("transcript_get", {"config": config, "fake": fake})

    assert faked == {
        "meeting_id": "3051272982",
        "account_id": "acct_fake_cae2613e5e79",
        "host_id": "u_fake_030193dd1e3f",
        "meeting_topic": "Weekly sync",
        "transcript_created_time": "2026-09-22T14:35:02Z",
        "can_download": True,
        "download_restriction_reason": "",
        "download_url": "https://zoom.us/rec/download/fake-transcript",
        "auto_delete": False,
        "auto_delete_date": "",
    }


def test_an_operation_with_no_fixture_raises_rather_than_inventing_a_shape() -> None:
    fake = FakeValues(seed_for_call("zoom", "no_such_operation", {}))

    with pytest.raises(ValueError, match="no fake response"):
        respond("no_such_operation", {"config": {}, "fake": fake})

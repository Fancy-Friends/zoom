# GENERATED FILE — do not edit.
#
# Emitted from provider/manifest.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/manifest.json (or weaver's template/) and regenerate:
#
# npm run provider -- zoom

"""Zoom for Python.

The service descriptor, its faker, its delivery contract, and one function
per operation — plain HTTP on the stdlib, no vendor SDK and no runtime
dependency.
"""

from __future__ import annotations

from ._fake import FakeValues
from .actions.meeting_create import meeting_create
from .actions.meeting_delete import meeting_delete
from .actions.meeting_end import meeting_end
from .actions.meeting_get import meeting_get
from .actions.meeting_list import meeting_list
from .actions.meeting_recording_delete import meeting_recording_delete
from .actions.meeting_recording_get import meeting_recording_get
from .actions.meeting_update import meeting_update
from .actions.obf_token_create import obf_token_create
from .actions.past_instance_list import past_instance_list
from .actions.past_meeting_get import past_meeting_get
from .actions.past_participant_list import past_participant_list
from .actions.recording_list import recording_list
from .actions.transcript_get import transcript_get
from .faker import respond
from .service import BASE_URLS, CONNECTOR_API_VERSION, REQUIRES, SANDBOX, SERVICE, TITLE, descriptor

__version__ = "0.3.1"

__all__ = [
    "BASE_URLS",
    "CONNECTOR_API_VERSION",
    "REQUIRES",
    "SANDBOX",
    "SERVICE",
    "TITLE",
    "FakeValues",
    "descriptor",
    "meeting_create",
    "meeting_delete",
    "meeting_end",
    "meeting_get",
    "meeting_list",
    "meeting_recording_delete",
    "meeting_recording_get",
    "meeting_update",
    "obf_token_create",
    "past_instance_list",
    "past_meeting_get",
    "past_participant_list",
    "recording_list",
    "respond",
    "transcript_get",
]

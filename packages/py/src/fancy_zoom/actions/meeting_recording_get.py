# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/meeting-recording-get.json by weaver's
# generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/meeting-recording-get.json (or weaver's template/) and
# regenerate:
#
# npm run provider -- zoom

"""List the recording files of one Zoom meeting -- video, audio, transcript and
chat.

GET /meetings/{meetingId}/recordings —
https://developers.zoom.us/docs/api/meetings/

This describes the request. `call` resolves the connection, picks the
estate, and either calls Zoom or calls the faker.
"""

from __future__ import annotations

from typing import Any
from urllib.parse import quote

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "meeting_recording_get"
METHOD = "GET"
PATH = "/meetings/{meetingId}/recordings"
SIDE_EFFECTS = "none"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the JSON body for one call, failing loudly and specifically."""
    if config.get("meetingId") is None or config.get("meetingId") == "":
        raise ConnectorConfigError(
            "meeting_recording_get: \"meetingId\" is required (Meeting ID or UUID)."
        )

    out: dict[str, Any] = {}
    _value = config.get("includeFields")
    if _value is not None and _value != "":
        out["include_fields"] = str(_value)

    return out



def path(config: dict[str, Any]) -> str:
    """The request path, with each config value URL-ENCODED into it.

    `PATH` above is the TEMPLATE, which is what the descriptor advertises;
    this is what a caller sends. A value interpolated raw changes WHICH URL is
    called — a range like `Sheet1!A:B`, or a sheet named `Q1/Q2` — and the
    provider answers 404 about the document rather than about the encoding.
    """
    return (
        "/meetings/"
        + quote(str(config.get("meetingId") or ""), safe="")
        + "/recordings"
    )

def meeting_recording_get(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """List the recording files of one Zoom meeting -- video, audio, transcript and chat."""
    return call(
        descriptor(),
        operation=OPERATION,
        method=METHOD,
        path=PATH,
        json_body=body(config),
        config=config,
        credentials=credentials,
        mode=mode,
        connection_id=connection_id,
        attempts=attempts,
    )

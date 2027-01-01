# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/meeting-create.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/meeting-create.json (or weaver's template/) and regenerate:
#
# npm run provider -- zoom

"""Schedule a Zoom meeting and get its join link.

POST /users/{userId}/meetings —
https://developers.zoom.us/docs/api/meetings/

This describes the request. `call` resolves the connection, picks the
estate, and either calls Zoom or calls the faker.
"""

from __future__ import annotations

import json
from typing import Any
from urllib.parse import quote

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "meeting_create"
METHOD = "POST"
PATH = "/users/{userId}/meetings"
SIDE_EFFECTS = "unsafe-to-replay"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the JSON body for one call, failing loudly and specifically."""
    if config.get("userId") is None or config.get("userId") == "":
        raise ConnectorConfigError(
            "meeting_create: \"userId\" is required (User)."
        )

    _meeting = config.get("meeting")
    if _meeting is None or _meeting == "":
        raise ConnectorConfigError(
            "meeting_create: \"meeting\" is required (Meeting)."
        )
    if isinstance(_meeting, str) and _meeting != "":
        try:
            json.loads(_meeting)
        except ValueError as _error:
            raise ConnectorConfigError(
                "meeting_create: \"meeting\" must be JSON: "
                f"{_error}"
            ) from _error
    if _meeting is not None and _meeting != "":
        _parsed = json.loads(_meeting) if isinstance(_meeting, str) else _meeting
        if not isinstance(_parsed, dict):
            raise ConnectorConfigError(
                "meeting_create: \"meeting\" must be a JSON object — its keys become the request "
                "body."
            )

    out: dict[str, Any] = {}
    _value = config.get("meeting")
    if _value is not None and _value != "":
        out.update(json.loads(_value) if isinstance(_value, str) else _value)

    return out



def path(config: dict[str, Any]) -> str:
    """The request path, with each config value URL-ENCODED into it.

    `PATH` above is the TEMPLATE, which is what the descriptor advertises;
    this is what a caller sends. A value interpolated raw changes WHICH URL is
    called — a range like `Sheet1!A:B`, or a sheet named `Q1/Q2` — and the
    provider answers 404 about the document rather than about the encoding.
    """
    return (
        "/users/"
        + quote(str(config.get("userId") or ""), safe="")
        + "/meetings"
    )

def meeting_create(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """Schedule a Zoom meeting and get its join link."""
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

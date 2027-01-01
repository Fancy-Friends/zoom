# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/meeting-update.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/meeting-update.json (or weaver's template/) and regenerate:
#
# npm run provider -- zoom

"""Change a Zoom meeting's topic, time or settings.

PATCH /meetings/{meetingId} — https://developers.zoom.us/docs/api/meetings/

This describes the request. `call` resolves the connection, picks the
estate, and either calls Zoom or calls the faker.
"""

from __future__ import annotations

import json
from typing import Any
from urllib.parse import quote

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "meeting_update"
METHOD = "PATCH"
PATH = "/meetings/{meetingId}"
SIDE_EFFECTS = "idempotent"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the JSON body for one call, failing loudly and specifically."""
    if config.get("meetingId") is None or config.get("meetingId") == "":
        raise ConnectorConfigError(
            "meeting_update: \"meetingId\" is required (Meeting ID)."
        )

    _changes = config.get("changes")
    if _changes is None or _changes == "":
        raise ConnectorConfigError(
            "meeting_update: \"changes\" is required (Changes)."
        )
    if isinstance(_changes, str) and _changes != "":
        try:
            json.loads(_changes)
        except ValueError as _error:
            raise ConnectorConfigError(
                "meeting_update: \"changes\" must be JSON: "
                f"{_error}"
            ) from _error
    if _changes is not None and _changes != "":
        _parsed = json.loads(_changes) if isinstance(_changes, str) else _changes
        if not isinstance(_parsed, dict):
            raise ConnectorConfigError(
                "meeting_update: \"changes\" must be a JSON object — its keys become the request "
                "body."
            )

    out: dict[str, Any] = {}
    _value = config.get("changes")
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
        "/meetings/"
        + quote(str(config.get("meetingId") or ""), safe="")
    )


def query(config: dict[str, Any]) -> dict[str, Any]:
    """The QUERY parameters, which are not the same as the body.

    A POST can carry both. Sent in the body instead, a parameter like Sheets'
    `valueInputOption` is IGNORED and the provider falls back to its own
    default — so the request succeeds and quietly does the wrong thing.
    """
    out: dict[str, Any] = {}
    _value = config.get("occurrenceId")
    if _value is not None and _value != "":
        out["occurrence_id"] = str(_value)
    return out

def meeting_update(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """Change a Zoom meeting's topic, time or settings."""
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

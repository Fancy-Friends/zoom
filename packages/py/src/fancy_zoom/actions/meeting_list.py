# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/meeting-list.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/meeting-list.json (or weaver's template/) and regenerate:
#
# npm run provider -- zoom

"""List a Zoom user's scheduled, live, upcoming or previous meetings.

GET /users/{userId}/meetings — https://developers.zoom.us/docs/api/meetings/

This describes the request. `call` resolves the connection, picks the
estate, and either calls Zoom or calls the faker.
"""

from __future__ import annotations

from typing import Any
from urllib.parse import quote

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "meeting_list"
METHOD = "GET"
PATH = "/users/{userId}/meetings"
SIDE_EFFECTS = "none"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the JSON body for one call, failing loudly and specifically."""
    if config.get("userId") is None or config.get("userId") == "":
        raise ConnectorConfigError(
            "meeting_list: \"userId\" is required (User)."
        )

    pagesize = config.get("pageSize")
    if pagesize is not None and pagesize != "":
        try:
            _n = float(pagesize)
        except (TypeError, ValueError):
            _n = None
        if _n is None or _n != int(_n):
            raise ConnectorConfigError(
                "meeting_list: \"pageSize\" must be a integer, got "
                f"{pagesize!r}."
            )

    out: dict[str, Any] = {}
    _value = config.get("type")
    if _value is not None and _value != "":
        out["type"] = str(_value)
    _value = config.get("pageSize")
    if _value is not None and _value != "":
        out["page_size"] = int(float(_value))
    _value = config.get("nextPageToken")
    if _value is not None and _value != "":
        out["next_page_token"] = str(_value)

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

def meeting_list(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """List a Zoom user's scheduled, live, upcoming or previous meetings."""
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

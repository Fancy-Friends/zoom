# Zoom

[![Fancified](art/fancified.svg)](https://particle.academy)

Zoom as **four imported, versioned packages**, one per runtime: PHP (plain,
with a Laravel facade when Laravel is there), Node, Python, and a `ui` package for
[fancy-flow][flow]. Each works standalone, in any project; fancy-flow is optional.
Not vendored source: a copy cannot be upgraded, and third-party APIs change.

[flow]: https://github.com/Particle-Academy/fancy-flow

| Runtime | Package | Install |
|---|---|---|
| PHP 8.4+, any project (Laravel facade included) | `particle-academy/zoom-php` | `composer require particle-academy/zoom-php` |
| Node | `@particle-academy/zoom-js` | `npm install @particle-academy/zoom-js` |
| Python 3.11+ | `fancy-zoom` | `pip install fancy-zoom` |
| fancy-flow authoring surface | `@particle-academy/zoom-ui` | `npm install @particle-academy/zoom-ui` |

The `ui` package is the fancy-flow editor surface and is React on every host — a
PHP or Python project using fancy-flow installs it *and* its own runtime package,
and never the `js` one. Without fancy-flow you do not need it.

## Use it

Each package stands on its own. None of them needs a framework, and [fancy-flow][flow]
is optional: it is what the `ui` package plugs into, not something the runtime
packages depend on. Every example below runs in `fake` mode, so it works on a fresh
install before you have an account; drop the mode (or set it to `live`) and pass
credentials to reach Zoom.

### PHP — any project

```php
use ParticleAcademy\Zoom\ZoomClient;

$client = new ZoomClient(mode: 'fake');

$result = $client->meetingGet([
    'meetingId' => 'your-meeting-id',
]);

$result->data; // the payload
```

One method per operation, or `$client->call('meeting_get', [...])` by name. A real
call takes `new ZoomClient(mode: 'live', credentials: [...])`. Composer installs no
Laravel package for this.

### PHP — with Laravel

The service provider and the facade are discovered automatically; nothing else changes.

```php
use ParticleAcademy\Zoom\Laravel\Zoom;

$result = Zoom::meetingGet([
    'meetingId' => 'your-meeting-id',
]);
```

Credentials and the mode are read from `config('connectors.zoom')`, filled from the
environment (`ZOOM_MODE` and the credential variables);
`php artisan vendor:publish --tag=zoom-config` copies the file to
`config/connectors/zoom.php`. In a test, `Zoom::fake()`
answers every call from the faker and records it for `assertSent`.

### Node

```ts
import { zoomMeetingGet } from "@particle-academy/zoom-js";

const result = await zoomMeetingGet({ config: {
  "meetingId": "your-meeting-id"
}, mode: "fake" });
```

### Python

```python
from fancy_zoom import meeting_get

result = meeting_get({
    "meetingId": "your-meeting-id",
}, mode="fake")
```

## What it costs you

One dependency: `@particle-academy/fancy-connector-core` (or
`particle-academy/fancy-connector-core` on Composer), which the `js` and `php`
packages pull in themselves. The Python package has **zero** runtime
dependencies.

**No Zoom SDK.** Plain HTTP, deliberately: a vendor SDK is third-party code
subject to the kit's full approval bar, and one per provider is hundreds of
dependencies nobody is tracking.

## Setting it up

Everything below is generated from `provider/manifest.json`, so it cannot disagree with what the packages do.

### Credentials

A Zoom connection holds 4 values.

**Two kinds of value, and mixing them up matters.** A `provider` credential is ONE value for the whole installation — an OAuth app's client secret serves every connected account. An `account` credential is one per connected account. A host that stores the second where it stores the first lets one account's credentials reach another's.

| Field | Scope | Secret | Where it comes from |
|---|---|---|---|
| **OAuth client ID** | per installation | not secret | From the Zoom app you registered at marketplace.zoom.us. One value for the whole installation -- the same app serves every connected Zoom account. |
| **OAuth client secret** | per installation | **secret** | From the same app. Used to exchange the code and to refresh; never sent with an API request. |
| **Access token** | per connected account | **secret** | Obtained by the host's OAuth exchange, PER CONNECTED ZOOM ACCOUNT. Expires after one hour -- a host that does not refresh will work for a while and then fail with no warning. |
| **Refresh token** | per connected account | **secret** | Also per account. A NEW one is issued on every refresh -- persist the replacement atomically, and never retry a refresh that may have already succeeded: replaying an old refresh token is Zoom's own reported failure mode for a rotating grant. |

### Authorising

Zoom uses OAuth2 (authorization_code). The package DECLARES the exchange; the HOST performs it — a consent screen needs a browser, a redirect URI and somewhere to persist the result, and all three belong to the host.

- **Authorize URL** — https://zoom.us/oauth/authorize
- **Token URL** — https://zoom.us/oauth/token
- **Scopes** — `meeting:read:meeting`, `user:read:token`, `meeting:read:list_meetings`, `meeting:write:meeting`, `meeting:update:meeting`, `meeting:delete:meeting`, `meeting:update:status`, `meeting:read:past_meeting`, `meeting:read:list_past_participants`, `meeting:read:list_past_instances`, `cloud_recording:read:list_user_recordings`, `cloud_recording:read:list_recording_files`, `cloud_recording:delete:meeting_recording`, `cloud_recording:read:meeting_transcript`
- **Access token lifetime** — 3600 seconds (1 hours). A host that never refreshes works all afternoon and is broken by morning.

**The refresh tokens ROTATE, and they are single use.** Every refresh returns a new one and spends the one submitted, so replaying a spent token revokes the ENTIRE grant — the user is signed out, with nothing in the failure that says why.

Two consequences, both of which a host gets wrong by default:

1. **Do not RETRY a failed refresh with the same token.** A response that arrived but was not persisted — a crash between the reply and the write — turns the reflexive retry into a replay.
2. **Do not refresh CONCURRENTLY.** Two workers refreshing at once means one of them replays.

Persist the returned token before using the access token it came with.

### The estate

**Nobody has checked whether Zoom has a test estate.** Treat every call as real.

> Zoom has no test estate distinct from a real account, as far as this review found (2026-09-15) -- but it is UNVERIFIED, not confirmed. Every call authorizes against the caller's own Zoom account and can read real meeting data. Use fake mode while building.

## What it can do

### Actions

#### `meeting_create` — Create meeting

Schedule a Zoom meeting and get its join link.

`POST /users/{userId}/meetings` · **unsafe to replay** — a retried durable run does it TWICE

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | A Zoom user id or email. `me` is the user whose token is on the connection. |
| `meeting` | yes | Zoom's meeting object -- e.g. {"topic": "Weekly sync", "type": 2, "start_time": "2026-09-22T14:00:00Z", "duration": 30, "settings": {"auto_recording": "cloud"}}. type 1 is instant, 2 scheduled, 3 recurring with no fixed time, 8 recurring with a fixed time. |

#### `meeting_delete` — Delete meeting

Delete a Zoom meeting, or one occurrence of a recurring one.

`DELETE /meetings/{meetingId}` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `meetingId` | yes | The meeting's numeric id, from its join URL or meeting_list. |
| `occurrenceId` | no | Delete only this occurrence. Empty deletes the whole series. |
| `cancelMeetingReminder` | no | Tell the host and alternative hosts by email. |

#### `meeting_end` — End meeting

End a Zoom meeting that is in progress, for everyone.

`PUT /meetings/{meetingId}/status` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `meetingId` | yes | The meeting's numeric id, from its join URL or meeting_list. |

#### `meeting_get` — Get meeting

Read a Zoom meeting's join details and settings.

`GET /meetings/{meetingId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `meetingId` | yes | The meeting's numeric id, from its join URL or from Zoom's own meeting list. |

#### `meeting_list` — List meetings

List a Zoom user's scheduled, live, upcoming or previous meetings.

`GET /users/{userId}/meetings` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | A Zoom user id or email. `me` is the user whose token is on the connection. |
| `type` | no | scheduled is Zoom's default. upcoming, upcoming_meetings and previous_meetings reach back at most six months. |
| `pageSize` | no | How many meetings per page (Zoom's default is 30). |
| `nextPageToken` | no | next_page_token from the previous page. Empty for the first. Zoom expires it after 15 minutes. |

#### `meeting_recording_delete` — Delete meeting recordings

Move a Zoom meeting's cloud recordings to the trash, or delete them permanently.

`DELETE /meetings/{meetingId}/recordings` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `meetingId` | yes | The meeting's numeric id (recordings of its LATEST instance) or one instance's UUID, from past_instance_list or a webhook. |
| `action` | no | trash keeps them recoverable for 30 days; delete is permanent. |

#### `meeting_recording_get` — Get meeting recordings

List the recording files of one Zoom meeting -- video, audio, transcript and chat.

`GET /meetings/{meetingId}/recordings` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `meetingId` | yes | The meeting's numeric id (recordings of its LATEST instance) or one instance's UUID, from past_instance_list or a webhook. |
| `includeFields` | no | download_access_token asks for a token that downloads the files without the user's OAuth token. Zoom accepts no other value. |

#### `meeting_update` — Update meeting

Change a Zoom meeting's topic, time or settings.

`PATCH /meetings/{meetingId}` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `meetingId` | yes | The meeting's numeric id, from its join URL or meeting_list. |
| `occurrenceId` | no | Change only this occurrence of a recurring meeting. Empty changes the whole series. |
| `changes` | yes | The fields to change, as one JSON object -- e.g. {"topic": "Q1 review", "settings": {"auto_recording": "cloud"}}. A start_time in the past is ignored. |

#### `obf_token_create` — Mint on-behalf-of token

Mint a short-lived token so a bot can join a Zoom meeting on the authorising user's behalf.

`GET /users/me/token` · **unsafe to replay** — a retried durable run does it TWICE

| Input | Required | What it is |
|---|---|---|
| `meetingId` | yes | The meeting the bot is about to join. The minted token works for this meeting only. |

#### `past_instance_list` — List past instances

List each time a Zoom meeting has run, with each run's UUID.

`GET /past_meetings/{meetingId}/instances` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `meetingId` | yes | The meeting's numeric id, from its join URL or meeting_list. |

#### `past_meeting_get` — Get past meeting

Read how a finished Zoom meeting went: when it ran, for how long, and how many joined.

`GET /past_meetings/{meetingId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `meetingId` | yes | The meeting's numeric id (details of its LATEST instance) or one instance's UUID, from past_instance_list or a webhook. |

#### `past_participant_list` — List past participants

List who joined a finished Zoom meeting, when, and for how long.

`GET /past_meetings/{meetingId}/participants` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `meetingId` | yes | The meeting's numeric id (participants of its LATEST instance) or one instance's UUID, from past_instance_list or a webhook. |
| `pageSize` | no | How many participants per page (Zoom's default is 30). |
| `nextPageToken` | no | next_page_token from the previous page. Empty for the first. Zoom expires it after 15 minutes. |

#### `recording_list` — List recordings

List a Zoom user's cloud recordings, transcripts included, in a date window.

`GET /users/{userId}/recordings` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | A Zoom user id or email. `me` is the user whose token is on the connection. |
| `from` | yes | The first day, yyyy-mm-dd UTC. The window is at most one month. |
| `to` | no | The last day, yyyy-mm-dd UTC. Empty is Zoom's default. |
| `pageSize` | no | How many meetings per page (Zoom's default is 30). |
| `nextPageToken` | no | next_page_token from the previous page. Empty for the first. Zoom expires it after 15 minutes. |

#### `transcript_get` — Get transcript

Find a Zoom meeting's transcript and whether it can be downloaded.

`GET /meetings/{meetingId}/transcript` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `meetingId` | yes | The meeting's numeric id (the transcript of its LATEST instance) or one instance's UUID, from past_instance_list or a webhook. |

## Run it before you have credentials

Every operation ships a **faker**, whether or not Zoom has a sandbox. Set a
node's mode to `fake` and it returns the shape Zoom actually publishes — the
same field names, deterministically — so you can wire the downstream nodes before
touching an account, a key, or a network.

## This repository is generated

`provider/` is the source. Everything under `packages/` is emitted from it and
**must not be hand-edited** — CI regenerates and diffs on every push, and the
next protocol sync destroys anything it finds. See [`AGENTS.md`](AGENTS.md).

## Two namespaces, which do not match on purpose

The repo is `github.com/Fancy-Friends/zoom`; the packages publish under
`particle-academy`. Nothing derives one from the other — the names come from
weaver's `friends.json` and nowhere else.

## Licence

MIT.

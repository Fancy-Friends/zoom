# Changelog — Zoom

All four packages — `@particle-academy/zoom-ui`, `@particle-academy/zoom-js`,
`particle-academy/zoom-php` and `fancy-zoom` — are released together under one
version. They are generated from one `provider/` definition, so a change to it
changes all four, and separate version lines would only record which of the
four somebody remembered to bump.

**Write entries HERE**, in the weaver envelope at `providers/zoom/CHANGELOG.md`,
then regenerate. This file is the one thing in a release that cannot be derived
— somebody has to write what changed — but writing it in the provider repo
would be a hand-edit that `.weaver.json` flags and the next sync destroys.

## [0.3.1] — 2027-01-01

### Fixed

- **A mistyped mode no longer calls the live account.** The PHP and Node
  packages now require fancy-connector-core **0.18.1** or newer. Before it,
  PHP read a mode it did not recognise — `Fake`, `LIVE`, a typo for
  `sandbox` — as auto, which is LIVE once credentials are passed: `ZOOM_MODE=Fake`
  wrote to the real account. An unknown mode is now refused with
  `ConnectorModeException`, naming the value, before any request. An empty
  value still means auto, in all three runtimes (Node and Python used to
  refuse it). **If your app starts to refuse after upgrading, correct the
  mode setting: until now it was calling the live account.**

### Added

- **A plain PHP client for any PHP project:** `ParticleAcademy\Zoom\ZoomClient` takes
  its mode and credentials as plain constructor values and has one method
  per operation — `(new ZoomClient(mode: 'fake'))->meetingCreate([...])` — or `call('meeting_create', [...])` by name. It needs no framework; Laravel is suggested,
  never required.
- **A CI job that keeps it true:** the package is installed into an empty
  project with no dev dependencies, and fails if a `laravel/*` or
  `illuminate/*` package came along, if Illuminate is used outside
  `src/Laravel/`, or if a fake call through the plain client does not answer.
- **The README shows one call four ways** — plain PHP, the Laravel facade,
  Node, Python — and says what is true: each package stands alone, and
  fancy-flow is optional.

### Changed

- **The Laravel facade, `Zoom::fake()` and the service provider now resolve
  `ParticleAcademy\Zoom\ZoomClient`.** `ParticleAcademy\Zoom\Laravel\ZoomClient` still works, as a
  deprecated subclass that takes the old settings array. **Consumer action:**
  an app that binds, replaces or mocks `Laravel\ZoomClient` in the container
  must switch to `ParticleAcademy\Zoom\ZoomClient`, because the facade no longer resolves
  the old name.

## [0.3.0] — 2027-01-01

### Added

- **Meetings, past meetings, cloud recordings and transcripts.** This fills
  the Zoom gaps in the owner's 2027-01-01 order. Twelve operations:
  - Meetings:
    - `meeting_list`.
    - `meeting_create` and `meeting_update`: Zoom's meeting object goes
      straight into the body as JSON, so settings and recurrence are not
      re-spelled here.
    - `meeting_delete` and `meeting_end`.
  - Past meetings: `past_meeting_get`, `past_participant_list` and
    `past_instance_list`.
  - Recordings: `recording_list` (a user's recordings, one month at a time),
    `meeting_recording_get` and `meeting_recording_delete`.
  - Transcripts: `transcript_get`, which returns a link to the file, not its
    text.
- **Scopes**: one granular scope per operation. The full list is in the
  manifest.

**Consumer action:** none for the two existing operations. To use the new
ones, add their scopes to your Zoom app and re-consent.

**Not yet:**
- **Webhooks** (meeting started or ended, recording and transcript
  completed). They need a new challenge handshake in fancy-connector-core,
  because Zoom validates an endpoint by HMAC, not by echo.
- **A UUID that begins with `/` or contains `//`**, which Zoom requires to
  be encoded twice.

## [0.2.1] — 2026-11-08

### Fixed

- **The Laravel config's environment variable names now split camelCase**,
  as documented. **Consumer action: none.** The old unsplit names are still
  read as a fallback, so an app that set them keeps working; the new names
  are preferred.

  | Preferred | Still read |
  |---|---|
  | `ZOOM_CLIENT_ID` | `ZOOM_CLIENTID` |
  | `ZOOM_CLIENT_SECRET` | `ZOOM_CLIENTSECRET` |
  | `ZOOM_ACCESS_TOKEN` | `ZOOM_ACCESSTOKEN` |
  | `ZOOM_REFRESH_TOKEN` | `ZOOM_REFRESHTOKEN` |

## [0.2.0] — 2026-11-08

### Added

- **Laravel integration, in this package** (`src/Laravel/`), auto-discovered
  through composer's `extra.laravel`. Laravel is SUGGESTED, never required:
  outside a Laravel app none of it loads.
  - a service provider that merges `config/zoom.php` under
    `connectors.zoom` (credentials from the environment, or per call for a
    multi-account app);
  - the `Zoom` facade: `Zoom::call('<operation>', [...])` runs any action;
  - `Zoom::fake()`, answered from the connector's faker, with
    `assertSent` / `assertNotSent` / `assertNothingSent` / `assertSentCount`;
  - its own Pest test of all of it against a booted Laravel app.

### Changed

- **Tests: Pest `^5`**, and `laravel/framework` `^13` as a DEV-ONLY test
  dependency (the framework this package integrates with; nothing ships in
  `require`).

## [0.1.0] — 2026-09-16

### Added

- **`meeting_get`** — read a meeting's join link and settings (`GET /meetings/{meetingId}`, scope `meeting:read:meeting`).
- **`obf_token_create`** — mint the on-behalf-of token a Meeting SDK bot needs to join a meeting it did not create (`GET /users/me/token?type=onbehalf`, scope `user:read:token`), required since Zoom's own 2026-02-23 enforcement date. Meeting-scoped and single-use, so it is minted fresh before every join rather than cached.
- OAuth2 authorization-code, with `refreshTokenRotates: true` — Zoom issues a new refresh token on every refresh and treats reuse of an old one as an error, the same shape this vocabulary already refuses to retry or run concurrently.
- Sandbox is `unverified`: Zoom documents no test estate distinct from a real account, but nobody has confirmed there is truly nothing rather than simply not having found it.

Tynn #10 (MOIC U15) — the OAuth flow, both endpoints and the sandbox note were checked against Zoom's own docs, its developer forum and its migration blog on 2026-09-15; `meeting_get`'s field list is the long-stable v2 shape rather than a page transcription (Zoom's detail page did not render for review) and is flagged for a live spot-check before an account depends on it.

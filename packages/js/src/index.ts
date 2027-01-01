/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/manifest.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/manifest.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- zoom
 */

/**
 * Zoom for Node.
 *
 * The service descriptor, its faker, its delivery contract, and one function
 * per operation — plain HTTP, no vendor SDK.
 *
 * The fancy-flow executors and runnable node kinds live behind the `./flow`
 * subpath, so a host with no workflow engine pays nothing for them.
 */

export * from "./service.js";
export * from "./faker.js";
export * from "./actions/meeting-create.js";
export * from "./actions/meeting-delete.js";
export * from "./actions/meeting-end.js";
export * from "./actions/meeting-get.js";
export * from "./actions/meeting-list.js";
export * from "./actions/meeting-recording-delete.js";
export * from "./actions/meeting-recording-get.js";
export * from "./actions/meeting-update.js";
export * from "./actions/obf-token-create.js";
export * from "./actions/past-instance-list.js";
export * from "./actions/past-meeting-get.js";
export * from "./actions/past-participant-list.js";
export * from "./actions/recording-list.js";
export * from "./actions/transcript-get.js";

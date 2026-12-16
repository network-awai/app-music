// Every Ongaku action: one accepted case and at least one rejected case. The last check fails when
// an action declared in ontology.json has no accepted case here. Fixtures are synthetic and PII-free.
import assert from "node:assert/strict";
import { after, describe, it } from "node:test";
import type { Params } from "./ontology-runtime.mts";
import { createDomainOsdkRuntime, readIr } from "./runtime.mts";

const NOW = new Date("2026-12-16T09:00:00.000Z");
const T0 = "2026-12-16T08:00:00.000Z";
const T1 = "2026-12-16T08:30:00.000Z";
const OWNER = "listener-a1";
const CONSENT = { consentRecordDigest: "c".repeat(64), consentExpiresAt: "2026-12-17T00:00:00.000Z" };

const covered = new Set<string>();
type Rt = ReturnType<typeof createDomainOsdkRuntime>;
function ok(rt: Rt, action: string, params: Params) {
  const r = rt.execute(action, params, NOW);
  assert.equal(r.ok, true, `${action}: ${r.ok ? "" : r.code}`);
  covered.add(action);
  return r;
}
function rejects(rt: Rt, action: string, params: Params, code: string) {
  assert.deepEqual(rt.execute(action, params, NOW), { ok: false, code }, action);
}

/** Grants, one artist, one album with two tracks, one playlist. */
function world(): Rt {
  const rt = createDomainOsdkRuntime();
  ok(rt, "grant-library-access", { grantId: "g-read", ownerHandle: OWNER, capability: "library-read", state: "active", actorKind: "human", grantedAt: T0 });
  ok(rt, "grant-library-access", { grantId: "g-out", ownerHandle: OWNER, capability: "audio-output", state: "active", actorKind: "human", grantedAt: T0 });
  ok(rt, "register-artist", { artistId: "ar1", name: "The Synthetics", sortName: "Synthetics, The", createdAt: T0 });
  ok(rt, "catalog-album", { albumId: "al1", artistId: "ar1", title: "First Light", kind: "album", releaseYear: 2024, totalDiscs: 2, createdAt: T0 });
  ok(rt, "add-track", { trackId: "t1", albumId: "al1", artistId: "ar1", title: "Dawn", discNumber: 1, trackNumber: 1, durationMs: 200_000, createdAt: T0 });
  ok(rt, "add-track", { trackId: "t2", albumId: "al1", artistId: "ar1", title: "Noon", discNumber: 2, trackNumber: 1, durationMs: 180_000, createdAt: T0 });
  ok(rt, "create-playlist", { playlistId: "pl1", ownerHandle: OWNER, name: "Morning", visibility: "private", createdAt: T0 });
  return rt;
}
const session = (rt: Rt) =>
  ok(rt, "start-playback-session", { sessionId: "s1", ownerHandle: OWNER, deviceHandle: "phone-1", currentTrackId: "t1", state: "playing", startedAt: T0 });

describe("Ongaku actions", () => {
  it("library grants: grant / revoke / delete; capabilities gate the library and playback", () => {
    const rt = createDomainOsdkRuntime();
    rejects(rt, "register-artist", { artistId: "ar1", name: "A", sortName: "A", createdAt: T0 }, "LIBRARY_READ_NOT_GRANTED");
    rejects(rt, "grant-library-access", { grantId: "g1", ownerHandle: OWNER, capability: "library-read", state: "active", actorKind: "agent", grantedAt: T0 }, "PARAM_NOT_ALLOWED:actorKind");
    ok(rt, "grant-library-access", { grantId: "g1", ownerHandle: OWNER, capability: "library-read", state: "active", actorKind: "human", grantedAt: T0 });
    rejects(rt, "grant-library-access", { grantId: "g2", ownerHandle: OWNER, capability: "library-read", state: "active", actorKind: "human", grantedAt: T0 }, "ALREADY_GRANTED");
    rejects(rt, "delete-library-grant", { objectToDeleteParameter: "g1" }, "REVOKE_BEFORE_DELETE");
    ok(rt, "revoke-library-grant", { objectToModifyParameter: "g1", state: "revoked", actorKind: "agent", revokedAt: T1 });
    rejects(rt, "revoke-library-grant", { objectToModifyParameter: "g1", state: "revoked", actorKind: "human", revokedAt: T1 }, "GRANT_NOT_ACTIVE");
    ok(rt, "delete-library-grant", { objectToDeleteParameter: "g1" });
  });
  it("artists: register / update / remove", () => {
    const rt = world();
    ok(rt, "update-artist", { objectToModifyParameter: "ar1", name: "Synthetics", updatedAt: T1 });
    rejects(rt, "update-artist", { objectToModifyParameter: "ar1", updatedAt: T1 }, "NOTHING_TO_UPDATE");
    rejects(rt, "remove-artist", { objectToDeleteParameter: "ar1" }, "ARTIST_HAS_ALBUMS");
    ok(rt, "register-artist", { artistId: "ar2", name: "Solo", sortName: "Solo", createdAt: T0 });
    ok(rt, "remove-artist", { objectToDeleteParameter: "ar2" });
  });
  it("albums: catalog / update / remove", () => {
    const rt = world();
    rejects(rt, "catalog-album", { albumId: "al2", artistId: "arX", title: "X", kind: "single", releaseYear: 2024, totalDiscs: 1, createdAt: T0 }, "ARTIST_NOT_FOUND");
    rejects(rt, "catalog-album", { albumId: "al2", artistId: "ar1", title: "X", kind: "mixtape", releaseYear: 2024, totalDiscs: 1, createdAt: T0 }, "PARAM_NOT_ALLOWED:kind");
    rejects(rt, "update-album", { objectToModifyParameter: "al1", totalDiscs: 1, updatedAt: T1 }, "TRACKS_ON_REMOVED_DISC");
    ok(rt, "update-album", { objectToModifyParameter: "al1", title: "First Light (Deluxe)", updatedAt: T1 });
    rejects(rt, "remove-album", { objectToDeleteParameter: "al1" }, "ALBUM_HAS_TRACKS");
    ok(rt, "catalog-album", { albumId: "al2", artistId: "ar1", title: "Single", kind: "single", releaseYear: 2025, totalDiscs: 1, createdAt: T0 });
    ok(rt, "remove-album", { objectToDeleteParameter: "al2" });
  });
  it("tracks: add / update / deny / restore / remove", () => {
    const rt = world();
    assert.equal(rt.view.get("Track", "t2")?.sequenceKey, 2001);
    rejects(rt, "add-track", { trackId: "t3", albumId: "al1", artistId: "ar1", title: "Dup", discNumber: 1, trackNumber: 1, createdAt: T0 }, "DUPLICATE_DISC_TRACK");
    rejects(rt, "add-track", { trackId: "t3", albumId: "al1", artistId: "ar1", title: "X", discNumber: 3, trackNumber: 1, createdAt: T0 }, "DISC_OUT_OF_RANGE");
    ok(rt, "update-track", { objectToModifyParameter: "t2", trackNumber: 2, updatedAt: T1 });
    assert.equal(rt.view.get("Track", "t2")?.sequenceKey, 2002);
    rejects(rt, "update-track", { objectToModifyParameter: "t2", discNumber: 1, trackNumber: 1, updatedAt: T1 }, "DUPLICATE_DISC_TRACK");
    ok(rt, "mark-playback-denied", { objectToModifyParameter: "t2", playbackState: "playback-denied", updatedAt: T1 });
    rejects(rt, "mark-playback-denied", { objectToModifyParameter: "t2", playbackState: "playback-denied", updatedAt: T1 }, "ALREADY_DENIED");
    ok(rt, "restore-playback", { objectToModifyParameter: "t2", playbackState: "playable", updatedAt: T1 });
    ok(rt, "add-to-playlist", { entryId: "e1", playlistId: "pl1", trackId: "t2", position: 0, addedAt: T1 });
    rejects(rt, "remove-track", { objectToDeleteParameter: "t2" }, "TRACK_IN_PLAYLIST");
    ok(rt, "remove-from-playlist", { objectToDeleteParameter: "e1" });
    ok(rt, "remove-track", { objectToDeleteParameter: "t2" });
  });
  it("playlists: create / edit / visibility (KOTOBA-164) / delete", () => {
    const rt = world();
    rejects(rt, "create-playlist", { playlistId: "pl2", ownerHandle: OWNER, name: "morning", visibility: "private", createdAt: T0 }, "PLAYLIST_NAME_TAKEN");
    rejects(rt, "create-playlist", { playlistId: "pl2", ownerHandle: OWNER, name: "Gym", visibility: "public", createdAt: T0 }, "PARAM_NOT_ALLOWED:visibility");
    ok(rt, "edit-playlist", { objectToModifyParameter: "pl1", description: "Wake-up songs", updatedAt: T1 });
    const vis = { objectToModifyParameter: "pl1", actorKind: "human", ownerConfirmed: false, updatedAt: T1 };
    rejects(rt, "set-playlist-visibility", { ...vis, visibility: "unlisted" }, "CONSENT_RECORD_MISSING");
    rejects(rt, "set-playlist-visibility", { ...vis, visibility: "unlisted", ...CONSENT, actorKind: "agent" }, "CONSENT_HUMAN_ONLY");
    ok(rt, "set-playlist-visibility", { ...vis, visibility: "unlisted", ...CONSENT });
    assert.equal(rt.view.get("Playlist", "pl1")?.consentScope, "explicit-per-operation");
    rejects(rt, "set-playlist-visibility", { ...vis, visibility: "public", ...CONSENT }, "CONSENT_OWNER_CONFIRMATION_REQUIRED");
    ok(rt, "set-playlist-visibility", { ...vis, visibility: "public", ...CONSENT, ownerConfirmed: true });
    assert.equal(rt.view.get("Playlist", "pl1")?.consentScope, "owner-only");
    ok(rt, "set-playlist-visibility", { ...vis, visibility: "private" });
    ok(rt, "add-to-playlist", { entryId: "e1", playlistId: "pl1", trackId: "t1", position: 0, addedAt: T1 });
    rejects(rt, "delete-playlist", { objectToDeleteParameter: "pl1" }, "PLAYLIST_NOT_EMPTY");
    ok(rt, "remove-from-playlist", { objectToDeleteParameter: "e1" });
    ok(rt, "delete-playlist", { objectToDeleteParameter: "pl1" });
  });
  it("playlist entries: add / move / remove", () => {
    const rt = world();
    ok(rt, "add-to-playlist", { entryId: "e1", playlistId: "pl1", trackId: "t1", position: 0, addedAt: T1 });
    ok(rt, "add-to-playlist", { entryId: "e2", playlistId: "pl1", trackId: "t1", position: 1, addedAt: T1 });
    rejects(rt, "add-to-playlist", { entryId: "e3", playlistId: "pl1", trackId: "t2", position: 5, addedAt: T1 }, "POSITION_OUT_OF_RANGE");
    ok(rt, "move-playlist-entry", { objectToModifyParameter: "e2", position: 0 });
    rejects(rt, "move-playlist-entry", { objectToModifyParameter: "e2", position: 2 }, "POSITION_OUT_OF_RANGE");
    ok(rt, "remove-from-playlist", { objectToDeleteParameter: "e2" });
  });
  it("playback sessions: start / update / end / delete", () => {
    const rt = world();
    ok(rt, "mark-playback-denied", { objectToModifyParameter: "t2", playbackState: "playback-denied", updatedAt: T1 });
    rejects(rt, "start-playback-session", { sessionId: "s0", ownerHandle: OWNER, deviceHandle: "phone-1", currentTrackId: "t2", state: "playing", startedAt: T0 }, "TRACK_PLAYBACK_DENIED");
    session(rt);
    rejects(rt, "start-playback-session", { sessionId: "s2", ownerHandle: OWNER, deviceHandle: "phone-1", currentTrackId: "t1", state: "playing", startedAt: T0 }, "DEVICE_BUSY");
    ok(rt, "update-playback", { objectToModifyParameter: "s1", state: "paused", positionMs: 60_000, updatedAt: T1 });
    rejects(rt, "update-playback", { objectToModifyParameter: "s1", state: "playing", positionMs: 999_999, updatedAt: T1 }, "POSITION_PAST_END");
    rejects(rt, "update-playback", { objectToModifyParameter: "s1", state: "playing", currentTrackId: "t2", updatedAt: T1 }, "TRACK_PLAYBACK_DENIED");
    ok(rt, "revoke-library-grant", { objectToModifyParameter: "g-out", state: "revoked", actorKind: "human", revokedAt: T1 });
    rejects(rt, "update-playback", { objectToModifyParameter: "s1", state: "playing", updatedAt: T1 }, "AUDIO_OUTPUT_NOT_GRANTED");
    rejects(rt, "start-playback-session", { sessionId: "s3", ownerHandle: OWNER, deviceHandle: "tv-1", currentTrackId: "t1", state: "playing", startedAt: T0 }, "AUDIO_OUTPUT_NOT_GRANTED");
    rejects(rt, "delete-playback-session", { objectToDeleteParameter: "s1" }, "SESSION_NOT_STOPPED");
    ok(rt, "end-playback-session", { objectToModifyParameter: "s1", state: "stopped", endedAt: T1 });
    rejects(rt, "end-playback-session", { objectToModifyParameter: "s1", state: "stopped", endedAt: T1 }, "SESSION_STOPPED");
    ok(rt, "delete-playback-session", { objectToDeleteParameter: "s1" });
  });
  it("queue: enqueue / move / remove", () => {
    const rt = world();
    session(rt);
    ok(rt, "enqueue-track", { queueItemId: "q1", sessionId: "s1", trackId: "t2", position: 0, source: "manual", addedAt: T1 });
    ok(rt, "enqueue-track", { queueItemId: "q2", sessionId: "s1", trackId: "t1", position: 1, source: "album", addedAt: T1 });
    rejects(rt, "enqueue-track", { queueItemId: "q3", sessionId: "s1", trackId: "t1", position: 0, source: "shuffle", addedAt: T1 }, "PARAM_NOT_ALLOWED:source");
    ok(rt, "move-queue-item", { objectToModifyParameter: "q2", position: 0 });
    rejects(rt, "move-queue-item", { objectToModifyParameter: "q2", position: 7 }, "POSITION_OUT_OF_RANGE");
    ok(rt, "remove-from-queue", { objectToDeleteParameter: "q2" });
    ok(rt, "end-playback-session", { objectToModifyParameter: "s1", state: "stopped", endedAt: T1 });
    rejects(rt, "enqueue-track", { queueItemId: "q4", sessionId: "s1", trackId: "t1", position: 0, source: "manual", addedAt: T1 }, "SESSION_STOPPED");
    rejects(rt, "delete-playback-session", { objectToDeleteParameter: "s1" }, "QUEUE_NOT_EMPTY");
  });
  it("history: record / remove", () => {
    const rt = world();
    session(rt);
    rejects(rt, "record-play", { playId: "h1", ownerHandle: OWNER, sessionId: "s1", trackId: "t1", playedAt: T1, playedMs: 5_000 }, "PLAY_TOO_SHORT");
    rejects(rt, "record-play", { playId: "h1", ownerHandle: "listener-b2", sessionId: "s1", trackId: "t1", playedAt: T1, playedMs: 60_000 }, "OWNER_MISMATCH");
    ok(rt, "record-play", { playId: "h1", ownerHandle: OWNER, sessionId: "s1", trackId: "t1", playedAt: T1, playedMs: 60_000 });
    ok(rt, "remove-from-history", { objectToDeleteParameter: "h1" });
  });
  it("likes: rate / change / remove", () => {
    const rt = world();
    ok(rt, "rate-track", { likeId: "k1", ownerHandle: OWNER, trackId: "t1", rating: "like", createdAt: T1 });
    rejects(rt, "rate-track", { likeId: "k2", ownerHandle: OWNER, trackId: "t1", rating: "dislike", createdAt: T1 }, "ALREADY_RATED");
    rejects(rt, "rate-track", { likeId: "k2", ownerHandle: OWNER, trackId: "t1", rating: "love", createdAt: T1 }, "PARAM_NOT_ALLOWED:rating");
    ok(rt, "change-rating", { objectToModifyParameter: "k1", rating: "dislike", updatedAt: T1 });
    rejects(rt, "change-rating", { objectToModifyParameter: "k1", rating: "dislike", updatedAt: T1 }, "RATING_UNCHANGED");
    ok(rt, "remove-rating", { objectToDeleteParameter: "k1" });
  });
  it("VALIDATE_ONLY writes nothing; Green-Cross and Credential Cards fail closed", () => {
    const rt = world();
    const p = { likeId: "k9", ownerHandle: OWNER, trackId: "t1", rating: "like", createdAt: T1 };
    assert.equal(rt.apply("rate-track", p, { mode: "VALIDATE_ONLY", now: NOW }).ok, true);
    assert.equal(rt.view.list("Like").length, 0);
    assert.equal(rt.execute("rate-track", { ...p, egressPermitted: true }, NOW).ok, false);
    assert.equal(rt.execute("rate-track", { ...p, apiKey: "x" }, NOW).ok, false);
  });
});

after(() => {
  const declared = Object.keys(readIr("ontology.json").ontology.actionTypes).sort();
  assert.deepEqual([...covered].sort(), declared, "every declared action has an accepted case");
});

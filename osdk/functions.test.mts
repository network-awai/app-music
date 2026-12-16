// Every Ongaku Function (query type) has a test; the last check fails when one is missing.
import assert from "node:assert/strict";
import { after, describe, it } from "node:test";
import { QUERY_TYPES } from "./functions.mts";
import type { Params } from "./ontology-runtime.mts";
import { createDomainOsdkRuntime } from "./runtime.mts";

const NOW = new Date("2026-12-16T09:00:00.000Z");
const OWNER = "listener-a1";
const covered = new Set<string>();

function seeded() {
  const rt = createDomainOsdkRuntime();
  const run = (a: string, p: Params) => {
    const r = rt.execute(a, p, NOW);
    assert.equal(r.ok, true, `${a}: ${r.ok ? "" : r.code}`);
  };
  const at = (m: number) => new Date(Date.parse("2026-12-16T00:00:00.000Z") + m * 60_000).toISOString();
  run("grant-library-access", { grantId: "g1", ownerHandle: OWNER, capability: "library-read", state: "active", actorKind: "human", grantedAt: at(0) });
  run("grant-library-access", { grantId: "g2", ownerHandle: OWNER, capability: "audio-output", state: "active", actorKind: "human", grantedAt: at(0) });
  run("register-artist", { artistId: "ar1", name: "The Synthetics", sortName: "Synthetics, The", createdAt: at(0) });
  run("catalog-album", { albumId: "al1", artistId: "ar1", title: "First Light", kind: "album", releaseYear: 2024, totalDiscs: 2, createdAt: at(0) });
  const tracks: Array<[string, number, number]> = [["t3", 2, 1], ["t1", 1, 1], ["t2", 1, 2]];
  for (const [id, d, n] of tracks) run("add-track", { trackId: id, albumId: "al1", artistId: "ar1", title: id, discNumber: d, trackNumber: n, durationMs: 200_000, createdAt: at(0) });
  run("create-playlist", { playlistId: "pl1", ownerHandle: OWNER, name: "Mix", visibility: "private", createdAt: at(1) });
  run("add-to-playlist", { entryId: "e1", playlistId: "pl1", trackId: "t2", position: 0, addedAt: at(2) });
  run("add-to-playlist", { entryId: "e2", playlistId: "pl1", trackId: "t1", position: 1, addedAt: at(3) });
  run("add-to-playlist", { entryId: "e3", playlistId: "pl1", trackId: "t2", position: 2, addedAt: at(4) });
  run("start-playback-session", { sessionId: "s1", ownerHandle: OWNER, deviceHandle: "phone-1", currentTrackId: "t1", state: "playing", startedAt: at(5) });
  run("record-play", { playId: "h1", ownerHandle: OWNER, sessionId: "s1", trackId: "t1", playedAt: at(10), playedMs: 200_000 });
  run("record-play", { playId: "h2", ownerHandle: OWNER, sessionId: "s1", trackId: "t2", playedAt: at(14), playedMs: 60_000 });
  run("record-play", { playId: "h3", ownerHandle: OWNER, sessionId: "s1", trackId: "t1", playedAt: at(18), playedMs: 200_000 });
  run("enqueue-track", { queueItemId: "q1", sessionId: "s1", trackId: "t3", position: 0, source: "manual", addedAt: at(19) });
  run("enqueue-track", { queueItemId: "q2", sessionId: "s1", trackId: "t2", position: 0, source: "manual", addedAt: at(20) });
  run("rate-track", { likeId: "k1", ownerHandle: OWNER, trackId: "t3", rating: "like", createdAt: at(21) });
  run("rate-track", { likeId: "k2", ownerHandle: OWNER, trackId: "t1", rating: "like", createdAt: at(22) });
  run("rate-track", { likeId: "k3", ownerHandle: OWNER, trackId: "t2", rating: "dislike", createdAt: at(23) });
  return { rt, run };
}
const ids = (rows: unknown) => (rows as Array<Record<string, unknown>>).map((r) => r.trackId);
const q = (rt: ReturnType<typeof seeded>["rt"], name: string, p: Params) => {
  covered.add(name);
  return rt.query(name, p);
};

describe("Ongaku Functions", () => {
  it("playlistTracks: playlist order, duplicates kept, playable flag", () => {
    const { rt, run } = seeded();
    run("mark-playback-denied", { objectToModifyParameter: "t1", playbackState: "playback-denied", updatedAt: NOW.toISOString() });
    const rows = q(rt, "playlistTracks", { playlistId: "pl1" }) as Array<{ entryId: string; playable: boolean; track: { trackId: string } }>;
    assert.deepEqual(rows.map((r) => [r.entryId, r.track.trackId, r.playable]), [["e1", "t2", true], ["e2", "t1", false], ["e3", "t2", true]]);
  });
  it("recentlyPlayed: distinct tracks, newest play first, limit", () => {
    const { rt } = seeded();
    assert.deepEqual(ids(q(rt, "recentlyPlayed", { ownerHandle: OWNER })), ["t1", "t2"]);
    assert.deepEqual(ids(q(rt, "recentlyPlayed", { ownerHandle: OWNER, limit: 1 })), ["t1"]);
    assert.deepEqual(ids(q(rt, "recentlyPlayed", { ownerHandle: "listener-b2" })), []);
  });
  it("likedTracks: thumbs up only, most recently liked first", () => {
    const { rt, run } = seeded();
    assert.deepEqual(ids(q(rt, "likedTracks", { ownerHandle: OWNER })), ["t1", "t3"]);
    run("change-rating", { objectToModifyParameter: "k3", rating: "like", updatedAt: "2026-12-16T08:59:00.000Z" });
    assert.deepEqual(ids(q(rt, "likedTracks", { ownerHandle: OWNER })), ["t2", "t1", "t3"]);
  });
  it("upNext: queue in play order", () => {
    const { rt, run } = seeded();
    assert.deepEqual(ids(q(rt, "upNext", { sessionId: "s1" })), ["t2", "t3"]);
    run("move-queue-item", { objectToModifyParameter: "q2", position: 1 });
    assert.deepEqual(ids(q(rt, "upNext", { sessionId: "s1" })), ["t3", "t2"]);
  });
  it("albumTracks: disc / track order, empty without library-read", () => {
    const { rt, run } = seeded();
    assert.deepEqual(ids(q(rt, "albumTracks", { albumId: "al1", ownerHandle: OWNER })), ["t1", "t2", "t3"]);
    run("revoke-library-grant", { objectToModifyParameter: "g1", state: "revoked", actorKind: "human", revokedAt: NOW.toISOString() });
    assert.deepEqual(ids(q(rt, "albumTracks", { albumId: "al1", ownerHandle: OWNER })), []);
  });
});

after(() => {
  assert.deepEqual([...covered].sort(), Object.keys(QUERY_TYPES).sort(), "every Function has a test");
});

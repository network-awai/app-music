// Validation rules for every Ongaku action. Declared parameter types, required flags and allowed
// values are enforced from ontology.json by ontology-runtime.mts; these rules add the checks that
// need the current state (fail-closed, one RuleError code per reason).
import { assertConsent } from "./consent.mts";
import { assertNoContactData, fail, ms, type DomainRule, type Row, type StoreView } from "./ontology-runtime.mts";

export const MAX_DISCS = 99;
export const MAX_TRACKS_PER_DISC = 999;
export const MIN_COUNTED_PLAY_MS = 30_000;
export const MAX_PLAYLIST_LENGTH = 5000;

/** Library order: disc, then track. */
export const sequenceKey = (disc: number, trackNo: number) => 1000 * disc + trackNo;

/** A capability is held while an active grant for it exists (any active grant of the owner). */
export function hasCapability(v: StoreView, owner: unknown, capability: "library-read" | "audio-output"): boolean {
  return v.list("LibraryGrant").some((g) => g.ownerHandle === owner && g.capability === capability && g.state === "active");
}
const anyLibraryRead = (v: StoreView) => v.list("LibraryGrant").some((g) => g.capability === "library-read" && g.state === "active");
const needLibraryRead = (v: StoreView) => {
  if (!anyLibraryRead(v)) fail("LIBRARY_READ_NOT_GRANTED");
};
const get = (v: StoreView, type: string, id: unknown, code: string): Row => v.get(type, String(id)) ?? fail(code);
const playable = (v: StoreView, trackId: unknown) => {
  const t = get(v, "Track", trackId, "TRACK_NOT_FOUND");
  if (t.playbackState !== "playable") fail("TRACK_PLAYBACK_DENIED");
  return t;
};
const discTrack = (disc: number, n: number, totalDiscs: number) => {
  if (disc < 1 || disc > Math.min(MAX_DISCS, totalDiscs)) fail("DISC_OUT_OF_RANGE");
  if (n < 1 || n > MAX_TRACKS_PER_DISC) fail("TRACK_NUMBER_OUT_OF_RANGE");
};
const noDuplicatePosition = (v: StoreView, album: unknown, key: number, self?: unknown) => {
  if (v.list("Track").some((t) => t.albumId === album && t.sequenceKey === key && t.trackId !== self)) fail("DUPLICATE_DISC_TRACK");
};
const runningSession = (v: StoreView, id: unknown) => {
  const s = get(v, "PlaybackSession", id, "SESSION_NOT_FOUND");
  if (s.state === "stopped") fail("SESSION_STOPPED");
  return s;
};
const year = (y: unknown) => {
  if (y !== undefined && ((y as number) < 1800 || (y as number) > 2100)) fail("RELEASE_YEAR_OUT_OF_RANGE");
};

export const RULES: Record<string, DomainRule> = {
  "register-artist": (_p, v) => needLibraryRead(v),
  "update-artist": (p) => {
    if (p.name === undefined && p.sortName === undefined) fail("NOTHING_TO_UPDATE");
  },
  "remove-artist": (_p, v, { target }) => {
    if (v.list("Album").some((a) => a.artistId === target!.artistId)) fail("ARTIST_HAS_ALBUMS");
    if (v.list("Track").some((t) => t.artistId === target!.artistId)) fail("ARTIST_HAS_TRACKS");
  },

  "catalog-album": (p, v) => {
    needLibraryRead(v);
    get(v, "Artist", p.artistId, "ARTIST_NOT_FOUND");
    year(p.releaseYear);
    if ((p.totalDiscs as number) < 1 || (p.totalDiscs as number) > MAX_DISCS) fail("DISC_OUT_OF_RANGE");
  },
  "update-album": (p, v, { target }) => {
    year(p.releaseYear);
    if (p.totalDiscs !== undefined) {
      if ((p.totalDiscs as number) < 1 || (p.totalDiscs as number) > MAX_DISCS) fail("DISC_OUT_OF_RANGE");
      if (v.list("Track").some((t) => t.albumId === target!.albumId && (t.discNumber as number) > (p.totalDiscs as number))) fail("TRACKS_ON_REMOVED_DISC");
    }
  },
  "remove-album": (_p, v, { target }) => {
    if (v.list("Track").some((t) => t.albumId === target!.albumId)) fail("ALBUM_HAS_TRACKS");
  },

  "add-track": (p, v) => {
    needLibraryRead(v);
    const a = get(v, "Album", p.albumId, "ALBUM_NOT_FOUND");
    get(v, "Artist", p.artistId, "ARTIST_NOT_FOUND");
    discTrack(p.discNumber as number, p.trackNumber as number, a.totalDiscs as number);
    if (p.durationMs !== undefined && (p.durationMs as number) <= 0) fail("DURATION_NOT_POSITIVE");
    const key = sequenceKey(p.discNumber as number, p.trackNumber as number);
    noDuplicatePosition(v, p.albumId, key);
    return { sequenceKey: key, playbackState: "playable", updatedAt: p.createdAt };
  },
  "update-track": (p, v, { target }) => {
    if (p.title === undefined && p.discNumber === undefined && p.trackNumber === undefined) fail("NOTHING_TO_UPDATE");
    const a = get(v, "Album", target!.albumId, "ALBUM_NOT_FOUND");
    const disc = (p.discNumber ?? target!.discNumber) as number;
    const n = (p.trackNumber ?? target!.trackNumber) as number;
    discTrack(disc, n, a.totalDiscs as number);
    const key = sequenceKey(disc, n);
    noDuplicatePosition(v, target!.albumId, key, target!.trackId);
    return { sequenceKey: key };
  },
  "mark-playback-denied": (_p, _v, { target }) => {
    if (target!.playbackState === "playback-denied") fail("ALREADY_DENIED");
  },
  "restore-playback": (_p, _v, { target }) => {
    if (target!.playbackState === "playable") fail("ALREADY_PLAYABLE");
  },
  "remove-track": (_p, v, { target }) => {
    if (v.list("PlaylistEntry").some((e) => e.trackId === target!.trackId)) fail("TRACK_IN_PLAYLIST");
    if (v.list("QueueItem").some((e) => e.trackId === target!.trackId)) fail("TRACK_IN_QUEUE");
    if (v.list("PlaybackSession").some((s) => s.currentTrackId === target!.trackId && s.state !== "stopped")) fail("TRACK_PLAYING");
  },

  "create-playlist": (p, v) => {
    assertNoContactData(p.name);
    assertNoContactData(p.description);
    if (v.list("Playlist").some((x) => x.ownerHandle === p.ownerHandle && String(x.name).toLowerCase() === String(p.name).toLowerCase()))
      fail("PLAYLIST_NAME_TAKEN");
    return { updatedAt: p.createdAt };
  },
  "edit-playlist": (p) => {
    if (p.name === undefined && p.description === undefined) fail("NOTHING_TO_UPDATE");
    assertNoContactData(p.name);
    assertNoContactData(p.description);
  },
  "set-playlist-visibility": (p, _v, { target, now }) => {
    if (p.visibility === target!.visibility) fail("VISIBILITY_UNCHANGED");
    const audience = { private: "self", unlisted: "external-link", public: "external-send" }[String(p.visibility)];
    const consentScope = assertConsent(
      { audience, actorKind: p.actorKind, humanConfirmed: p.ownerConfirmed, consentRecordDigest: p.consentRecordDigest, consentExpiresAt: p.consentExpiresAt },
      now,
    );
    return { consentScope };
  },
  "delete-playlist": (_p, v, { target }) => {
    if (v.list("PlaylistEntry").some((e) => e.playlistId === target!.playlistId)) fail("PLAYLIST_NOT_EMPTY");
  },

  "add-to-playlist": (p, v) => {
    get(v, "Playlist", p.playlistId, "PLAYLIST_NOT_FOUND");
    get(v, "Track", p.trackId, "TRACK_NOT_FOUND");
    const n = v.list("PlaylistEntry").filter((e) => e.playlistId === p.playlistId).length;
    if (n >= MAX_PLAYLIST_LENGTH) fail("PLAYLIST_FULL");
    if ((p.position as number) < 0 || (p.position as number) > n) fail("POSITION_OUT_OF_RANGE");
  },
  "move-playlist-entry": (p, v, { target }) => {
    const n = v.list("PlaylistEntry").filter((e) => e.playlistId === target!.playlistId).length;
    if ((p.position as number) < 0 || (p.position as number) >= n) fail("POSITION_OUT_OF_RANGE");
  },
  "remove-from-playlist": () => {},

  "start-playback-session": (p, v) => {
    if (!hasCapability(v, p.ownerHandle, "audio-output")) fail("AUDIO_OUTPUT_NOT_GRANTED");
    playable(v, p.currentTrackId);
    if (v.list("PlaybackSession").some((s) => s.deviceHandle === p.deviceHandle && s.state !== "stopped")) fail("DEVICE_BUSY");
    return { positionMs: 0, updatedAt: p.startedAt };
  },
  "update-playback": (p, v, { target }) => {
    if (target!.state === "stopped") fail("SESSION_STOPPED");
    if (p.state === "playing" && !hasCapability(v, target!.ownerHandle, "audio-output")) fail("AUDIO_OUTPUT_NOT_GRANTED");
    const t = p.currentTrackId !== undefined ? playable(v, p.currentTrackId) : get(v, "Track", target!.currentTrackId, "TRACK_NOT_FOUND");
    if (p.positionMs !== undefined) {
      if ((p.positionMs as number) < 0) fail("POSITION_NEGATIVE");
      if (t.durationMs !== undefined && (p.positionMs as number) > (t.durationMs as number)) fail("POSITION_PAST_END");
    }
    notBefore(p.updatedAt, target!.startedAt);
    return p.currentTrackId !== undefined && p.positionMs === undefined ? { positionMs: 0 } : undefined;
  },
  "end-playback-session": (p, _v, { target }) => {
    if (target!.state === "stopped") fail("SESSION_STOPPED");
    notBefore(p.endedAt, target!.startedAt);
  },
  "delete-playback-session": (_p, v, { target }) => {
    if (target!.state !== "stopped") fail("SESSION_NOT_STOPPED");
    if (v.list("QueueItem").some((q) => q.sessionId === target!.sessionId)) fail("QUEUE_NOT_EMPTY");
  },

  "enqueue-track": (p, v) => {
    runningSession(v, p.sessionId);
    playable(v, p.trackId);
    const n = v.list("QueueItem").filter((q) => q.sessionId === p.sessionId).length;
    if ((p.position as number) < 0 || (p.position as number) > n) fail("POSITION_OUT_OF_RANGE");
  },
  "move-queue-item": (p, v, { target }) => {
    runningSession(v, target!.sessionId);
    const n = v.list("QueueItem").filter((q) => q.sessionId === target!.sessionId).length;
    if ((p.position as number) < 0 || (p.position as number) >= n) fail("POSITION_OUT_OF_RANGE");
  },
  "remove-from-queue": () => {},

  "record-play": (p, v) => {
    const s = get(v, "PlaybackSession", p.sessionId, "SESSION_NOT_FOUND");
    if (s.ownerHandle !== p.ownerHandle) fail("OWNER_MISMATCH");
    const t = get(v, "Track", p.trackId, "TRACK_NOT_FOUND");
    const whole = t.durationMs !== undefined && (p.playedMs as number) >= (t.durationMs as number);
    if ((p.playedMs as number) < MIN_COUNTED_PLAY_MS && !whole) fail("PLAY_TOO_SHORT");
    notBefore(p.playedAt, s.startedAt);
  },
  "remove-from-history": () => {},

  "rate-track": (p, v) => {
    get(v, "Track", p.trackId, "TRACK_NOT_FOUND");
    if (v.list("Like").some((l) => l.ownerHandle === p.ownerHandle && l.trackId === p.trackId)) fail("ALREADY_RATED");
    return { updatedAt: p.createdAt };
  },
  "change-rating": (p, _v, { target }) => {
    if (p.rating === target!.rating) fail("RATING_UNCHANGED");
  },
  "remove-rating": () => {},

  "grant-library-access": (p, v) => {
    if (hasCapability(v, p.ownerHandle, p.capability as "library-read")) fail("ALREADY_GRANTED");
  },
  "revoke-library-grant": (p, _v, { target }) => {
    if (target!.state !== "active") fail("GRANT_NOT_ACTIVE");
    notBefore(p.revokedAt, target!.grantedAt);
  },
  "delete-library-grant": (_p, _v, { target }) => {
    if (target!.state !== "revoked") fail("REVOKE_BEFORE_DELETE");
  },
};

function notBefore(later: unknown, earlier: unknown) {
  if (earlier !== undefined && ms(later) < ms(earlier)) fail("TIME_BEFORE_START");
}

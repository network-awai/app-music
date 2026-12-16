// User ontology for network-awai/app-ongaku (Ongaku, a music app measured against YouTube Music).
// Only user data lives here. The two-capability split stays: a LibraryGrant for `library-read`
// makes the library visible, a separate one for `audio-output` lets it play.
import { bool, createAction, deleteAction, int, link, modifyAction, object, str, ts } from "./maker-kit.mts";

export const CAPABILITIES = ["library-read", "audio-output"] as const;
export const ALBUM_KINDS = ["album", "single", "ep", "compilation"] as const;
export const PLAYLIST_VISIBILITIES = ["private", "unlisted", "public"] as const;
export const SESSION_STATES = ["playing", "paused", "stopped"] as const;
export const RATINGS = ["like", "dislike"] as const;
export const QUEUE_SOURCES = ["manual", "album", "playlist", "radio"] as const;
const ACTORS = ["human", "agent"] as const;
const HANDLE = "^[a-z0-9][a-z0-9-]{2,62}[a-z0-9]$";
const HANDLE_P = { type: "string", regex: HANDLE } as const;

// ---------------------------------------------------------------------------
// Object types
// ---------------------------------------------------------------------------
export const artist = object({
  apiName: "Artist", displayName: "Artist", pluralDisplayName: "Artists",
  description: "A performing or recording artist; compilations file under the album artist.",
  primaryKey: "artistId", title: "name",
  properties: { artistId: str, name: str, sortName: str, createdAt: ts, updatedAt: ts },
});

export const album = object({
  apiName: "Album", displayName: "Album", pluralDisplayName: "Albums",
  description: "A release (album, single, EP or compilation) by its album artist.",
  primaryKey: "albumId", title: "title",
  properties: { albumId: str, artistId: str, title: str, kind: str, releaseYear: int, totalDiscs: int, createdAt: ts, updatedAt: ts },
});

export const track = object({
  apiName: "Track", displayName: "Track", pluralDisplayName: "Tracks",
  description: "A track on an album, ordered by sequenceKey = 1000 * disc + track. A playback-denied track stays visible but cannot play.",
  primaryKey: "trackId", title: "title",
  properties: {
    trackId: str, albumId: str, artistId: str, title: str, discNumber: int, trackNumber: int, sequenceKey: int,
    durationMs: int, playbackState: str, createdAt: ts, updatedAt: ts,
  },
});

export const playlist = object({
  apiName: "Playlist", displayName: "Playlist", pluralDisplayName: "Playlists",
  description: "A user's playlist. Making it unlisted or public is external transmission (KOTOBA-164).",
  primaryKey: "playlistId", title: "name",
  properties: {
    playlistId: str, ownerHandle: str, name: str, description: str, visibility: str, actorKind: str, ownerConfirmed: bool,
    consentScope: str, consentRecordDigest: str, consentExpiresAt: ts, createdAt: ts, updatedAt: ts,
  },
});

export const playlistEntry = object({
  apiName: "PlaylistEntry", displayName: "Playlist Entry", pluralDisplayName: "Playlist Entries",
  description: "One track at one position of a playlist (a track may appear more than once).",
  primaryKey: "entryId", title: "entryId",
  properties: { entryId: str, playlistId: str, trackId: str, position: int, addedAt: ts },
});

export const playbackSession = object({
  apiName: "PlaybackSession", displayName: "Playback Session", pluralDisplayName: "Playback Sessions",
  description: "Audio output on one device: what plays now, where in the track, and whether it plays, pauses or stopped.",
  primaryKey: "sessionId", title: "sessionId",
  properties: {
    sessionId: str, ownerHandle: str, deviceHandle: str, currentTrackId: str, state: str, positionMs: int,
    startedAt: ts, updatedAt: ts, endedAt: ts,
  },
});

export const queueItem = object({
  apiName: "QueueItem", displayName: "Queue Item", pluralDisplayName: "Queue",
  description: "One upcoming track in a session's play queue (Up next), in position order.",
  primaryKey: "queueItemId", title: "queueItemId",
  properties: { queueItemId: str, sessionId: str, trackId: str, position: int, source: str, addedAt: ts },
});

export const playHistoryEntry = object({
  apiName: "PlayHistoryEntry", displayName: "Play", pluralDisplayName: "History",
  description: "One play of a track (listening history). Immutable; the user can remove it from history.",
  primaryKey: "playId", title: "playId",
  properties: { playId: str, ownerHandle: str, sessionId: str, trackId: str, playedAt: ts, playedMs: int },
});

export const like = object({
  apiName: "Like", displayName: "Like", pluralDisplayName: "Likes",
  description: "Thumbs up or down on a track by one user (one rating per user and track).",
  primaryKey: "likeId", title: "likeId",
  properties: { likeId: str, ownerHandle: str, trackId: str, rating: str, createdAt: ts, updatedAt: ts },
});

export const libraryGrant = object({
  apiName: "LibraryGrant", displayName: "Library Grant", pluralDisplayName: "Library Grants",
  description: "Grants one capability: `library-read` (list the library) or `audio-output` (play). Revoked grants stop the capability at once.",
  primaryKey: "grantId", title: "grantId",
  properties: { grantId: str, ownerHandle: str, capability: str, state: str, actorKind: str, grantedAt: ts, revokedAt: ts },
});

// ---------------------------------------------------------------------------
// Link types
// ---------------------------------------------------------------------------
export const artistAlbums = link("ongaku-artist-albums", artist, "artist", album, "albums", "artistId");
export const artistTracks = link("ongaku-artist-tracks", artist, "artist", track, "tracks", "artistId");
export const albumTracks = link("ongaku-album-tracks", album, "album", track, "tracks", "albumId");
export const playlistEntries = link("ongaku-playlist-entries", playlist, "playlist", playlistEntry, "entries", "playlistId");
export const trackPlaylistEntries = link("ongaku-track-playlist-entries", track, "track", playlistEntry, "playlistEntries", "trackId");
export const sessionQueue = link("ongaku-session-queue", playbackSession, "session", queueItem, "queue", "sessionId");
export const trackQueueItems = link("ongaku-track-queue-items", track, "track", queueItem, "queueItems", "trackId");
export const sessionCurrentTrack = link("ongaku-session-current-track", track, "currentTrack", playbackSession, "sessionsPlaying", "currentTrackId");
export const sessionHistory = link("ongaku-session-history", playbackSession, "session", playHistoryEntry, "plays", "sessionId");
export const trackHistory = link("ongaku-track-history", track, "track", playHistoryEntry, "plays", "trackId");
export const trackLikes = link("ongaku-track-likes", track, "track", like, "likes", "trackId");

// ---------------------------------------------------------------------------
// Action types (validation rules: osdk/domain-rules.mts)
// ---------------------------------------------------------------------------
export const registerArtist = createAction(artist, "register-artist", "Add artist", "ongaku.artist.add: add an artist to the library (needs library-read).", {
  artistId: "string", name: { type: "string", minLength: 1, maxLength: 200 }, sortName: { type: "string", minLength: 1, maxLength: 200 }, createdAt: "timestamp",
});
export const updateArtist = modifyAction(artist, "update-artist", "Edit artist", "ongaku.artist.update: rename an artist or change its sort name.", {
  name: { type: "string", required: false, minLength: 1, maxLength: 200 }, sortName: { type: "string", required: false, minLength: 1, maxLength: 200 }, updatedAt: "timestamp",
});
export const removeArtist = deleteAction(artist, "remove-artist", "Remove artist", "ongaku.artist.remove: remove an artist with no albums or tracks left.");

export const catalogAlbum = createAction(album, "catalog-album", "Add album", "ongaku.album.add: add a release by a known artist.", {
  albumId: "string", artistId: "string", title: { type: "string", minLength: 1, maxLength: 300 }, kind: { type: "string", oneOf: ALBUM_KINDS },
  releaseYear: "integer", totalDiscs: "integer", createdAt: "timestamp",
});
export const updateAlbum = modifyAction(album, "update-album", "Edit album", "ongaku.album.update: change title, kind, year or disc count.", {
  title: { type: "string", required: false, minLength: 1, maxLength: 300 }, kind: { type: "string", required: false, oneOf: ALBUM_KINDS },
  releaseYear: { type: "integer", required: false }, totalDiscs: { type: "integer", required: false }, updatedAt: "timestamp",
});
export const removeAlbum = deleteAction(album, "remove-album", "Remove album", "ongaku.album.remove: remove an album with no tracks left.");

export const addTrack = createAction(track, "add-track", "Add track", "ongaku.track.add: add a track to an album; its sequence key is derived.", {
  trackId: "string", albumId: "string", artistId: "string", title: { type: "string", minLength: 1, maxLength: 300 },
  discNumber: "integer", trackNumber: "integer", durationMs: { type: "integer", required: false }, createdAt: "timestamp",
});
export const updateTrack = modifyAction(track, "update-track", "Edit track", "ongaku.track.update: change title, disc or track number (the sequence key follows).", {
  title: { type: "string", required: false, minLength: 1, maxLength: 300 }, discNumber: { type: "integer", required: false },
  trackNumber: { type: "integer", required: false }, updatedAt: "timestamp",
});
export const markPlaybackDenied = modifyAction(track, "mark-playback-denied", "Mark not playable", "ongaku.track.deny: keep a track visible but not playable.", {
  playbackState: { type: "string", oneOf: ["playback-denied"] }, updatedAt: "timestamp",
});
export const restorePlayback = modifyAction(track, "restore-playback", "Mark playable", "ongaku.track.allow: make a playback-denied track playable again.", {
  playbackState: { type: "string", oneOf: ["playable"] }, updatedAt: "timestamp",
});
export const removeTrack = deleteAction(track, "remove-track", "Remove track", "ongaku.track.remove: remove a track that is in no playlist and no queue.");

export const createPlaylist = createAction(playlist, "create-playlist", "New playlist", "ongaku.playlist.create: create a private playlist.", {
  playlistId: "string", ownerHandle: HANDLE_P, name: { type: "string", minLength: 1, maxLength: 150 },
  description: { type: "string", required: false, maxLength: 5000 }, visibility: { type: "string", oneOf: ["private"] }, createdAt: "timestamp",
});
export const editPlaylist = modifyAction(playlist, "edit-playlist", "Edit playlist", "ongaku.playlist.edit: rename a playlist or change its description.", {
  name: { type: "string", required: false, minLength: 1, maxLength: 150 }, description: { type: "string", required: false, maxLength: 5000 }, updatedAt: "timestamp",
});
export const setPlaylistVisibility = modifyAction(playlist, "set-playlist-visibility", "Change privacy", "ongaku.playlist.visibility: private, unlisted (link) or public. Unlisted and public are admitted only by the KOTOBA-164 consent gate.", {
  visibility: { type: "string", oneOf: PLAYLIST_VISIBILITIES }, actorKind: { type: "string", oneOf: ACTORS }, ownerConfirmed: "boolean",
  consentRecordDigest: { type: "string", required: false, regex: "^[0-9a-f]{64}$" }, consentExpiresAt: { type: "timestamp", required: false },
  updatedAt: "timestamp",
});
export const deletePlaylist = deleteAction(playlist, "delete-playlist", "Delete playlist", "ongaku.playlist.delete: delete an empty playlist.");

export const addToPlaylist = createAction(playlistEntry, "add-to-playlist", "Save to playlist", "ongaku.playlist-entry.add: add a track at a position (appends when position equals the length).", {
  entryId: "string", playlistId: "string", trackId: "string", position: "integer", addedAt: "timestamp",
});
export const movePlaylistEntry = modifyAction(playlistEntry, "move-playlist-entry", "Move in playlist", "ongaku.playlist-entry.move: move an entry to another position.", {
  position: "integer",
});
export const removeFromPlaylist = deleteAction(playlistEntry, "remove-from-playlist", "Remove from playlist", "ongaku.playlist-entry.remove: remove one entry from a playlist.");

export const startPlaybackSession = createAction(playbackSession, "start-playback-session", "Play", "ongaku.session.start: start audio output on a device (needs an active audio-output grant and a playable track).", {
  sessionId: "string", ownerHandle: HANDLE_P, deviceHandle: HANDLE_P, currentTrackId: "string",
  state: { type: "string", oneOf: ["playing"] }, startedAt: "timestamp",
});
export const updatePlayback = modifyAction(playbackSession, "update-playback", "Play / pause / seek / skip", "ongaku.session.update: play, pause, seek or change the current track.", {
  state: { type: "string", oneOf: ["playing", "paused"] }, currentTrackId: { type: "string", required: false },
  positionMs: { type: "integer", required: false }, updatedAt: "timestamp",
});
export const endPlaybackSession = modifyAction(playbackSession, "end-playback-session", "Stop", "ongaku.session.end: stop audio output.", {
  state: { type: "string", oneOf: ["stopped"] }, endedAt: "timestamp",
});
export const deletePlaybackSession = deleteAction(playbackSession, "delete-playback-session", "Forget session", "ongaku.session.delete: delete a stopped session with an empty queue.");

export const enqueueTrack = createAction(queueItem, "enqueue-track", "Add to queue", "ongaku.queue.add: add a playable track to a running session's queue (Play next = position 0).", {
  queueItemId: "string", sessionId: "string", trackId: "string", position: "integer", source: { type: "string", oneOf: QUEUE_SOURCES }, addedAt: "timestamp",
});
export const moveQueueItem = modifyAction(queueItem, "move-queue-item", "Move in queue", "ongaku.queue.move: move a queued track to another position.", { position: "integer" });
export const removeFromQueue = deleteAction(queueItem, "remove-from-queue", "Remove from queue", "ongaku.queue.remove: remove a track from the queue.");

export const recordPlay = createAction(playHistoryEntry, "record-play", "Record play", "ongaku.history.record: record that a track played (counted after 30 s or the whole track).", {
  playId: "string", ownerHandle: HANDLE_P, sessionId: "string", trackId: "string", playedAt: "timestamp", playedMs: "integer",
});
export const removeFromHistory = deleteAction(playHistoryEntry, "remove-from-history", "Remove from history", "ongaku.history.remove: remove one play from listening history.");

export const rateTrack = createAction(like, "rate-track", "Like / dislike", "ongaku.like.add: thumbs up or down on a track (one rating per user and track).", {
  likeId: "string", ownerHandle: HANDLE_P, trackId: "string", rating: { type: "string", oneOf: RATINGS }, createdAt: "timestamp",
});
export const changeRating = modifyAction(like, "change-rating", "Change rating", "ongaku.like.change: switch between like and dislike.", {
  rating: { type: "string", oneOf: RATINGS }, updatedAt: "timestamp",
});
export const removeRating = deleteAction(like, "remove-rating", "Remove rating", "ongaku.like.remove: clear the rating.");

export const grantLibraryAccess = createAction(libraryGrant, "grant-library-access", "Allow", "ongaku.grant.create: a person grants one capability (library-read or audio-output).", {
  grantId: "string", ownerHandle: HANDLE_P, capability: { type: "string", oneOf: CAPABILITIES }, state: { type: "string", oneOf: ["active"] },
  actorKind: { type: "string", oneOf: ["human"] }, grantedAt: "timestamp",
});
export const revokeLibraryGrant = modifyAction(libraryGrant, "revoke-library-grant", "Revoke", "ongaku.grant.revoke: revoke an active grant; the capability stops at once.", {
  state: { type: "string", oneOf: ["revoked"] }, actorKind: { type: "string", oneOf: ACTORS }, revokedAt: "timestamp",
});
export const deleteLibraryGrant = deleteAction(libraryGrant, "delete-library-grant", "Forget grant", "ongaku.grant.delete: delete a revoked grant record.");

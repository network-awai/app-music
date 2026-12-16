// Query types (Functions) for Ongaku: the questions the YouTube Music-style UI asks of the store.
import { defineQuery, ms, type QueryType, type Row } from "./ontology-runtime.mts";
import { hasCapability } from "./domain-rules.mts";

const TRACK = { type: "object", objectType: "Track" } as const;
const listOf = <T,>(of: T) => ({ type: "list", of }) as const;
const byKey = (a: Row, b: Row) => Number(a.sequenceKey) - Number(b.sequenceKey) || String(a.trackId).localeCompare(String(b.trackId));

export const playlistTracks = defineQuery({
  apiName: "playlistTracks",
  displayName: "Playlist tracks",
  description: "Tracks of a playlist in playlist order (duplicates kept; at the same position the later insert comes first), each with its entry id and whether it can play.",
  parameters: { playlistId: { dataType: { type: "string" }, required: true } },
  output: listOf({ type: "struct", fields: { entryId: { type: "string" }, position: { type: "integer" }, playable: { type: "boolean" }, track: TRACK } }),
  run(v, p: { playlistId: string }) {
    return v
      .list("PlaylistEntry")
      .filter((e) => e.playlistId === p.playlistId)
      .sort((a, b) => Number(a.position) - Number(b.position) || ms(b.addedAt) - ms(a.addedAt) || String(a.entryId).localeCompare(String(b.entryId)))
      .map((e, i) => {
        const track = v.get("Track", String(e.trackId));
        return { entryId: e.entryId, position: i, playable: track?.playbackState === "playable", track };
      })
      .filter((x) => x.track !== undefined);
  },
});

export const recentlyPlayed = defineQuery({
  apiName: "recentlyPlayed",
  displayName: "Recently played",
  description: "The owner's most recently played distinct tracks, newest first (default 20).",
  parameters: {
    ownerHandle: { dataType: { type: "string" }, required: true },
    limit: { dataType: { type: "integer" }, required: false },
  },
  output: listOf(TRACK),
  run(v, p: { ownerHandle: string; limit?: number }) {
    const seen = new Set<unknown>();
    const out: Row[] = [];
    const plays = v
      .list("PlayHistoryEntry")
      .filter((x) => x.ownerHandle === p.ownerHandle)
      .sort((a, b) => ms(b.playedAt) - ms(a.playedAt) || String(b.playId).localeCompare(String(a.playId)));
    for (const play of plays) {
      if (seen.has(play.trackId)) continue;
      seen.add(play.trackId);
      const t = v.get("Track", String(play.trackId));
      if (t) out.push(t);
      if (out.length >= Math.max(1, p.limit ?? 20)) break;
    }
    return out;
  },
});

export const likedTracks = defineQuery({
  apiName: "likedTracks",
  displayName: "Liked songs",
  description: "Tracks the owner gave a thumbs up, most recently liked first.",
  parameters: { ownerHandle: { dataType: { type: "string" }, required: true } },
  output: listOf(TRACK),
  run(v, p: { ownerHandle: string }) {
    return v
      .list("Like")
      .filter((l) => l.ownerHandle === p.ownerHandle && l.rating === "like")
      .sort((a, b) => ms(b.updatedAt ?? b.createdAt) - ms(a.updatedAt ?? a.createdAt) || String(a.likeId).localeCompare(String(b.likeId)))
      .map((l) => v.get("Track", String(l.trackId)))
      .filter((t): t is Row => t !== undefined);
  },
});

export const upNext = defineQuery({
  apiName: "upNext",
  displayName: "Up next",
  description: "The queue of a playback session in play order; at the same position the later insert comes first (Play next).",
  parameters: { sessionId: { dataType: { type: "string" }, required: true } },
  output: listOf(TRACK),
  run(v, p: { sessionId: string }) {
    return v
      .list("QueueItem")
      .filter((q) => q.sessionId === p.sessionId)
      .sort((a, b) => Number(a.position) - Number(b.position) || ms(b.addedAt) - ms(a.addedAt) || String(a.queueItemId).localeCompare(String(b.queueItemId)))
      .map((q) => v.get("Track", String(q.trackId)))
      .filter((t): t is Row => t !== undefined);
  },
});

export const albumTracks = defineQuery({
  apiName: "albumTracks",
  displayName: "Album tracks",
  description: "Tracks of an album in disc / track order; empty unless library-read is granted.",
  parameters: {
    albumId: { dataType: { type: "string" }, required: true },
    ownerHandle: { dataType: { type: "string" }, required: true },
  },
  output: listOf(TRACK),
  run(v, p: { albumId: string; ownerHandle: string }) {
    if (!hasCapability(v, p.ownerHandle, "library-read")) return [];
    return v.list("Track").filter((t) => t.albumId === p.albumId).sort(byKey);
  },
});

export const QUERY_TYPES: Record<string, QueryType<any, any>> = { playlistTracks, recentlyPlayed, likedTracks, upNext, albumTracks };

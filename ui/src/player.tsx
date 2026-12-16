// Playback through the ontology: a PlaybackSession on this device, its queue (QueueItem) and the
// play history (record-play). Audio itself is the Awai audio host's job; this app keeps the state.
import { useEffect, useState } from "react";
import { endPlaybackSession, enqueueTrack, recordPlay, removeFromQueue, startPlaybackSession, updatePlayback } from "@ongaku/osdk";
import { newId, nowIso, useAction, useAwai, useFunction } from "./awai-osdk/osdk.js";
import { DEVICE } from "./runtime.js";
import type { OngakuData } from "./App.js";

export const MIN_COUNTED_PLAY_MS = 30_000;
type Source = "manual" | "album" | "playlist" | "radio";

export function usePlayer(data: OngakuData) {
  const { me, notify } = useAwai();
  const session = data.sessions.find((s) => s.ownerHandle === me && s.deviceHandle === DEVICE && s.state !== "stopped");
  const sid = session?.sessionId as string | undefined;
  const upNext = useFunction<Array<{ $primaryKey: string }>>("upNext", { sessionId: sid ?? "" }, !!sid);
  const start = useAction(startPlaybackSession);
  const update = useAction(updatePlayback);
  const end = useAction(endPlaybackSession);
  const enqueue = useAction(enqueueTrack);
  const dequeue = useAction(removeFromQueue);
  const record = useAction(recordPlay);
  const [, tick] = useState(0);
  useEffect(() => {
    if (session?.state !== "playing") return;
    const t = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, [session?.state]);

  const current = session ? data.trackById.get(session.currentTrackId as string) : undefined;
  const duration = current?.durationMs as number | undefined;
  const base = (session?.positionMs as number | undefined) ?? 0;
  const running = session?.state === "playing" ? Date.now() - Date.parse(String(session.updatedAt ?? session.startedAt)) : 0;
  const position = Math.max(0, Math.min(duration ?? Number.POSITIVE_INFINITY, base + running));
  // Queue items in the same order as the upNext Function (position, then the later insert first).
  const queue = sid
    ? data.queue.filter((q) => q.sessionId === sid).sort((a, b) => Number(a.position) - Number(b.position) || String(b.addedAt).localeCompare(String(a.addedAt)) || String(a.queueItemId).localeCompare(String(b.queueItemId)))
    : [];

  async function countPlay() {
    if (!session || !current) return;
    const whole = duration !== undefined && position >= duration;
    if (position >= MIN_COUNTED_PLAY_MS || whole) await record.run({ playId: newId("play"), ownerHandle: me, sessionId: sid, trackId: current.trackId, playedAt: nowIso(), playedMs: Math.round(position) });
  }

  return {
    session,
    current,
    position,
    duration,
    queue,
    upNextCount: upNext.data?.length ?? 0,
    /** Play a list now: a new session on this device with the rest queued. */
    async playList(trackIds: string[], source: Source) {
      const playable = trackIds.filter((id) => data.trackById.get(id)?.playbackState === "playable");
      if (!playable.length) return notify("再生できる曲がありません。");
      if (session) {
        await countPlay();
        if (!(await end.run({ objectToModifyParameter: sid, state: "stopped", endedAt: nowIso() }))) return;
      }
      const sessionId = newId("session");
      if (!(await start.run({ sessionId, ownerHandle: me, deviceHandle: DEVICE, currentTrackId: playable[0], state: "playing", startedAt: nowIso() }))) return;
      for (const [i, trackId] of playable.slice(1).entries()) await enqueue.run({ queueItemId: newId("queue"), sessionId, trackId, position: i, source, addedAt: nowIso() });
      notify(`「${data.trackById.get(playable[0]!)?.title}」を再生しています。`);
    },
    async playNext(trackId: string) {
      if (!session) return this.playList([trackId], "manual");
      await enqueue.run({ queueItemId: newId("queue"), sessionId: sid, trackId, position: 0, source: "manual", addedAt: nowIso() }, "次に再生します。");
    },
    async addToQueue(trackId: string) {
      if (!session) return this.playList([trackId], "manual");
      await enqueue.run({ queueItemId: newId("queue"), sessionId: sid, trackId, position: queue.length, source: "manual", addedAt: nowIso() }, "最後に追加しました。");
    },
    async toggle() {
      if (!session) return;
      if (session.state === "playing") await update.run({ objectToModifyParameter: sid, state: "paused", positionMs: Math.round(position), updatedAt: nowIso() });
      else await update.run({ objectToModifyParameter: sid, state: "playing", updatedAt: nowIso() });
    },
    async seek(ms: number) {
      if (!session) return;
      await update.run({ objectToModifyParameter: sid, state: session.state, positionMs: Math.round(ms), updatedAt: nowIso() });
    },
    async next() {
      if (!session) return;
      await countPlay();
      const head = queue[0];
      if (!head) {
        await end.run({ objectToModifyParameter: sid, state: "stopped", endedAt: nowIso() }, "最後の曲でした。");
        return;
      }
      if (await update.run({ objectToModifyParameter: sid, currentTrackId: head.trackId, state: "playing", updatedAt: nowIso() })) await dequeue.run({ objectToDeleteParameter: head.queueItemId });
    },
    async stop() {
      if (!session) return;
      await countPlay();
      await end.run({ objectToModifyParameter: sid, state: "stopped", endedAt: nowIso() }, "再生を止めました。");
    },
  };
}
export type Player = ReturnType<typeof usePlayer>;

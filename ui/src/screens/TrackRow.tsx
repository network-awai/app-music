import { useState } from "react";
import type { Osdk } from "@osdk/client";
import { addToPlaylist, changeRating, rateTrack, removeRating, type Track } from "@ongaku/osdk";
import { newId, nowIso, useAction, useAwai } from "../awai-osdk/osdk.js";
import { Dialog } from "../awai-osdk/ui.js";
import { mmss } from "../lib.js";
import type { OngakuData } from "../App.js";
import type { Player } from "../player.js";

type TrackObj = Osdk.Instance<Track>;
type Source = "manual" | "album" | "playlist" | "radio";

export function TrackList(props: {
  title: string;
  trackIds: string[];
  data: OngakuData;
  player: Player;
  empty: string;
  source: Source;
  playAll?: boolean;
  headingLevel?: 2 | 3;
}) {
  const tracks = props.trackIds.map((id) => props.data.trackById.get(id)).filter((t): t is TrackObj => !!t);
  const H = props.headingLevel === 3 ? "h3" : "h2";
  return (
    <section aria-label={props.title}>
      <div className="kit-row">
        <H className="kit-section-title kit-grow">{props.title}</H>
        {props.playAll && tracks.length > 0 ? (
          <button type="button" className="awai-button awai-button--tonal" onClick={() => void props.player.playList(tracks.map((t) => t.trackId as string), props.source)}>
            すべて再生
          </button>
        ) : null}
      </div>
      {tracks.length === 0 ? <p className="awai-muted">{props.empty}</p> : null}
      <ul className="kit-list">
        {tracks.map((t, i) => (
          <TrackRow key={`${t.trackId}-${i}`} track={t} data={props.data} player={props.player} onPlay={() => void props.player.playList(tracks.slice(i).map((x) => x.trackId as string), props.source)} />
        ))}
      </ul>
    </section>
  );
}

/** One track: play, rate (👍 / 👎), play next, add to the queue or a playlist. */
export function TrackRow(props: { track: TrackObj; data: OngakuData; player: Player; onPlay?: () => void; children?: React.ReactNode }) {
  const { me } = useAwai();
  const t = props.track;
  const [menu, setMenu] = useState(false);
  const [toPlaylist, setToPlaylist] = useState(false);
  const rate = useAction(rateTrack);
  const change = useAction(changeRating);
  const unrate = useAction(removeRating);
  const like = props.data.likes.find((l) => l.ownerHandle === me && l.trackId === t.trackId);
  const artist = props.data.artistById.get(t.artistId as string);
  const playable = t.playbackState === "playable";
  const isCurrent = props.player.current?.trackId === t.trackId;

  async function setRating(rating: "like" | "dislike") {
    if (!like) await rate.run({ likeId: newId("like"), ownerHandle: me, trackId: t.trackId, rating, createdAt: nowIso() });
    else if (like.rating === rating) await unrate.run({ objectToDeleteParameter: like.likeId }, "評価を外しました。");
    else await change.run({ objectToModifyParameter: like.likeId, rating, updatedAt: nowIso() });
  }

  return (
    <li className="kit-item ongaku-track" aria-current={isCurrent ? "true" : undefined}>
      <div className="kit-row">
        <button type="button" className="kit-icon-button" disabled={!playable} aria-label={`「${t.title}」を再生`} onClick={props.onPlay ?? (() => void props.player.playList([t.trackId as string], "manual"))}>
          ▶
        </button>
        <span className="kit-item-main kit-grow">
          <span>{t.title}</span>
          <span className="awai-caption awai-muted">
            {artist?.name ?? ""}
            {"　"}
            {mmss(t.durationMs as number | undefined)}
            {playable ? "" : "　再生できない設定"}
          </span>
        </span>
        <button type="button" className="kit-icon-button" aria-pressed={like?.rating === "like"} aria-label={`「${t.title}」を高く評価`} onClick={() => void setRating("like")}>
          👍
        </button>
        <button type="button" className="kit-icon-button" aria-pressed={like?.rating === "dislike"} aria-label={`「${t.title}」を低く評価`} onClick={() => void setRating("dislike")}>
          👎
        </button>
        <button type="button" className="kit-icon-button" aria-expanded={menu} aria-label={`「${t.title}」のその他の操作`} onClick={() => setMenu((m) => !m)}>
          ⋯
        </button>
      </div>
      {menu ? (
        <div className="kit-row ongaku-track-menu">
          <button type="button" className="awai-button awai-button--text" disabled={!playable} onClick={() => void props.player.playNext(t.trackId as string)}>
            次に再生
          </button>
          <button type="button" className="awai-button awai-button--text" disabled={!playable} onClick={() => void props.player.addToQueue(t.trackId as string)}>
            最後に追加
          </button>
          <button type="button" className="awai-button awai-button--text" onClick={() => setToPlaylist(true)}>
            プレイリストに追加
          </button>
          {props.children}
        </div>
      ) : null}
      {toPlaylist ? <AddToPlaylist track={t} data={props.data} onClose={() => setToPlaylist(false)} /> : null}
    </li>
  );
}

function AddToPlaylist(props: { track: TrackObj; data: OngakuData; onClose: () => void }) {
  const { me } = useAwai();
  const add = useAction(addToPlaylist);
  const mine = props.data.playlists.filter((p) => p.ownerHandle === me);
  return (
    <Dialog title={`「${props.track.title}」をプレイリストに追加`} onClose={props.onClose}>
      {mine.length === 0 ? <p className="awai-muted">プレイリストがありません。ライブラリで作ってください。</p> : null}
      <ul className="kit-list">
        {mine.map((p) => {
          const n = props.data.entries.filter((e) => e.playlistId === p.playlistId).length;
          return (
            <li key={p.playlistId}>
              <button
                type="button"
                className="awai-button awai-button--text"
                onClick={async () => {
                  if (await add.run({ entryId: newId("entry"), playlistId: p.playlistId, trackId: props.track.trackId, position: n, addedAt: nowIso() }, `「${p.name}」に追加しました。`)) props.onClose();
                }}
              >
                {p.name}（{n} 曲）
              </button>
            </li>
          );
        })}
      </ul>
    </Dialog>
  );
}

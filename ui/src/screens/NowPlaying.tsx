import { deletePlaybackSession, moveQueueItem, removeFromQueue } from "@ongaku/osdk";
import { useAction, useAwai } from "../awai-osdk/osdk.js";
import { formatDate } from "../awai-osdk/ui.js";
import { SOURCE_JA, mmss } from "../lib.js";
import type { OngakuData } from "../App.js";
import type { Player } from "../player.js";

function Controls(props: { player: Player }) {
  const p = props.player;
  const playing = p.session?.state === "playing";
  return (
    <div className="kit-row ongaku-controls" role="group" aria-label="再生の操作">
      <button type="button" className="kit-icon-button" aria-label={playing ? "一時停止" : "再生"} onClick={() => void p.toggle()}>
        {playing ? "❚❚" : "▶"}
      </button>
      <button type="button" className="kit-icon-button" aria-label="次の曲" onClick={() => void p.next()}>
        ▶▶
      </button>
      <button type="button" className="kit-icon-button" aria-label="再生を止める" onClick={() => void p.stop()}>
        ■
      </button>
    </div>
  );
}

export function MiniPlayer(props: { player: Player; onOpen: () => void }) {
  const p = props.player;
  return (
    <div className="ongaku-mini awai-card" role="region" aria-label="再生中の曲">
      <button type="button" className="kit-item-main kit-grow ongaku-mini-title" onClick={props.onOpen}>
        <span>{p.current?.title}</span>
        <span className="awai-caption awai-muted">
          {mmss(p.position)} / {mmss(p.duration)}
        </span>
      </button>
      <Controls player={p} />
    </div>
  );
}

export function NowPlaying(props: { data: OngakuData; player: Player }) {
  const { me } = useAwai();
  const p = props.player;
  const move = useAction(moveQueueItem);
  const drop = useAction(removeFromQueue);
  const del = useAction(deletePlaybackSession);
  const stopped = props.data.sessions.filter((s) => s.ownerHandle === me && s.state === "stopped").sort((a, b) => String(b.endedAt).localeCompare(String(a.endedAt)));

  async function deleteSession(sessionId: string) {
    for (const q of props.data.queue.filter((x) => x.sessionId === sessionId)) if (!(await drop.run({ objectToDeleteParameter: q.queueItemId }))) return;
    await del.run({ objectToDeleteParameter: sessionId }, "再生の記録を削除しました。");
  }

  return (
    <>
      {p.current ? (
        <section aria-labelledby="ongaku-now" className="ongaku-now">
          <div className="ongaku-cover ongaku-cover--large" aria-hidden="true">
            ♪
          </div>
          <h2 id="ongaku-now">{p.current.title}</h2>
          <p className="awai-muted">
            {props.data.artistById.get(p.current.artistId as string)?.name}・{props.data.albumById.get(p.current.albumId as string)?.title}
          </p>
          <p className="awai-status">{p.session?.state === "playing" ? "再生中" : "一時停止中"}</p>
          {p.duration ? (
            <label className="ongaku-seek">
              <span className="awai-sr-only">再生位置</span>
              <input
                type="range"
                min={0}
                max={p.duration}
                step={1000}
                value={Math.round(p.position)}
                aria-valuetext={`${mmss(p.position)} / ${mmss(p.duration)}`}
                onChange={(e) => void p.seek(Number(e.target.value))}
              />
            </label>
          ) : null}
          <p className="awai-caption">
            {mmss(p.position)} / {mmss(p.duration)}
          </p>
          <Controls player={p} />
          <p className="awai-caption awai-muted">音は Awai の音声の仕組みが出します。この画面は再生の状態と記録を扱います。</p>
        </section>
      ) : (
        <p className="awai-muted">いまは何も再生していません。ホームやライブラリで曲を選んでください。</p>
      )}
      <section aria-labelledby="ongaku-queue">
        <h2 className="kit-section-title" id="ongaku-queue">
          次に再生（{p.queue.length} 曲）
        </h2>
        {p.queue.length === 0 ? <p className="awai-muted">次に再生する曲はありません。</p> : null}
        <ol className="kit-list">
          {p.queue.map((q, i) => {
            const t = props.data.trackById.get(q.trackId as string);
            return (
              <li key={q.queueItemId} className="kit-row kit-item">
                <span className="kit-item-main kit-grow">
                  <span>{t?.title ?? "曲"}</span>
                  <span className="awai-caption awai-muted">{SOURCE_JA[q.source as keyof typeof SOURCE_JA]}</span>
                </span>
                <button type="button" className="kit-icon-button" disabled={i === 0} aria-label={`「${t?.title}」を上へ`} onClick={() => void move.run({ objectToModifyParameter: q.queueItemId, position: i - 1 })}>
                  ↑
                </button>
                <button type="button" className="kit-icon-button" disabled={i === p.queue.length - 1} aria-label={`「${t?.title}」を下へ`} onClick={() => void move.run({ objectToModifyParameter: q.queueItemId, position: i + 1 })}>
                  ↓
                </button>
                <button type="button" className="kit-icon-button" aria-label={`「${t?.title}」を外す`} onClick={() => void drop.run({ objectToDeleteParameter: q.queueItemId }, "外しました。")}>
                  ×
                </button>
              </li>
            );
          })}
        </ol>
      </section>
      {stopped.length > 0 ? (
        <section aria-labelledby="ongaku-past">
          <h2 className="kit-section-title" id="ongaku-past">
            終わった再生
          </h2>
          <ul className="kit-list">
            {stopped.map((s) => (
              <li key={s.sessionId} className="kit-row">
                <span className="kit-grow">
                  {props.data.trackById.get(s.currentTrackId as string)?.title ?? "曲"}
                  <span className="awai-caption awai-muted">　{s.endedAt ? formatDate(s.endedAt as string) : ""}</span>
                </span>
                <button type="button" className="awai-button awai-button--text" onClick={() => void deleteSession(s.sessionId as string)}>
                  削除
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}

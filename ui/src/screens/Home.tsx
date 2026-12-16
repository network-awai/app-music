import { removeFromHistory } from "@ongaku/osdk";
import { useAction, useAwai, useFunction } from "../awai-osdk/osdk.js";
import { formatDate } from "../awai-osdk/ui.js";
import type { OngakuData } from "../App.js";
import type { Player } from "../player.js";
import { TrackList } from "./TrackRow.js";
import { SampleDataButton } from "./SampleData.js";

export function HomeScreen(props: { data: OngakuData; player: Player }) {
  const { me } = useAwai();
  const recent = useFunction<Array<{ $primaryKey: string }>>("recentlyPlayed", { ownerHandle: me, limit: 10 });
  const liked = useFunction<Array<{ $primaryKey: string }>>("likedTracks", { ownerHandle: me });
  const forget = useAction(removeFromHistory);
  const ids = (r: Array<{ $primaryKey: string }> | undefined) => (r ?? []).map((x) => x.$primaryKey);
  const history = props.data.history.filter((h) => h.ownerHandle === me).sort((a, b) => String(b.playedAt).localeCompare(String(a.playedAt))).slice(0, 20);
  return (
    <>
      {props.data.tracks.length === 0 ? (
        <div className="awai-card ongaku-empty">
          <h2>ライブラリは空です</h2>
          <p className="awai-muted">ライブラリでアーティストやアルバムを登録するか、例の曲で試してください。</p>
          <SampleDataButton data={props.data} />
        </div>
      ) : null}
      <TrackList title="最近聴いた曲" trackIds={ids(recent.data)} data={props.data} player={props.player} empty="まだ何も聴いていません。" source="manual" />
      <TrackList title="高く評価した曲" trackIds={ids(liked.data)} data={props.data} player={props.player} empty="👍 を付けた曲がここに並びます。" source="playlist" playAll />
      <section aria-labelledby="ongaku-history">
        <h2 className="kit-section-title" id="ongaku-history">
          再生の記録
        </h2>
        {history.length === 0 ? <p className="awai-muted">記録はありません。</p> : null}
        <ul className="kit-list">
          {history.map((h) => {
            const t = props.data.trackById.get(h.trackId as string);
            return (
              <li key={h.playId} className="kit-row">
                <span className="kit-grow">
                  {t?.title ?? "曲"}
                  <span className="awai-caption awai-muted">　{formatDate(h.playedAt as string)}</span>
                </span>
                <button type="button" className="awai-button awai-button--text" aria-label={`${formatDate(h.playedAt as string)}の「${t?.title ?? "曲"}」を記録から消す`} onClick={() => void forget.run({ objectToDeleteParameter: h.playId }, "記録から消しました。")}>
                  消す
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

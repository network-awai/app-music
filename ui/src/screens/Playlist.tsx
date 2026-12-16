import { useRef, useState } from "react";
import { deletePlaylist, editPlaylist, movePlaylistEntry, removeFromPlaylist, setPlaylistVisibility } from "@ongaku/osdk";
import { nowIso, useAction, useFunction } from "../awai-osdk/osdk.js";
import { AppBar, Chip, ConsentDialog, Dialog, Field, type ConsentGrant } from "../awai-osdk/ui.js";
import { tierOf } from "../consent-tier.js";
import { VISIBILITY_AUDIENCE, VISIBILITY_JA, type Visibility } from "../lib.js";
import type { OngakuData } from "../App.js";
import type { Player } from "../player.js";
import { TrackRow } from "./TrackRow.js";

type Row = { entryId: string; position: number; playable: boolean; track: { $primaryKey?: string; trackId?: string } };

export function PlaylistDetail(props: { id: string; data: OngakuData; player: Player; onBack: () => void }) {
  // Keep the last copy while the list refreshes, so open dialogs are not unmounted mid-typing.
  const seen = useRef(props.data.playlists.find((x) => x.playlistId === props.id));
  const p = props.data.playlists.find((x) => x.playlistId === props.id) ?? (seen.current?.playlistId === props.id ? seen.current : undefined);
  seen.current = p;
  const rows = useFunction<Row[]>("playlistTracks", { playlistId: props.id });
  const move = useAction(movePlaylistEntry);
  const remove = useAction(removeFromPlaylist);
  const del = useAction(deletePlaylist);
  const setVis = useAction(setPlaylistVisibility);
  const [editing, setEditing] = useState(false);
  const [visibility, setVisibility] = useState<Visibility | null>(null);
  if (!p) return <AppBar title="プレイリストが見つかりません" onBack={props.onBack} />;
  const list = rows.data ?? [];
  const trackId = (r: Row) => (r.track.$primaryKey ?? r.track.trackId) as string;

  async function applyVisibility(v: Visibility, grant?: ConsentGrant) {
    setVisibility(null);
    const tier = tierOf(VISIBILITY_AUDIENCE[v]);
    await setVis.run(
      {
        objectToModifyParameter: props.id,
        visibility: v,
        actorKind: "human",
        ownerConfirmed: grant?.ownerConfirmed ?? true,
        ...(grant && (tier === "explicit-per-operation" || tier === "owner-only") ? { consentRecordDigest: grant.consentRecordDigest, consentExpiresAt: grant.consentExpiresAt } : {}),
        updatedAt: nowIso(),
      },
      `公開の範囲を「${VISIBILITY_JA[v]}」にしました。`,
    );
  }

  return (
    <>
      <AppBar title={p.name as string} onBack={props.onBack} />
      {p.description ? <p className="ongaku-description">{p.description}</p> : null}
      <div className="kit-row">
        <button type="button" className="awai-button awai-button--primary" disabled={!list.some((r) => r.playable)} onClick={() => void props.player.playList(list.map(trackId), "playlist")}>
          再生
        </button>
        <button type="button" className="awai-button awai-button--text" onClick={() => setEditing(true)}>
          名前と説明を直す
        </button>
      </div>
      <section className="ongaku-fieldset" aria-labelledby={`vis-${props.id}`}>
        <h2 className="kit-section-title" id={`vis-${props.id}`}>
          公開の範囲
        </h2>
        <div className="kit-row" role="group" aria-label="公開の範囲">
          {(Object.keys(VISIBILITY_JA) as Visibility[]).map((v) => (
            <Chip key={v} pressed={p.visibility === v} onClick={() => (p.visibility === v ? undefined : tierOf(VISIBILITY_AUDIENCE[v]) === "none" ? void applyVisibility(v) : setVisibility(v))}>
              {VISIBILITY_JA[v]}
            </Chip>
          ))}
        </div>
        <p className="awai-caption awai-muted">この端末からは何も送りません。公開するときは同意の記録を残し、Awai の送信の仕組みに任せます。</p>
      </section>
      <h2 className="kit-section-title">{list.length} 曲</h2>
      {list.length === 0 ? <p className="awai-muted">曲の「⋯」から「プレイリストに追加」で入れられます。</p> : null}
      <ol className="kit-list">
        {list.map((r, i) => {
          const t = props.data.trackById.get(trackId(r));
          if (!t) return null;
          return (
            <TrackRow key={r.entryId} track={t} data={props.data} player={props.player} onPlay={() => void props.player.playList(list.slice(i).map(trackId), "playlist")}>
              <button type="button" className="awai-button awai-button--text" disabled={i === 0} onClick={() => void move.run({ objectToModifyParameter: r.entryId, position: i - 1 })}>
                上へ
              </button>
              <button type="button" className="awai-button awai-button--text" disabled={i === list.length - 1} onClick={() => void move.run({ objectToModifyParameter: r.entryId, position: i + 1 })}>
                下へ
              </button>
              <button type="button" className="awai-button awai-button--text" onClick={() => void remove.run({ objectToDeleteParameter: r.entryId }, "プレイリストから外しました。")}>
                プレイリストから外す
              </button>
            </TrackRow>
          );
        })}
      </ol>
      <button
        type="button"
        className="awai-button awai-button--text"
        disabled={list.length > 0}
        onClick={async () => (await del.run({ objectToDeleteParameter: props.id }, "プレイリストを削除しました。")) && props.onBack()}
      >
        プレイリストを削除
      </button>
      {list.length > 0 ? <p className="awai-caption awai-muted">曲をすべて外すと削除できます。</p> : null}
      {editing ? <EditPlaylist id={props.id} name={p.name as string} description={(p.description as string) ?? ""} onClose={() => setEditing(false)} /> : null}
      {visibility ? (
        <ConsentDialog
          title="プレイリストの公開"
          tier={tierOf(VISIBILITY_AUDIENCE[visibility])}
          recipient={visibility === "public" ? "だれでも" : "リンクを受け取った人"}
          what={`プレイリスト「${p.name}」の名前、説明、曲の並び`}
          subject={{ action: "set-playlist-visibility", audience: VISIBILITY_AUDIENCE[visibility], target: props.id }}
          onCancel={() => setVisibility(null)}
          onConsent={(g) => applyVisibility(visibility, g)}
        />
      ) : null}
    </>
  );
}

function EditPlaylist(props: { id: string; name: string; description: string; onClose: () => void }) {
  const edit = useAction(editPlaylist);
  const [name, setName] = useState(props.name);
  const [description, setDescription] = useState(props.description);
  const changed = { ...(name.trim() !== props.name ? { name: name.trim() } : {}), ...(description !== props.description ? { description } : {}) };
  return (
    <Dialog
      title="プレイリストを直す"
      onClose={props.onClose}
      footer={
        <button
          type="button"
          className="awai-button awai-button--primary"
          disabled={!name.trim() || Object.keys(changed).length === 0}
          onClick={async () => (await edit.run({ objectToModifyParameter: props.id, ...changed, updatedAt: nowIso() }, "直しました。")) && props.onClose()}
        >
          保存
        </button>
      }
    >
      <Field label="名前">{(id) => <input id={id} value={name} maxLength={120} onChange={(e) => setName(e.target.value)} />}</Field>
      <Field label="説明">{(id) => <textarea id={id} value={description} maxLength={500} onChange={(e) => setDescription(e.target.value)} />}</Field>
    </Dialog>
  );
}

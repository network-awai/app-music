// The catalog on this device: artists, albums and tracks. Registering needs the library-read
// permission (domain rule LIBRARY_READ_NOT_GRANTED); the rules explain any refusal.
import { useRef, useState } from "react";
import type { Osdk } from "@osdk/client";
import { addTrack, catalogAlbum, markPlaybackDenied, registerArtist, removeAlbum, removeArtist, removeTrack, restorePlayback, updateAlbum, updateArtist, updateTrack, type Track } from "@ongaku/osdk";
import { newId, nowIso, useAction, useAwai, useFunction } from "../awai-osdk/osdk.js";
import { AppBar, Dialog, Field } from "../awai-osdk/ui.js";
import { KIND_JA } from "../lib.js";
import type { OngakuData } from "../App.js";
import type { Player } from "../player.js";
import { TrackRow } from "./TrackRow.js";

type Kind = keyof typeof KIND_JA;
const num = (s: string) => (s.trim() === "" ? undefined : Number(s));

export function NewArtist(props: { onClose: () => void; onCreated: (id: string) => void; initial?: { id: string; name: string; sortName: string } }) {
  const create = useAction(registerArtist);
  const update = useAction(updateArtist);
  const [name, setName] = useState(props.initial?.name ?? "");
  const [sortName, setSortName] = useState(props.initial?.sortName ?? "");
  async function save() {
    const sort = sortName.trim() || name.trim();
    if (props.initial) {
      const p = { ...(name.trim() !== props.initial.name ? { name: name.trim() } : {}), ...(sort !== props.initial.sortName ? { sortName: sort } : {}) };
      if (await update.run({ objectToModifyParameter: props.initial.id, ...p, updatedAt: nowIso() }, "直しました。")) props.onClose();
      return;
    }
    const artistId = newId("artist");
    if (await create.run({ artistId, name: name.trim(), sortName: sort, createdAt: nowIso() }, "アーティストを登録しました。")) {
      props.onClose();
      props.onCreated(artistId);
    }
  }
  return (
    <Dialog
      title={props.initial ? "アーティストを直す" : "アーティストを登録"}
      onClose={props.onClose}
      footer={
        <button type="button" className="awai-button awai-button--primary" disabled={!name.trim()} onClick={() => void save()}>
          保存
        </button>
      }
    >
      <Field label="名前">{(id) => <input id={id} value={name} maxLength={200} onChange={(e) => setName(e.target.value)} />}</Field>
      <Field label="並べるときの読み（ひらがな）" hint="空のときは名前で並べます。">
        {(id) => <input id={id} value={sortName} maxLength={200} onChange={(e) => setSortName(e.target.value)} />}
      </Field>
    </Dialog>
  );
}

export function NewAlbum(props: { data: OngakuData; onClose: () => void; onCreated: (id: string) => void; artistId?: string }) {
  const create = useAction(catalogAlbum);
  const [artistId, setArtistId] = useState(props.artistId ?? (props.data.artists[0]?.artistId as string) ?? "");
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState<Kind>("album");
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [discs, setDiscs] = useState("1");
  async function save() {
    const albumId = newId("album");
    if (await create.run({ albumId, artistId, title: title.trim(), kind, releaseYear: Number(year), totalDiscs: Number(discs), createdAt: nowIso() }, "アルバムを登録しました。")) {
      props.onClose();
      props.onCreated(albumId);
    }
  }
  return (
    <Dialog
      title="アルバムを登録"
      onClose={props.onClose}
      footer={
        <button type="button" className="awai-button awai-button--primary" disabled={!title.trim() || !artistId || !year || !discs} onClick={() => void save()}>
          保存
        </button>
      }
    >
      {props.data.artists.length === 0 ? <p className="awai-status">先にアーティストを登録してください。</p> : null}
      <Field label="アーティスト">
        {(id) => (
          <select id={id} value={artistId} onChange={(e) => setArtistId(e.target.value)}>
            {props.data.artists.map((a) => (
              <option key={a.artistId} value={a.artistId as string}>
                {a.name}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field label="タイトル">{(id) => <input id={id} value={title} maxLength={200} onChange={(e) => setTitle(e.target.value)} />}</Field>
      <Field label="種類">
        {(id) => (
          <select id={id} value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
            {(Object.keys(KIND_JA) as Kind[]).map((k) => (
              <option key={k} value={k}>
                {KIND_JA[k]}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field label="発売年">{(id) => <input id={id} type="number" inputMode="numeric" min={1800} max={2100} value={year} onChange={(e) => setYear(e.target.value)} />}</Field>
      <Field label="ディスクの枚数">{(id) => <input id={id} type="number" inputMode="numeric" min={1} max={20} value={discs} onChange={(e) => setDiscs(e.target.value)} />}</Field>
    </Dialog>
  );
}

function EditAlbum(props: { album: Osdk.Instance<import("@ongaku/osdk").Album>; onClose: () => void }) {
  const update = useAction(updateAlbum);
  const a = props.album;
  const [title, setTitle] = useState(a.title as string);
  const [kind, setKind] = useState<Kind>(a.kind as Kind);
  const [year, setYear] = useState(String(a.releaseYear ?? ""));
  const [discs, setDiscs] = useState(String(a.totalDiscs ?? 1));
  const changed = {
    ...(title.trim() !== a.title ? { title: title.trim() } : {}),
    ...(kind !== a.kind ? { kind } : {}),
    ...(num(year) !== undefined && num(year) !== a.releaseYear ? { releaseYear: num(year) } : {}),
    ...(num(discs) !== undefined && num(discs) !== a.totalDiscs ? { totalDiscs: num(discs) } : {}),
  };
  return (
    <Dialog
      title="アルバムを直す"
      onClose={props.onClose}
      footer={
        <button
          type="button"
          className="awai-button awai-button--primary"
          disabled={Object.keys(changed).length === 0 || !title.trim()}
          onClick={async () => (await update.run({ objectToModifyParameter: a.albumId, ...changed, updatedAt: nowIso() }, "直しました。")) && props.onClose()}
        >
          保存
        </button>
      }
    >
      <Field label="タイトル">{(id) => <input id={id} value={title} maxLength={200} onChange={(e) => setTitle(e.target.value)} />}</Field>
      <Field label="種類">
        {(id) => (
          <select id={id} value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
            {(Object.keys(KIND_JA) as Kind[]).map((k) => (
              <option key={k} value={k}>
                {KIND_JA[k]}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field label="発売年">{(id) => <input id={id} type="number" inputMode="numeric" value={year} onChange={(e) => setYear(e.target.value)} />}</Field>
      <Field label="ディスクの枚数">{(id) => <input id={id} type="number" inputMode="numeric" value={discs} onChange={(e) => setDiscs(e.target.value)} />}</Field>
    </Dialog>
  );
}

/** Add a track to an album, or (with `track`) change its title and numbers. */
function TrackEditor(props: { albumId: string; artistId: string; totalDiscs: number; nextNumber: number; track?: Osdk.Instance<Track>; onClose: () => void }) {
  const add = useAction(addTrack);
  const update = useAction(updateTrack);
  const t = props.track;
  const [title, setTitle] = useState((t?.title as string) ?? "");
  const [disc, setDisc] = useState(String(t?.discNumber ?? 1));
  const [no, setNo] = useState(String(t?.trackNumber ?? props.nextNumber));
  const [min, setMin] = useState("");
  const [sec, setSec] = useState("");
  async function save() {
    if (t) {
      const p = {
        ...(title.trim() !== t.title ? { title: title.trim() } : {}),
        ...(Number(disc) !== t.discNumber ? { discNumber: Number(disc) } : {}),
        ...(Number(no) !== t.trackNumber ? { trackNumber: Number(no) } : {}),
      };
      if (await update.run({ objectToModifyParameter: t.trackId, ...p, updatedAt: nowIso() }, "直しました。")) props.onClose();
      return;
    }
    const durationMs = min || sec ? (Number(min || 0) * 60 + Number(sec || 0)) * 1000 : undefined;
    const ok = await add.run(
      { trackId: newId("track"), albumId: props.albumId, artistId: props.artistId, title: title.trim(), discNumber: Number(disc), trackNumber: Number(no), ...(durationMs !== undefined ? { durationMs } : {}), createdAt: nowIso() },
      "曲を追加しました。",
    );
    if (ok) props.onClose();
  }
  return (
    <Dialog
      title={t ? "曲を直す" : "曲を追加"}
      onClose={props.onClose}
      footer={
        <button type="button" className="awai-button awai-button--primary" disabled={!title.trim() || !disc || !no} onClick={() => void save()}>
          保存
        </button>
      }
    >
      <Field label="曲名">{(id) => <input id={id} value={title} maxLength={200} onChange={(e) => setTitle(e.target.value)} />}</Field>
      <Field label="ディスク">{(id) => <input id={id} type="number" inputMode="numeric" min={1} max={props.totalDiscs} value={disc} onChange={(e) => setDisc(e.target.value)} />}</Field>
      <Field label="曲の番号">{(id) => <input id={id} type="number" inputMode="numeric" min={1} value={no} onChange={(e) => setNo(e.target.value)} />}</Field>
      {t ? null : (
        <div className="kit-row">
          <Field label="長さ（分）">{(id) => <input id={id} type="number" inputMode="numeric" min={0} value={min} onChange={(e) => setMin(e.target.value)} />}</Field>
          <Field label="長さ（秒）">{(id) => <input id={id} type="number" inputMode="numeric" min={0} max={59} value={sec} onChange={(e) => setSec(e.target.value)} />}</Field>
        </div>
      )}
    </Dialog>
  );
}

export function AlbumDetail(props: { id: string; data: OngakuData; player: Player; onBack: () => void; onArtist: (id: string) => void }) {
  const { me } = useAwai();
  // Keep the last copy while the list refreshes, so open dialogs are not unmounted mid-typing.
  const seen = useRef(props.data.albumById.get(props.id));
  const a = props.data.albumById.get(props.id) ?? (seen.current?.albumId === props.id ? seen.current : undefined);
  seen.current = a;
  const tracks = useFunction<Array<{ $primaryKey: string }>>("albumTracks", { albumId: props.id, ownerHandle: me });
  const del = useAction(removeAlbum);
  const deny = useAction(markPlaybackDenied);
  const restore = useAction(restorePlayback);
  const drop = useAction(removeTrack);
  const [editing, setEditing] = useState(false);
  const [trackEdit, setTrackEdit] = useState<null | "new" | Osdk.Instance<Track>>(null);
  if (!a) return <AppBar title="アルバムが見つかりません" onBack={props.onBack} />;
  const ids = (tracks.data ?? []).map((x) => x.$primaryKey);
  const list = ids.map((id) => props.data.trackById.get(id)).filter((t): t is Osdk.Instance<Track> => !!t);
  const artist = props.data.artistById.get(a.artistId as string);
  return (
    <>
      <AppBar title={a.title as string} onBack={props.onBack} />
      <p>
        <button type="button" className="awai-button awai-button--text" onClick={() => props.onArtist(a.artistId as string)}>
          {artist?.name ?? "アーティスト"}
        </button>
        <span className="awai-muted">
          {KIND_JA[a.kind as Kind]}・{a.releaseYear} 年・{list.length} 曲
        </span>
      </p>
      <div className="kit-row">
        <button type="button" className="awai-button awai-button--primary" disabled={!list.some((t) => t.playbackState === "playable")} onClick={() => void props.player.playList(ids, "album")}>
          再生
        </button>
        <button type="button" className="awai-button awai-button--text" onClick={() => setEditing(true)}>
          アルバムを直す
        </button>
        <button type="button" className="awai-button awai-button--tonal" onClick={() => setTrackEdit("new")}>
          ＋ 曲を追加
        </button>
      </div>
      <ol className="kit-list">
        {list.map((t, i) => (
          <TrackRow key={t.trackId} track={t} data={props.data} player={props.player} onPlay={() => void props.player.playList(ids.slice(i), "album")}>
            <button type="button" className="awai-button awai-button--text" onClick={() => setTrackEdit(t)}>
              曲を直す
            </button>
            {t.playbackState === "playable" ? (
              <button type="button" className="awai-button awai-button--text" onClick={() => void deny.run({ objectToModifyParameter: t.trackId, playbackState: "playback-denied", updatedAt: nowIso() }, "この曲を再生しない設定にしました。")}>
                再生しない設定にする
              </button>
            ) : (
              <button type="button" className="awai-button awai-button--text" onClick={() => void restore.run({ objectToModifyParameter: t.trackId, playbackState: "playable", updatedAt: nowIso() }, "再生できるようにしました。")}>
                再生できるようにする
              </button>
            )}
            <button type="button" className="awai-button awai-button--text" onClick={() => void drop.run({ objectToDeleteParameter: t.trackId }, "曲を削除しました。")}>
              曲を削除
            </button>
          </TrackRow>
        ))}
      </ol>
      <button type="button" className="awai-button awai-button--text" disabled={list.length > 0} onClick={async () => (await del.run({ objectToDeleteParameter: props.id }, "アルバムを削除しました。")) && props.onBack()}>
        アルバムを削除
      </button>
      {list.length > 0 ? <p className="awai-caption awai-muted">曲をすべて削除すると、アルバムを削除できます。</p> : null}
      {editing ? <EditAlbum album={a} onClose={() => setEditing(false)} /> : null}
      {trackEdit ? (
        <TrackEditor
          albumId={props.id}
          artistId={a.artistId as string}
          totalDiscs={(a.totalDiscs as number) ?? 1}
          nextNumber={list.filter((t) => t.discNumber === 1).length + 1}
          track={trackEdit === "new" ? undefined : trackEdit}
          onClose={() => setTrackEdit(null)}
        />
      ) : null}
    </>
  );
}

export function ArtistDetail(props: { id: string; data: OngakuData; onBack: () => void; onAlbum: (id: string) => void }) {
  const seen = useRef(props.data.artistById.get(props.id));
  const a = props.data.artistById.get(props.id) ?? (seen.current?.artistId === props.id ? seen.current : undefined);
  seen.current = a;
  const del = useAction(removeArtist);
  const [editing, setEditing] = useState(false);
  const [adding, setAdding] = useState(false);
  if (!a) return <AppBar title="アーティストが見つかりません" onBack={props.onBack} />;
  const albums = props.data.albums.filter((x) => x.artistId === props.id).sort((x, y) => Number(y.releaseYear) - Number(x.releaseYear));
  const trackCount = props.data.tracks.filter((t) => t.artistId === props.id).length;
  return (
    <>
      <AppBar title={a.name as string} onBack={props.onBack} />
      <p className="awai-muted">
        {albums.length} 枚のアルバム・{trackCount} 曲
      </p>
      <div className="kit-row">
        <button type="button" className="awai-button awai-button--text" onClick={() => setEditing(true)}>
          アーティストを直す
        </button>
        <button type="button" className="awai-button awai-button--tonal" onClick={() => setAdding(true)}>
          ＋ アルバムを登録
        </button>
      </div>
      <ul className="kit-list">
        {albums.map((al) => (
          <li key={al.albumId}>
            <button type="button" className="kit-item kit-item-main" onClick={() => props.onAlbum(al.albumId as string)}>
              <span>{al.title}</span>
              <span className="awai-caption awai-muted">
                {KIND_JA[al.kind as Kind]}・{al.releaseYear}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="awai-button awai-button--text" disabled={albums.length > 0 || trackCount > 0} onClick={async () => (await del.run({ objectToDeleteParameter: props.id }, "アーティストを削除しました。")) && props.onBack()}>
        アーティストを削除
      </button>
      {albums.length > 0 ? <p className="awai-caption awai-muted">アルバムをすべて削除すると、アーティストを削除できます。</p> : null}
      {editing ? <NewArtist initial={{ id: props.id, name: a.name as string, sortName: a.sortName as string }} onClose={() => setEditing(false)} onCreated={() => {}} /> : null}
      {adding ? <NewAlbum data={props.data} artistId={props.id} onClose={() => setAdding(false)} onCreated={props.onAlbum} /> : null}
    </>
  );
}

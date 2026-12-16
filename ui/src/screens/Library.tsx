import { useState } from "react";
import { createPlaylist } from "@ongaku/osdk";
import { newId, nowIso, useAction, useAwai } from "../awai-osdk/osdk.js";
import { Chip, Dialog, Field } from "../awai-osdk/ui.js";
import { KIND_JA, VISIBILITY_JA } from "../lib.js";
import type { OngakuData } from "../App.js";
import type { Player } from "../player.js";
import { PlaylistDetail } from "./Playlist.js";
import { AlbumDetail, ArtistDetail, NewAlbum, NewArtist } from "./Catalog.js";

export type LibraryView =
  | { kind: "playlists" | "albums" | "artists" }
  | { kind: "playlist" | "album" | "artist"; id: string };

export function LibraryScreen(props: { data: OngakuData; player: Player; view: LibraryView; onView: (v: LibraryView) => void }) {
  const { me } = useAwai();
  const { data, view, onView } = props;
  const [creating, setCreating] = useState<null | "playlist" | "album" | "artist">(null);
  if ("id" in view) {
    const back = () => onView({ kind: `${view.kind}s` as "playlists" });
    if (view.kind === "playlist") return <PlaylistDetail id={view.id} data={data} player={props.player} onBack={back} />;
    if (view.kind === "album") return <AlbumDetail id={view.id} data={data} player={props.player} onBack={back} onArtist={(id) => onView({ kind: "artist", id })} />;
    return <ArtistDetail id={view.id} data={data} onBack={back} onAlbum={(id) => onView({ kind: "album", id })} />;
  }
  const tabs = [
    ["playlists", "プレイリスト"],
    ["albums", "アルバム"],
    ["artists", "アーティスト"],
  ] as const;
  return (
    <>
      <div className="kit-row" role="group" aria-label="ライブラリの表示">
        {tabs.map(([k, label]) => (
          <Chip key={k} pressed={view.kind === k} onClick={() => onView({ kind: k })}>
            {label}
          </Chip>
        ))}
      </div>
      {view.kind === "playlists" ? (
        <section aria-labelledby="ongaku-playlists">
          <div className="kit-row">
            <h2 className="kit-section-title kit-grow" id="ongaku-playlists">
              プレイリスト
            </h2>
            <button type="button" className="awai-button awai-button--tonal" onClick={() => setCreating("playlist")}>
              ＋ 新しいプレイリスト
            </button>
          </div>
          {data.playlists.filter((p) => p.ownerHandle === me).length === 0 ? <p className="awai-muted">プレイリストはまだありません。</p> : null}
          <ul className="kit-list">
            {data.playlists
              .filter((p) => p.ownerHandle === me)
              .sort((a, b) => String(a.name).localeCompare(String(b.name), "ja"))
              .map((p) => (
                <li key={p.playlistId}>
                  <button type="button" className="kit-item kit-item-main" onClick={() => onView({ kind: "playlist", id: p.playlistId as string })}>
                    <span>{p.name}</span>
                    <span className="awai-caption awai-muted">
                      {data.entries.filter((e) => e.playlistId === p.playlistId).length} 曲・{VISIBILITY_JA[p.visibility as keyof typeof VISIBILITY_JA] ?? ""}
                    </span>
                  </button>
                </li>
              ))}
          </ul>
        </section>
      ) : null}
      {view.kind === "albums" ? (
        <section aria-labelledby="ongaku-albums">
          <div className="kit-row">
            <h2 className="kit-section-title kit-grow" id="ongaku-albums">
              アルバム
            </h2>
            <button type="button" className="awai-button awai-button--tonal" onClick={() => setCreating("album")}>
              ＋ アルバムを登録
            </button>
          </div>
          {data.albums.length === 0 ? <p className="awai-muted">アルバムはまだありません。</p> : null}
          <ul className="ongaku-grid">
            {[...data.albums]
              .sort((a, b) => String(a.title).localeCompare(String(b.title), "ja"))
              .map((a) => (
                <li key={a.albumId}>
                  <button type="button" className="awai-card ongaku-album" onClick={() => onView({ kind: "album", id: a.albumId as string })}>
                    <span className="ongaku-cover" aria-hidden="true">♪</span>
                    <span>{a.title}</span>
                    <span className="awai-caption awai-muted">
                      {data.artistById.get(a.artistId as string)?.name ?? ""}・{KIND_JA[a.kind as keyof typeof KIND_JA] ?? ""}
                      {a.releaseYear ? `・${a.releaseYear}` : ""}
                    </span>
                  </button>
                </li>
              ))}
          </ul>
        </section>
      ) : null}
      {view.kind === "artists" ? (
        <section aria-labelledby="ongaku-artists">
          <div className="kit-row">
            <h2 className="kit-section-title kit-grow" id="ongaku-artists">
              アーティスト
            </h2>
            <button type="button" className="awai-button awai-button--tonal" onClick={() => setCreating("artist")}>
              ＋ アーティストを登録
            </button>
          </div>
          {data.artists.length === 0 ? <p className="awai-muted">アーティストはまだいません。</p> : null}
          <ul className="kit-list">
            {data.artists.map((a) => (
              <li key={a.artistId}>
                <button type="button" className="kit-item kit-item-main" onClick={() => onView({ kind: "artist", id: a.artistId as string })}>
                  <span>{a.name}</span>
                  <span className="awai-caption awai-muted">{data.albums.filter((x) => x.artistId === a.artistId).length} 枚のアルバム</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {creating === "playlist" ? <NewPlaylist onClose={() => setCreating(null)} onCreated={(id) => onView({ kind: "playlist", id })} /> : null}
      {creating === "album" ? <NewAlbum data={data} onClose={() => setCreating(null)} onCreated={(id) => onView({ kind: "album", id })} /> : null}
      {creating === "artist" ? <NewArtist onClose={() => setCreating(null)} onCreated={(id) => onView({ kind: "artist", id })} /> : null}
    </>
  );
}

function NewPlaylist(props: { onClose: () => void; onCreated: (id: string) => void }) {
  const { me } = useAwai();
  const create = useAction(createPlaylist);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  async function save() {
    const playlistId = newId("playlist");
    if (await create.run({ playlistId, ownerHandle: me, name: name.trim(), ...(description.trim() ? { description: description.trim() } : {}), visibility: "private", createdAt: nowIso() }, "プレイリストを作りました。")) {
      props.onClose();
      props.onCreated(playlistId);
    }
  }
  return (
    <Dialog
      title="新しいプレイリスト"
      onClose={props.onClose}
      footer={
        <button type="button" className="awai-button awai-button--primary" disabled={!name.trim() || create.isPending} onClick={() => void save()}>
          作る
        </button>
      }
    >
      <Field label="名前">{(id) => <input id={id} value={name} maxLength={120} onChange={(e) => setName(e.target.value)} />}</Field>
      <Field label="説明（なくてもかまいません）">{(id) => <textarea id={id} value={description} maxLength={500} onChange={(e) => setDescription(e.target.value)} />}</Field>
      <p className="awai-caption awai-muted">はじめは自分だけが見られます。公開の範囲はあとで変えられます。</p>
    </Dialog>
  );
}

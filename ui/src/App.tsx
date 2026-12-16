import { useMemo, useState } from "react";
import { useOsdkObjects } from "@osdk/react";
import { Album, Artist, LibraryGrant, Like, PlayHistoryEntry, PlaybackSession, Playlist, PlaylistEntry, QueueItem, Track } from "@ongaku/osdk";
import { useAwai, useIncoming } from "./awai-osdk/osdk.js";
import { AppBar, BottomNav, type NavItem } from "./awai-osdk/ui.js";
import { usePlayer } from "./player.js";
import { HomeScreen } from "./screens/Home.js";
import { LibraryScreen, type LibraryView } from "./screens/Library.js";
import { NowPlaying, MiniPlayer } from "./screens/NowPlaying.js";
import { SettingsScreen, Permissions } from "./screens/Settings.js";

type Tab = "home" | "library" | "playing" | "settings";

/** Lists every screen reads; the observable client shares one cached copy of each. */
export function useOngakuObjects() {
  const artists = useOsdkObjects(Artist, { pageSize: 5000 });
  const albums = useOsdkObjects(Album, { pageSize: 5000 });
  const tracks = useOsdkObjects(Track, { pageSize: 20000 });
  const playlists = useOsdkObjects(Playlist, { pageSize: 1000 });
  const entries = useOsdkObjects(PlaylistEntry, { pageSize: 20000 });
  const sessions = useOsdkObjects(PlaybackSession, { pageSize: 1000 });
  const queue = useOsdkObjects(QueueItem, { pageSize: 5000 });
  const history = useOsdkObjects(PlayHistoryEntry, { pageSize: 20000 });
  const likes = useOsdkObjects(Like, { pageSize: 20000 });
  const grants = useOsdkObjects(LibraryGrant, { pageSize: 100 });
  return useMemo(
    () => ({
      artists: [...(artists.data ?? [])].sort((a, b) => String(a.sortName).localeCompare(String(b.sortName), "ja")),
      artistById: new Map((artists.data ?? []).map((a) => [a.artistId as string, a])),
      albums: albums.data ?? [],
      albumById: new Map((albums.data ?? []).map((a) => [a.albumId as string, a])),
      tracks: tracks.data ?? [],
      trackById: new Map((tracks.data ?? []).map((t) => [t.trackId as string, t])),
      playlists: playlists.data ?? [],
      entries: entries.data ?? [],
      sessions: sessions.data ?? [],
      queue: queue.data ?? [],
      history: history.data ?? [],
      likes: likes.data ?? [],
      grants: grants.data ?? [],
      // No grant list yet (first load or a refetch): not the same as "not allowed".
      loading: grants.data === undefined,
    }),
    [artists.data, albums.data, tracks.data, playlists.data, entries.data, sessions.data, queue.data, history.data, likes.data, grants.data],
  );
}
export type OngakuData = ReturnType<typeof useOngakuObjects>;

export function App() {
  const { me, notify } = useAwai();
  const data = useOngakuObjects();
  const player = usePlayer(data);
  const [tab, setTab] = useState<Tab>("home");
  const [view, setView] = useState<LibraryView>({ kind: "playlists" });
  const canRead = data.grants.some((g) => g.ownerHandle === me && g.capability === "library-read" && g.state === "active");

  useIncoming((ref) => {
    const kinds: Record<string, LibraryView["kind"]> = { Playlist: "playlist", Album: "album", Artist: "artist" };
    if (kinds[ref.objectType]) {
      setView({ kind: kinds[ref.objectType] as "playlist", id: ref.primaryKey });
      setTab("library");
    } else if (ref.objectType === "Track") void player.playList([ref.primaryKey], "manual");
    else notify("この内容は音楽アプリでは開けません。");
  });

  if (!data.loading && !canRead && tab !== "settings") {
    return (
      <div className="kit-root">
        <AppBar title="音楽" />
        <main className="kit-main">
          <Permissions data={data} />
        </main>
      </div>
    );
  }

  const nav: NavItem<Tab>[] = [
    { id: "home", label: "ホーム" },
    { id: "library", label: "ライブラリ" },
    { id: "playing", label: "再生中", badge: player.upNextCount || undefined },
    { id: "settings", label: "設定" },
  ];
  return (
    <div className="kit-root">
      {tab === "library" && "id" in view ? null : <AppBar title="音楽" />}
      <main className="kit-main ongaku-main">
        {tab === "home" ? <HomeScreen data={data} player={player} /> : null}
        {tab === "library" ? <LibraryScreen data={data} player={player} view={view} onView={setView} /> : null}
        {tab === "playing" ? <NowPlaying data={data} player={player} /> : null}
        {tab === "settings" ? <SettingsScreen data={data} /> : null}
      </main>
      {tab !== "playing" && player.current ? <MiniPlayer player={player} onOpen={() => setTab("playing")} /> : null}
      <BottomNav items={nav} current={tab} onSelect={setTab} label="画面の切り替え" />
    </div>
  );
}

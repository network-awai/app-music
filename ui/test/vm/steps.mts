// Main flows of this app for the Awai OS VM walkthrough (test/vm/walkthrough.mts).
export type Step = { name: string; shot?: string; timeoutMs?: number; pick?: "first" | "last"; front?: string } & (
  | { tap: string | RegExp }
  | { see: string | RegExp }
  | { text: string }
  | { key: number }
  | { swipe: "up" | "down" }
  | { intent: { objectType: string; primaryKey: string; draft?: Record<string, string | number | boolean> } }
  | { wait: number }
);

export const APP = { wamei: "ongaku", packageId: "network.awai.ongaku", ready: "はじめに許可してください" } as const;

export const STEPS: Step[] = [
  { name: "first run asks for the two permissions", see: "音を出す", shot: "permissions" },
  { name: "allow sound output (grant-library-access audio-output)", tap: "許可する", pick: "last" },
  { name: "allow reading the library (grant-library-access library-read)", tap: "許可する" },
  { name: "home, empty library", see: "ライブラリは空です", shot: "home-empty" },
  { name: "synthetic sample data", tap: "例の曲を入れて試す" },
  { name: "home with liked tracks (likedTracks)", see: "高く評価した曲", timeoutMs: 30000, wait: 1500, shot: "home" },
  { name: "play the liked tracks (start-playback-session, enqueue-track)", tap: "すべて再生", wait: 1500, shot: "mini-player" },
  { name: "now playing and the queue (upNext)", tap: /^再生中/, pick: "last", wait: 1200, shot: "now-playing" },
  { name: "next track (update-playback, remove-from-queue)", tap: "次の曲", wait: 1200, shot: "next" },
  { name: "library, playlists", tap: /^ライブラリ/, pick: "last", shot: "library" },
  { name: "open a playlist (playlistTracks)", tap: /^通勤のとき/, wait: 1200, shot: "playlist" },
  { name: "make it public: consent step (owner-only)", tap: "公開", shot: "publish-consent" },
  { name: "consent to this one operation", tap: "内容を確かめ、この1回に同意します" },
  { name: "understand it cannot be undone", tap: "送ったあとは取り消せないことを理解しました" },
  { name: "record the publication (set-playlist-visibility)", tap: "同意して進める", wait: 1500, shot: "published" },
  { name: "back to the library", tap: "戻る" },
  { name: "albums", tap: "アルバム" , wait: 800, shot: "albums" },
  { name: "open an album (albumTracks)", tap: /^青い港/, wait: 1200, shot: "album" },
  { name: "settings and permissions", tap: /^設定/, pick: "last", wait: 800, shot: "settings" },
  { name: "leave the app", key: 3 },
  { name: "another Awai app opens a playlist (OPEN_OBJECT)", intent: { objectType: "Playlist", primaryKey: "playlist-sample-tsukin" } },
  { name: "the playlist opens from the intent", see: "通勤のとき", timeoutMs: 20000, wait: 1200, shot: "opened-from-intent" },
];

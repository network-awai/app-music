import { describe, expect, it } from "vitest";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderOngaku } from "./helpers.js";
import { createTestHost } from "../../src/awai-osdk/host.js";

const toast = () => document.querySelector(".kit-toast")?.textContent ?? "";
const nav = (name: RegExp | string) => screen.getByRole("link", { name });
type User = ReturnType<typeof userEvent.setup>;

// Library reading last: once it is allowed the first-run screen gives way to the app.
async function grant(user: User, which: Array<"ライブラリを読む" | "音を出す"> = ["音を出す", "ライブラリを読む"]) {
  for (const w of which) {
    const row = (await screen.findByText(w)).closest("li")!;
    await user.click(within(row as HTMLElement).getByRole("button", { name: "許可する" }));
    await waitFor(() => expect(toast()).toBe(`「${w}」を許可しました。`));
  }
}
async function ready(opts: Parameters<typeof renderOngaku>[0] = {}, which?: Parameters<typeof grant>[1]) {
  const r = renderOngaku(opts);
  const user = userEvent.setup();
  await screen.findByRole("heading", { name: "はじめに許可してください" });
  await grant(user, which);
  await user.click(await screen.findByRole("button", { name: "例の曲を入れて試す" }));
  await waitFor(() => expect(r.engine.view.list("Like").length === 2 ? "done" : toast()).toBe("done"));
  return { ...r, user };
}
async function likedList() {
  const liked = await screen.findByRole("region", { name: "高く評価した曲" });
  await waitFor(() => expect(within(liked).getAllByRole("button", { name: /を再生$/ })).toHaveLength(2));
  return liked;
}
async function openPlaylist(user: User, name: string) {
  await user.click(nav("ライブラリ"));
  await user.click(await screen.findByRole("button", { name: new RegExp(`^${name}`) }));
  return screen.findByRole("heading", { name, level: 1 });
}

describe("Ongaku on the on-device OSDK runtime", () => {
  it("asks for both permissions first, then fills the library and lists liked tracks (grant-library-access, likedTracks)", async () => {
    const r = await ready();
    expect(r.engine.view.list("LibraryGrant").map((g) => g.capability).sort()).toEqual(["audio-output", "library-read"]);
    expect(r.engine.view.list("Track")).toHaveLength(9);
    const liked = await screen.findByRole("region", { name: "高く評価した曲" });
    await waitFor(() => expect(within(liked).getAllByRole("button", { name: /を再生$/ })).toHaveLength(2));
  });

  it("plays a playlist, skips, reorders and trims the queue, stops and deletes the finished session (playlistTracks, upNext)", async () => {
    const r = await ready();
    await openPlaylist(r.user, "通勤のとき");
    await waitFor(() => expect(screen.getAllByRole("button", { name: /を再生$/ })).toHaveLength(4));
    await r.user.click(screen.getByRole("button", { name: "再生" }));
    await waitFor(() => expect(r.engine.view.list("QueueItem")).toHaveLength(3));
    expect(r.engine.view.list("PlaybackSession")[0]).toMatchObject({ state: "playing", currentTrackId: "track-sample-asa-1" });
    await r.user.click(nav(/^再生中/));
    const queue = await screen.findByRole("region", { name: /次に再生/ });
    await waitFor(() => expect(within(queue).getAllByRole("listitem")).toHaveLength(3));
    await r.user.click(screen.getByRole("button", { name: "「小さな川」を上へ" }));
    await waitFor(() => expect(within(queue).getAllByRole("listitem")[1]).toHaveTextContent("小さな川"));
    await r.user.click(screen.getByRole("button", { name: "「灯台まで」を外す" }));
    await waitFor(() => expect(r.engine.view.list("QueueItem")).toHaveLength(2));
    await r.user.click(screen.getByRole("button", { name: "一時停止" }));
    await waitFor(() => expect(r.engine.view.list("PlaybackSession")[0]!.state).toBe("paused"));
    await r.user.click(screen.getByRole("button", { name: "次の曲" }));
    await waitFor(() => expect(r.engine.view.list("PlaybackSession")[0]!.currentTrackId).toBe("track-sample-komore-1"));
    await r.user.click(screen.getByRole("button", { name: "再生を止める" }));
    await waitFor(() => expect(r.engine.view.list("PlaybackSession")[0]!.state).toBe("stopped"));
    const past = await screen.findByRole("region", { name: "終わった再生" });
    await r.user.click(within(past).getByRole("button", { name: "削除" }));
    await waitFor(() => expect(r.engine.view.list("PlaybackSession")).toHaveLength(0));
    expect(r.engine.view.list("QueueItem")).toHaveLength(0);
  });

  it("counts a play of 30 seconds or more, shows it under recently played and removes it from the history (record-play, recentlyPlayed)", async () => {
    const r = await ready();
    const liked = await likedList();
    await r.user.click(within(liked).getByRole("button", { name: "すべて再生" }));
    await waitFor(() => expect(r.engine.view.list("PlaybackSession")).toHaveLength(1));
    await r.user.click(nav(/^再生中/));
    await r.user.click(await screen.findByRole("button", { name: "一時停止" }));
    await waitFor(() => expect(r.engine.view.list("PlaybackSession")[0]!.state).toBe("paused"));
    fireEvent.change(screen.getByRole("slider", { name: "再生位置" }), { target: { value: "60000" } });
    await waitFor(() => expect(r.engine.view.list("PlaybackSession")[0]!.positionMs).toBe(60000));
    await r.user.click(screen.getByRole("button", { name: "次の曲" }));
    await waitFor(() => expect(r.engine.view.list("PlayHistoryEntry")).toHaveLength(1));
    await r.user.click(nav("ホーム"));
    const recent = await screen.findByRole("region", { name: "最近聴いた曲" });
    await waitFor(() => expect(within(recent).getByRole("button", { name: "「汽笛のあと」を再生" })).toBeInTheDocument());
    await r.user.click(await screen.findByRole("button", { name: /の「汽笛のあと」を記録から消す$/ }));
    await waitFor(() => expect(r.engine.view.list("PlayHistoryEntry")).toHaveLength(0));
  });

  it("rates a track, changes and removes the rating (rate-track, change-rating, remove-rating)", async () => {
    const r = await ready();
    await openPlaylist(r.user, "通勤のとき");
    const up = await screen.findByRole("button", { name: "「朝の散歩」を高く評価" });
    await r.user.click(up);
    await waitFor(() => expect(up).toHaveAttribute("aria-pressed", "true"));
    const down = screen.getByRole("button", { name: "「朝の散歩」を低く評価" });
    await r.user.click(down);
    await waitFor(() => expect(down).toHaveAttribute("aria-pressed", "true"));
    expect(r.engine.view.list("Like").find((l) => l.trackId === "track-sample-asa-1")?.rating).toBe("dislike");
    await r.user.click(down);
    await waitFor(() => expect(r.engine.view.list("Like").some((l) => l.trackId === "track-sample-asa-1")).toBe(false));
  });

  it("makes a playlist, adds and orders tracks, publishes it only after consent, empties and deletes it", async () => {
    const r = await ready();
    await r.user.click(nav("ライブラリ"));
    await r.user.click(await screen.findByRole("button", { name: "＋ 新しいプレイリスト" }));
    const dlg = await screen.findByRole("dialog", { name: "新しいプレイリスト" });
    await r.user.type(within(dlg).getByLabelText("名前"), "夜");
    await r.user.click(within(dlg).getByRole("button", { name: "作る" }));
    await screen.findByRole("heading", { name: "夜", level: 1 });
    await r.user.click(screen.getByRole("button", { name: "名前と説明を直す" }));
    const ed = await screen.findByRole("dialog", { name: "プレイリストを直す" });
    await r.user.type(within(ed).getByLabelText("説明"), "寝る前に");
    await r.user.click(within(ed).getByRole("button", { name: "保存" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    const id = r.engine.view.list("Playlist").find((p) => p.name === "夜")!.playlistId as string;
    // Add two tracks from the album screen.
    await r.user.click(screen.getByRole("button", { name: "戻る" }));
    await r.user.click(screen.getByRole("button", { name: "アルバム" }));
    await r.user.click(await screen.findByRole("button", { name: /^青い港/ }));
    for (const t of ["夜の桟橋", "しおかぜ"]) {
      const more = await screen.findByRole("button", { name: `「${t}」のその他の操作` });
      await r.user.click(more);
      await r.user.click(within(more.closest("li")!).getByRole("button", { name: "プレイリストに追加" }));
      await r.user.click(within(await screen.findByRole("dialog")).getByRole("button", { name: /^夜（/ }));
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    }
    expect(r.engine.view.list("PlaylistEntry").filter((e) => e.playlistId === id)).toHaveLength(2);
    await r.user.click(screen.getByRole("button", { name: "戻る" }));
    await r.user.click(screen.getByRole("button", { name: "プレイリスト" }));
    await r.user.click(await screen.findByRole("button", { name: /^夜/ }));
    const more = await screen.findByRole("button", { name: "「しおかぜ」のその他の操作" });
    await r.user.click(more);
    await r.user.click(within(more.closest("li")!).getByRole("button", { name: "下へ" }));
    await waitFor(() => expect(screen.getAllByRole("button", { name: /を再生$/ })[0]).toHaveAccessibleName("「夜の桟橋」を再生"));
    // Public is an irreversible send to third parties: owner-only consent.
    await r.user.click(screen.getByRole("button", { name: "公開" }));
    const consent = await screen.findByRole("dialog", { name: "プレイリストの公開" });
    const go = within(consent).getByRole("button", { name: "同意して進める" });
    expect(go).toBeDisabled();
    for (const box of within(consent).getAllByRole("checkbox")) await r.user.click(box);
    await r.user.click(go);
    await waitFor(() => expect(r.engine.view.get("Playlist", id)).toMatchObject({ visibility: "public", consentScope: "owner-only" }));
    expect(String(r.engine.view.get("Playlist", id)!.consentRecordDigest)).toMatch(/^[0-9a-f]{64}$/);
    await waitFor(() => expect(screen.getByRole("button", { name: "公開" })).toHaveAttribute("aria-pressed", "true"));
    await r.user.click(screen.getByRole("button", { name: "自分だけ" }));
    await waitFor(() => expect(r.engine.view.get("Playlist", id)!.visibility).toBe("private"));
    expect(screen.getByRole("button", { name: "プレイリストを削除" })).toBeDisabled();
    for (const t of ["夜の桟橋", "しおかぜ"]) {
      const m = screen.getByRole("button", { name: `「${t}」のその他の操作` });
      if (m.getAttribute("aria-expanded") !== "true") await r.user.click(m);
      await r.user.click(within(m.closest("li")!).getByRole("button", { name: "プレイリストから外す" }));
      await waitFor(() => expect(screen.queryByRole("button", { name: `「${t}」を再生` })).toBeNull());
    }
    await r.user.click(screen.getByRole("button", { name: "プレイリストを削除" }));
    await waitFor(() => expect(r.engine.view.get("Playlist", id)).toBeUndefined());
  });

  it("registers an artist, an album and a track, edits them, blocks and restores playback, then removes them (catalog actions, albumTracks)", async () => {
    const r = await ready();
    await r.user.click(nav("ライブラリ"));
    await r.user.click(screen.getByRole("button", { name: "アーティスト" }));
    await r.user.click(screen.getByRole("button", { name: "＋ アーティストを登録" }));
    let dlg = await screen.findByRole("dialog", { name: "アーティストを登録" });
    await r.user.type(within(dlg).getByLabelText("名前"), "雨の窓");
    await r.user.click(within(dlg).getByRole("button", { name: "保存" }));
    await screen.findByRole("heading", { name: "雨の窓", level: 1 }, { timeout: 5000 });
    await r.user.click(screen.getByRole("button", { name: "アーティストを直す" }));
    dlg = await screen.findByRole("dialog", { name: "アーティストを直す" });
    await r.user.clear(within(dlg).getByLabelText("並べるときの読み（ひらがな）"));
    await r.user.type(within(dlg).getByLabelText("並べるときの読み（ひらがな）"), "あめのまど");
    await r.user.click(within(dlg).getByRole("button", { name: "保存" }));
    await waitFor(() => expect(r.engine.view.list("Artist").find((a) => a.name === "雨の窓")?.sortName).toBe("あめのまど"));
    await r.user.click(screen.getByRole("button", { name: "＋ アルバムを登録" }));
    dlg = await screen.findByRole("dialog", { name: "アルバムを登録" });
    await r.user.type(within(dlg).getByLabelText("タイトル"), "しずく");
    expect([document.activeElement?.tagName, (within(dlg).getByLabelText("タイトル") as HTMLInputElement).value]).toEqual(["INPUT", "しずく"]);
    await r.user.selectOptions(within(dlg).getByLabelText("種類"), "シングル");
    await r.user.click(within(dlg).getByRole("button", { name: "保存" }));
    await waitFor(() => expect(toast()).toBe("アルバムを登録しました。"));
    await screen.findByRole("heading", { name: "しずく", level: 1 }, { timeout: 5000 });
    await r.user.click(screen.getByRole("button", { name: "＋ 曲を追加" }));
    dlg = await screen.findByRole("dialog", { name: "曲を追加" });
    await r.user.type(within(dlg).getByLabelText("曲名"), "しずく");
    await r.user.type(within(dlg).getByLabelText("長さ（分）"), "3");
    await r.user.click(within(dlg).getByRole("button", { name: "保存" }));
    await screen.findByRole("button", { name: "「しずく」を再生" });
    await r.user.click(screen.getByRole("button", { name: "「しずく」のその他の操作" }));
    await r.user.click(screen.getByRole("button", { name: "曲を直す" }));
    dlg = await screen.findByRole("dialog", { name: "曲を直す" });
    await r.user.type(within(dlg).getByLabelText("曲名"), "（短く）");
    await r.user.click(within(dlg).getByRole("button", { name: "保存" }));
    await screen.findByRole("button", { name: "「しずく（短く）」を再生" });
    await r.user.click(screen.getByRole("button", { name: "再生しない設定にする" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "「しずく（短く）」を再生" })).toBeDisabled());
    await r.user.click(screen.getByRole("button", { name: "再生できるようにする" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "「しずく（短く）」を再生" })).toBeEnabled());
    await r.user.click(screen.getByRole("button", { name: "アルバムを直す" }));
    dlg = await screen.findByRole("dialog", { name: "アルバムを直す" });
    await r.user.clear(within(dlg).getByLabelText("発売年"));
    await r.user.type(within(dlg).getByLabelText("発売年"), "2020");
    await r.user.click(within(dlg).getByRole("button", { name: "保存" }));
    await waitFor(() => expect(r.engine.view.list("Album").find((a) => a.title === "しずく")?.releaseYear).toBe(2020));
    await r.user.click(screen.getByRole("button", { name: "曲を削除" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "アルバムを削除" })).toBeEnabled());
    await r.user.click(screen.getByRole("button", { name: "アルバムを削除" }));
    await r.user.click(await screen.findByRole("button", { name: "アーティスト" }));
    await r.user.click(await screen.findByRole("button", { name: /^雨の窓/ }));
    await r.user.click(await screen.findByRole("button", { name: "アーティストを削除" }));
    await waitFor(() => expect(r.engine.view.list("Artist").some((a) => a.name === "雨の窓")).toBe(false));
  });

  it("refuses to play without the sound permission, and revoking it is recorded and deletable (revoke-library-grant, delete-library-grant)", async () => {
    const r = await ready({}, ["ライブラリを読む"]);
    const liked = await likedList();
    await r.user.click(within(liked).getByRole("button", { name: "すべて再生" }));
    await waitFor(() => expect(toast()).toContain("音を出す許可がありません"));
    expect(r.engine.view.list("PlaybackSession")).toHaveLength(0);
    await r.user.click(nav("設定"));
    const row = screen.getByText("ライブラリを読む").closest("li") as HTMLElement;
    await r.user.click(within(row).getByRole("button", { name: "取り消す" }));
    await r.user.click(await screen.findByRole("button", { name: "ライブラリを読むの取り消しの記録を削除" }));
    await waitFor(() => expect(r.engine.view.list("LibraryGrant")).toHaveLength(0));
    await r.user.click(nav("ホーム"));
    await screen.findByRole("heading", { name: "はじめに許可してください" });
  });

  it("opens a playlist another Awai app asked for (OPEN_OBJECT)", async () => {
    const base = createTestHost();
    let pending: { objectType: string; primaryKey: string } | null = null;
    const host = Object.assign(base, {
      async takeIncoming() {
        const r = pending;
        pending = null;
        return r;
      },
    });
    await ready({ host });
    pending = { objectType: "Playlist", primaryKey: "playlist-sample-tsukin" };
    document.dispatchEvent(new Event("visibilitychange"));
    await screen.findByRole("heading", { name: "通勤のとき", level: 1 });
  });
});

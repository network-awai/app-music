// Synthetic sample data (made-up artists and songs, no real people), applied through the same OSDK
// actions as the screens. Registering needs the library-read permission first.
import { addToPlaylist, addTrack, catalogAlbum, createPlaylist, rateTrack, registerArtist } from "@ongaku/osdk";

export type SeedStep = readonly [definition: unknown, params: Record<string, unknown>];
export const SAMPLE_ARTIST_ID = "artist-sample-minato";

export function sampleSteps(me: string, now = new Date()): SeedStep[] {
  const t = now.toISOString();
  const s: SeedStep[] = [];
  const artist = (artistId: string, name: string, sortName: string) => s.push([registerArtist, { artistId, name, sortName, createdAt: t }]);
  const album = (albumId: string, artistId: string, title: string, kind: string, releaseYear: number) => s.push([catalogAlbum, { albumId, artistId, title, kind, releaseYear, totalDiscs: 1, createdAt: t }]);
  const tracks = (albumId: string, artistId: string, list: Array<[string, number]>) =>
    list.forEach(([title, sec], i) => s.push([addTrack, { trackId: `${albumId.replace("album", "track")}-${i + 1}`, albumId, artistId, title, discNumber: 1, trackNumber: i + 1, durationMs: sec * 1000, createdAt: t }]));
  artist(SAMPLE_ARTIST_ID, "みなと楽団", "みなとがくだん");
  artist("artist-sample-mori", "森の時計", "もりのとけい");
  album("album-sample-aoi", SAMPLE_ARTIST_ID, "青い港", "album", 2021);
  tracks("album-sample-aoi", SAMPLE_ARTIST_ID, [["汽笛のあと", 214], ["灯台まで", 187], ["しおかぜ", 243], ["夜の桟橋", 265]]);
  album("album-sample-asa", SAMPLE_ARTIST_ID, "朝の散歩", "single", 2023);
  tracks("album-sample-asa", SAMPLE_ARTIST_ID, [["朝の散歩", 198], ["朝の散歩（ピアノ）", 176]]);
  album("album-sample-komore", "artist-sample-mori", "木もれ日", "ep", 2024);
  tracks("album-sample-komore", "artist-sample-mori", [["木もれ日", 225], ["小さな川", 201], ["帰り道", 238]]);
  s.push([createPlaylist, { playlistId: "playlist-sample-tsukin", ownerHandle: me, name: "通勤のとき", description: "朝に聴きたい曲", visibility: "private", createdAt: t }]);
  ["track-sample-asa-1", "track-sample-komore-1", "track-sample-aoi-2", "track-sample-komore-2"].forEach((trackId, position) =>
    s.push([addToPlaylist, { entryId: `entry-sample-${position}`, playlistId: "playlist-sample-tsukin", trackId, position, addedAt: t }]),
  );
  s.push([rateTrack, { likeId: "like-sample-1", ownerHandle: me, trackId: "track-sample-aoi-1", rating: "like", createdAt: t }]);
  s.push([rateTrack, { likeId: "like-sample-2", ownerHandle: me, trackId: "track-sample-komore-1", rating: "like", createdAt: t }]);
  return s;
}

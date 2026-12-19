# app-ongaku

**Music, on the app's own Palantir OSDK and Kotoba OaC.** A track library, in
album order.

Design: [ADR-2608035000](https://github.com/com-junkawasaki/root/blob/main/90-docs/adr/2608035000-app-standard-application-suite-on-a-shared-catalog-kernel.edn).

## Two capabilities

`media/library` reads what is in the library; `audio/playback` drives the
output device. A player that only plays should not be able to enumerate
someone's library, and a browser that never plays should not hold the audio
device. `source/playback-denied` is the state where every track is visible and
none can be played — a different grant from the one that made the list appear.

## Album order is not alphabetical order

**Disc number multiplies through the track number.** Sorting by track number
alone interleaves disc 2 track 1 with disc 1 track 1, silently shuffling every
multi-disc album. `sequenceKey(disc, trackNo)` in `osdk/domain-rules.mts`
returns `1000 * disc + trackNo`, so the shared kernel needs no special case.

**A compilation files under its album-artist.** Each track on a compilation has
its own artist; sorting by that scatters one album across the whole library —
the most-reported music-library bug there is. The track artist is kept, not
discarded, and shown as a per-row badge.

## Test

```sh
pnpm --dir ui run typecheck
pnpm --dir ui test
pnpm --dir ui run build
pnpm --dir osdk run check
```

## Ontology (OSDK)

`osdk/ontology.mts` is the user ontology, measured against YouTube Music: `Track`, `Album`,
`Artist`, `Playlist` + `PlaylistEntry`, `PlaybackSession`, `QueueItem` (Up next),
`PlayHistoryEntry` (history), `Like` (thumbs up / down) and `LibraryGrant`, which keeps the
two-capability split (`library-read` lists the library, `audio-output` plays it). Every type
has create / change / delete actions with validation rules in `osdk/domain-rules.mts`; making a
playlist unlisted or public is gated by the KOTOBA-164 consent rule. Functions
(`playlistTracks`, `recentlyPlayed`, `likedTracks`, `upNext`, `albumTracks`) are in
`osdk/functions.mts`. Fixtures are synthetic and PII-free.

```sh
pnpm --dir osdk install
pnpm --dir osdk run generate-sdk   # after editing ontology.mts
pnpm --dir osdk run check          # drift checks, typecheck, action and Function tests
```

design-quality: 100.00 on library / compilation / awaiting-grant (2026-08-03).

<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-ongaku — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-ongaku-v1`
- **Display Name**: Ongaku Music Library
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ongakuMusicLibraryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ongakuMusicLibraryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Artist` (PK: `artistId`) — A performing or recording artist; compilations file under the album artist.
- `Album` (PK: `albumId`) — A release (album, single, EP or compilation) by its album artist.
- `Track` (PK: `trackId`) — An individual audio track belonging to an album, ordered by disc and track number.
- `Playlist` (PK: `playlistId`) — A user-curated collection of tracks with configurable visibility.
- `PlaybackSession` (PK: `sessionId`) — An active or historical playback session driving the audio output device.
- `LibraryGrant` (PK: `grantId`) — An access grant controlling either library-read or audio-output capability.

import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objArtist = defineObject({
  apiName: "Artist",
  displayName: "Artist",
  pluralDisplayName: "Artists",
  description: "A performing or recording artist; compilations file under the album artist.",
  primaryKeyPropertyApiName: "artistId",
  titlePropertyApiName: "artistId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artistId: str(),
    name: str(),
    sortName: str(),
    statusLabel: str(),
    grantId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAlbum = defineObject({
  apiName: "Album",
  displayName: "Album",
  pluralDisplayName: "Albums",
  description: "A release (album, single, EP or compilation) by its album artist.",
  primaryKeyPropertyApiName: "albumId",
  titlePropertyApiName: "albumId",
  implementsInterfaces: interfaceMapping,
  properties: {
    albumId: str(),
    artistId: str(),
    title: str(),
    kind: str(),
    releaseYear: int(),
    totalTracks: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrack = defineObject({
  apiName: "Track",
  displayName: "Track",
  pluralDisplayName: "Tracks",
  description: "An individual audio track belonging to an album, ordered by disc and track number.",
  primaryKeyPropertyApiName: "trackId",
  titlePropertyApiName: "trackId",
  implementsInterfaces: interfaceMapping,
  properties: {
    trackId: str(),
    albumId: str(),
    title: str(),
    discNumber: int(),
    trackNumber: int(),
    sequenceKey: int(),
    durationSeconds: int(),
    playlistId: str(),
    sessionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlaylist = defineObject({
  apiName: "Playlist",
  displayName: "Playlist",
  pluralDisplayName: "Playlists",
  description: "A user-curated collection of tracks with configurable visibility.",
  primaryKeyPropertyApiName: "playlistId",
  titlePropertyApiName: "playlistId",
  implementsInterfaces: interfaceMapping,
  properties: {
    playlistId: str(),
    name: str(),
    visibility: str(),
    trackCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlaybackSession = defineObject({
  apiName: "PlaybackSession",
  displayName: "Playback Session",
  pluralDisplayName: "Playback Sessions",
  description: "An active or historical playback session driving the audio output device.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    state: str(),
    currentTrackId: str(),
    startedAt: ts(),
    endedAt: ts(),
    totalPlayCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLibraryGrant = defineObject({
  apiName: "LibraryGrant",
  displayName: "Library Grant",
  pluralDisplayName: "Library Grants",
  description: "An access grant controlling either library-read or audio-output capability.",
  primaryKeyPropertyApiName: "grantId",
  titlePropertyApiName: "grantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    grantId: str(),
    capability: str(),
    grantedTo: str(),
    grantedBy: str(),
    isActive: bool(),
    revokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkArtistAlbums = defineLink({
  apiName: "artistAlbums",
  one: {
    object: objArtist,
    metadata: {
      apiName: "albums",
      displayName: "albums",
      pluralDisplayName: "albums",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAlbum,
    metadata: {
      apiName: "artist",
      displayName: "artist",
      pluralDisplayName: "artist",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artistId",
});

export const linkAlbumTracks = defineLink({
  apiName: "albumTracks",
  one: {
    object: objAlbum,
    metadata: {
      apiName: "tracks",
      displayName: "tracks",
      pluralDisplayName: "tracks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrack,
    metadata: {
      apiName: "album",
      displayName: "album",
      pluralDisplayName: "album",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "albumId",
});

export const linkPlaylistEntries = defineLink({
  apiName: "playlistEntries",
  one: {
    object: objPlaylist,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrack,
    metadata: {
      apiName: "playlist",
      displayName: "playlist",
      pluralDisplayName: "playlist",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "playlistId",
});

export const linkSessionPlayback = defineLink({
  apiName: "sessionPlayback",
  one: {
    object: objPlaybackSession,
    metadata: {
      apiName: "playedTracks",
      displayName: "playedTracks",
      pluralDisplayName: "playedTracks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrack,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkGrantLibraryAccess = defineLink({
  apiName: "grantLibraryAccess",
  one: {
    object: objLibraryGrant,
    metadata: {
      apiName: "grantedArtists",
      displayName: "grantedArtists",
      pluralDisplayName: "grantedArtists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArtist,
    metadata: {
      apiName: "grant",
      displayName: "grant",
      pluralDisplayName: "grant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "grantId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ongakuMusicLibraryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ongakuMusicLibraryGovernedRecords",
      displayName: "ongakuMusicLibraryGovernedRecords",
      pluralDisplayName: "ongakuMusicLibraryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArtist,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ongakuMusicLibraryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ongakuMusicLibraryDomainItems",
      displayName: "ongakuMusicLibraryDomainItems",
      pluralDisplayName: "ongakuMusicLibraryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArtist,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterArtist = defineCreateObjectAction({
  objectType: objArtist,
  apiName: "register-artist",
  displayName: "Register Artist",
  description: "Create a new artist record in the library catalog.",
  status: "active",
  parameterConfiguration: {
    artistId: reqStr(),
    name: reqStr(),
    sortName: reqStr(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogAlbum = defineCreateObjectAction({
  objectType: objAlbum,
  apiName: "catalog-album",
  displayName: "Catalog Album",
  description: "Add a new album release to the library under its album artist.",
  status: "active",
  parameterConfiguration: {
    albumId: reqStr(),
    artistId: reqStr(),
    title: reqStr(),
    kind: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreatePlaylist = defineCreateObjectAction({
  objectType: objPlaylist,
  apiName: "create-playlist",
  displayName: "Create Playlist",
  description: "Create a new playlist with the specified name and visibility.",
  status: "active",
  parameterConfiguration: {
    playlistId: reqStr(),
    name: reqStr(),
    visibility: reqStr(),
    trackCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartPlaybackSession = defineCreateObjectAction({
  objectType: objPlaybackSession,
  apiName: "start-playback-session",
  displayName: "Start Playback Session",
  description: "Begin a new playback session requiring an active audio-output grant.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    state: reqStr(),
    currentTrackId: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantLibraryAccess = defineCreateObjectAction({
  objectType: objLibraryGrant,
  apiName: "grant-library-access",
  displayName: "Grant Library Access",
  description: "Issue a library-read or audio-output capability grant to a principal.",
  status: "active",
  parameterConfiguration: {
    grantId: reqStr(),
    capability: reqStr(),
    grantedTo: reqStr(),
    grantedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeLibraryGrant = defineCreateObjectAction({
  objectType: objLibraryGrant,
  apiName: "revoke-library-grant",
  displayName: "Revoke Library Grant",
  description: "Revoke an active library access grant, setting revokedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    grantId: reqStr(),
    capability: reqStr(),
    grantedTo: reqStr(),
    grantedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

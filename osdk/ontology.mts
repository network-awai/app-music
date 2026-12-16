import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-ongaku under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAlbum = defineObject({
  apiName: "Album",
  displayName: "Album",
  pluralDisplayName: "Albums",
  description: "A release in the library, ordered by artist then album title then sequence-key.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    releaseYear: int(),
    isCompilation: bool(),
    totalDiscs: int(),
    catalogedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArtist = defineObject({
  apiName: "Artist",
  displayName: "Artist",
  pluralDisplayName: "Artists",
  description: "A performing or recording artist; compilations file under the album-artist.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    sortName: str(),
    isAlbumArtist: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrack = defineObject({
  apiName: "Track",
  displayName: "Track",
  pluralDisplayName: "Tracks",
  description: "A single track within an album, ordered by sequence-key = (* 1000 disc) + track.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    discNumber: int(),
    trackNumber: int(),
    sequenceKey: int(),
    durationSeconds: dbl(),
    playbackDenied: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlaybackSession = defineObject({
  apiName: "PlaybackSession",
  displayName: "Playback Session",
  pluralDisplayName: "Playback Sessions",
  description: "An active or historical audio output session driving the device.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    endedAt: ts(),
    isActive: bool(),
    outputDevice: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLibraryGrant = defineObject({
  apiName: "LibraryGrant",
  displayName: "Library Grant",
  pluralDisplayName: "Library Grants",
  description: "A permission grant governing whether library enumeration or audio playback is allowed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantsLibraryRead: bool(),
    grantsPlayback: bool(),
    grantedAt: ts(),
    revokedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAlbumContainsTracks = defineLink({
  apiName: "albumContainsTracks",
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
  manyForeignKeyProperty: "entityId",
});

export const linkAlbumFiledUnderArtist = defineLink({
  apiName: "albumFiledUnderArtist",
  one: {
    object: objAlbum,
    metadata: {
      apiName: "albums",
      displayName: "albums",
      pluralDisplayName: "albums",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArtist,
    metadata: {
      apiName: "artist",
      displayName: "artist",
      pluralDisplayName: "artist",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrackPlayedInSession = defineLink({
  apiName: "trackPlayedInSession",
  one: {
    object: objTrack,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlaybackSession,
    metadata: {
      apiName: "track",
      displayName: "track",
      pluralDisplayName: "track",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionCoveredByGrant = defineLink({
  apiName: "sessionCoveredByGrant",
  one: {
    object: objPlaybackSession,
    metadata: {
      apiName: "grants",
      displayName: "grants",
      pluralDisplayName: "grants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLibraryGrant,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCatalogAlbum = defineCreateObjectAction({
  objectType: objAlbum,
  apiName: "catalog-album",
  displayName: "Catalog Album",
  description: "Add a new album to the library with its metadata and disc count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    releaseYear: reqInt(),
    isCompilation: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkPlaybackDenied = defineCreateObjectAction({
  objectType: objTrack,
  apiName: "mark-playback-denied",
  displayName: "Mark Playback Denied",
  description: "Set a track to the source/playback-denied state: visible but not playable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    discNumber: reqInt(),
    trackNumber: reqInt(),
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
  description: "Open a new audio output session on the specified device.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    isActive: reqBool(),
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
  description: "Revoke an active grant, preventing further library reads or playback.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantsLibraryRead: reqBool(),
    grantsPlayback: reqBool(),
    grantedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterArtist = defineCreateObjectAction({
  objectType: objArtist,
  apiName: "register-artist",
  displayName: "Register Artist",
  description: "Add a new artist to the library catalog with sort name and album-artist flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    name: reqStr(),
    sortName: reqStr(),
    isAlbumArtist: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

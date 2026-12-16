export const REPO_FULL_NAME = "network-awai/app-ongaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-ongaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appmusiclibrary" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppOngaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Music Library Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a track library on mokuroku, modelling albums, artists, tracks, playback sessions, and the two-capability split between library reading and audio output." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-ongaku-library-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Album": "entityId",
  "Artist": "entityId",
  "Track": "entityId",
  "PlaybackSession": "entityId",
  "LibraryGrant": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "catalog-album": {
    "objectType": "Album",
    "primaryKey": "entityId"
  },
  "mark-playback-denied": {
    "objectType": "Track",
    "primaryKey": "entityId"
  },
  "start-playback-session": {
    "objectType": "PlaybackSession",
    "primaryKey": "entityId"
  },
  "revoke-library-grant": {
    "objectType": "LibraryGrant",
    "primaryKey": "entityId"
  },
  "register-artist": {
    "objectType": "Artist",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

export const REPO_FULL_NAME = "network-awai/app-ongaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-ongaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appmusiclibrary" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppOngaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ongaku Music Ontology" as const;
export const ONTOLOGY_SUMMARY = "User ontology for Ongaku (tracks, albums, artists, playlists, playback, queue, history, likes and library grants), measured against YouTube Music." as const;
export const SDK_PACKAGE_NAME = "@itonami/app-ongaku-library-osdk/1" as const;
export const REPO_META_NAMESPACE = "network.awai.appmusiclibrary.repo-meta" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

/** No repository-management types were in this ontology, so there is no repo-meta file to move them to. */
export const REPO_META_OBJECT_TYPES = [] as const;

/** Ongaku links to no other app's object types. */
export const CROSS_APP_REFERENCES = [] as const;

export const COMPANION_HEADERS = {
  user: {
    name: "network.awai.appmusiclibrary.ontology",
    prefix: "app-ongaku",
    authority: "network-awai/app-ongaku",
    iriBase: "https://awai.network/ns/app-ongaku#",
    asOf: "2026-12-16",
    note: "User data only (YouTube Music parity).",
  },
} as const;

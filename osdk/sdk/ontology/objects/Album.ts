import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Artist } from './Artist.js';
import type { Track } from './Track.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace Album {
  export type PropertyKeys =
    'albumId' | 'artistId' | 'createdAt' | 'kind' | 'releaseYear' | 'title' | 'totalDiscs' | 'updatedAt';

  export interface Links {
    readonly artist: $SingleLinkAccessor<Artist>;
    readonly tracks: Track.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AlbumId'
     */
    readonly albumId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ArtistId'
     */
    readonly artistId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Kind'
     */
    readonly kind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseYear'
     */
    readonly releaseYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalDiscs'
     */
    readonly totalDiscs: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Album, Album.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Album.Props = keyof Album.Props,
  > = $Osdk.Instance<Album, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Album.Props = keyof Album.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Album extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Album';
  primaryKeyApiName: 'albumId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Album.ObjectSet;
    props: Album.Props;
    linksType: Album.Links;
    strictProps: Album.StrictProps;
    requiredProps: 'albumId';
    apiName: 'Album';
    description: 'A release (album, single, EP or compilation) by its album artist.';
    displayName: 'Album';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      artist: $ObjectMetadata.Link<Artist, false>;
      tracks: $ObjectMetadata.Link<Track, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'albumId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AlbumId'
       */
      albumId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtistId'
       */
      artistId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Kind'
       */
      kind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseYear'
       */
      releaseYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalDiscs'
       */
      totalDiscs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.Album';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const Album = {
  type: 'object',
  apiName: 'Album',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'albumId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Album',
  },
} satisfies Album & { internalDoNotUseMetadata: { rid: string } } as Album;

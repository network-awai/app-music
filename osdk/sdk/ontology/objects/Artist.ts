import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Album } from './Album.js';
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

export namespace Artist {
  export type PropertyKeys = 'artistId' | 'createdAt' | 'name' | 'sortName' | 'updatedAt';

  export interface Links {
    readonly albums: Album.ObjectSet;
    readonly tracks: Track.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtistId'
     */
    readonly artistId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Name'
     */
    readonly name: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SortName'
     */
    readonly sortName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Artist, Artist.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Artist.Props = keyof Artist.Props,
  > = $Osdk.Instance<Artist, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Artist.Props = keyof Artist.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Artist extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Artist';
  primaryKeyApiName: 'artistId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Artist.ObjectSet;
    props: Artist.Props;
    linksType: Artist.Links;
    strictProps: Artist.StrictProps;
    requiredProps: 'artistId';
    apiName: 'Artist';
    description: 'A performing or recording artist; compilations file under the album artist.';
    displayName: 'Artist';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      albums: $ObjectMetadata.Link<Album, true>;
      tracks: $ObjectMetadata.Link<Track, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'artistId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtistId'
       */
      artistId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Name'
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SortName'
       */
      sortName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.Artist';
    status: 'ACTIVE';
    titleProperty: 'name';
    type: 'object';
    visibility: undefined;
  };
}

export const Artist = {
  type: 'object',
  apiName: 'Artist',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'artistId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Artist',
  },
} satisfies Artist & { internalDoNotUseMetadata: { rid: string } } as Artist;

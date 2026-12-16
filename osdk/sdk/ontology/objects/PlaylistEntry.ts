import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Playlist } from './Playlist.js';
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

export namespace PlaylistEntry {
  export type PropertyKeys = 'addedAt' | 'entryId' | 'playlistId' | 'position' | 'trackId';

  export interface Links {
    readonly playlist: $SingleLinkAccessor<Playlist>;
    readonly track: $SingleLinkAccessor<Track>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AddedAt'
     */
    readonly addedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PlaylistId'
     */
    readonly playlistId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Position'
     */
    readonly position: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrackId'
     */
    readonly trackId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PlaylistEntry, PlaylistEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlaylistEntry.Props = keyof PlaylistEntry.Props,
  > = $Osdk.Instance<PlaylistEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlaylistEntry.Props = keyof PlaylistEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PlaylistEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PlaylistEntry';
  primaryKeyApiName: 'entryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PlaylistEntry.ObjectSet;
    props: PlaylistEntry.Props;
    linksType: PlaylistEntry.Links;
    strictProps: PlaylistEntry.StrictProps;
    requiredProps: 'entryId';
    apiName: 'PlaylistEntry';
    description: 'One track at one position of a playlist (a track may appear more than once).';
    displayName: 'Playlist Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      playlist: $ObjectMetadata.Link<Playlist, false>;
      track: $ObjectMetadata.Link<Track, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AddedAt'
       */
      addedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlaylistId'
       */
      playlistId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Position'
       */
      position: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrackId'
       */
      trackId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PlaylistEntry';
    status: 'ACTIVE';
    titleProperty: 'entryId';
    type: 'object';
    visibility: undefined;
  };
}

export const PlaylistEntry = {
  type: 'object',
  apiName: 'PlaylistEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PlaylistEntry',
  },
} satisfies PlaylistEntry & { internalDoNotUseMetadata: { rid: string } } as PlaylistEntry;

import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Artist } from './Artist.js';
import type { Album } from './Album.js';
import type { PlaylistEntry } from './PlaylistEntry.js';
import type { QueueItem } from './QueueItem.js';
import type { PlaybackSession } from './PlaybackSession.js';
import type { PlayHistoryEntry } from './PlayHistoryEntry.js';
import type { Like } from './Like.js';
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

export namespace Track {
  export type PropertyKeys =
    | 'albumId'
    | 'artistId'
    | 'createdAt'
    | 'discNumber'
    | 'durationMs'
    | 'playbackState'
    | 'sequenceKey'
    | 'title'
    | 'trackId'
    | 'trackNumber'
    | 'updatedAt';

  export interface Links {
    readonly album: $SingleLinkAccessor<Album>;
    readonly artist: $SingleLinkAccessor<Artist>;
    readonly likes: Like.ObjectSet;
    readonly playlistEntries: PlaylistEntry.ObjectSet;
    readonly plays: PlayHistoryEntry.ObjectSet;
    readonly queueItems: QueueItem.ObjectSet;
    readonly sessionsPlaying: PlaybackSession.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AlbumId'
     */
    readonly albumId: $PropType['string'] | undefined;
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
     *   display name: 'DiscNumber'
     */
    readonly discNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationMs'
     */
    readonly durationMs: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlaybackState'
     */
    readonly playbackState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SequenceKey'
     */
    readonly sequenceKey: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrackId'
     */
    readonly trackId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TrackNumber'
     */
    readonly trackNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Track, Track.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Track.Props = keyof Track.Props,
  > = $Osdk.Instance<Track, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Track.Props = keyof Track.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Track extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Track';
  primaryKeyApiName: 'trackId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Track.ObjectSet;
    props: Track.Props;
    linksType: Track.Links;
    strictProps: Track.StrictProps;
    requiredProps: 'trackId';
    apiName: 'Track';
    description: 'A track on an album, ordered by sequenceKey = 1000 * disc + track. A playback-denied track stays visible but cannot play.';
    displayName: 'Track';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      album: $ObjectMetadata.Link<Album, false>;
      artist: $ObjectMetadata.Link<Artist, false>;
      likes: $ObjectMetadata.Link<Like, true>;
      playlistEntries: $ObjectMetadata.Link<PlaylistEntry, true>;
      plays: $ObjectMetadata.Link<PlayHistoryEntry, true>;
      queueItems: $ObjectMetadata.Link<QueueItem, true>;
      sessionsPlaying: $ObjectMetadata.Link<PlaybackSession, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'trackId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AlbumId'
       */
      albumId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'DiscNumber'
       */
      discNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationMs'
       */
      durationMs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlaybackState'
       */
      playbackState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SequenceKey'
       */
      sequenceKey: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrackId'
       */
      trackId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrackNumber'
       */
      trackNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.Track';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const Track = {
  type: 'object',
  apiName: 'Track',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'trackId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Track',
  },
} satisfies Track & { internalDoNotUseMetadata: { rid: string } } as Track;

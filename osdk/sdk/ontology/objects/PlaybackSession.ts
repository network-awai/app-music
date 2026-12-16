import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { QueueItem } from './QueueItem.js';
import type { Track } from './Track.js';
import type { PlayHistoryEntry } from './PlayHistoryEntry.js';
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

export namespace PlaybackSession {
  export type PropertyKeys =
    | 'currentTrackId'
    | 'deviceHandle'
    | 'endedAt'
    | 'ownerHandle'
    | 'positionMs'
    | 'sessionId'
    | 'startedAt'
    | 'state'
    | 'updatedAt';

  export interface Links {
    readonly currentTrack: $SingleLinkAccessor<Track>;
    readonly plays: PlayHistoryEntry.ObjectSet;
    readonly queue: QueueItem.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CurrentTrackId'
     */
    readonly currentTrackId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceHandle'
     */
    readonly deviceHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndedAt'
     */
    readonly endedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerHandle'
     */
    readonly ownerHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PositionMs'
     */
    readonly positionMs: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'State'
     */
    readonly state: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PlaybackSession, PlaybackSession.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlaybackSession.Props = keyof PlaybackSession.Props,
  > = $Osdk.Instance<PlaybackSession, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlaybackSession.Props = keyof PlaybackSession.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PlaybackSession extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PlaybackSession';
  primaryKeyApiName: 'sessionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PlaybackSession.ObjectSet;
    props: PlaybackSession.Props;
    linksType: PlaybackSession.Links;
    strictProps: PlaybackSession.StrictProps;
    requiredProps: 'sessionId';
    apiName: 'PlaybackSession';
    description: 'Audio output on one device: what plays now, where in the track, and whether it plays, pauses or stopped.';
    displayName: 'Playback Session';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      currentTrack: $ObjectMetadata.Link<Track, false>;
      plays: $ObjectMetadata.Link<PlayHistoryEntry, true>;
      queue: $ObjectMetadata.Link<QueueItem, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sessionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CurrentTrackId'
       */
      currentTrackId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceHandle'
       */
      deviceHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndedAt'
       */
      endedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerHandle'
       */
      ownerHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PositionMs'
       */
      positionMs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'State'
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.PlaybackSession';
    status: 'ACTIVE';
    titleProperty: 'sessionId';
    type: 'object';
    visibility: undefined;
  };
}

export const PlaybackSession = {
  type: 'object',
  apiName: 'PlaybackSession',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sessionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PlaybackSession',
  },
} satisfies PlaybackSession & { internalDoNotUseMetadata: { rid: string } } as PlaybackSession;

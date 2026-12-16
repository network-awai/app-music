import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PlaybackSession } from './PlaybackSession.js';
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

export namespace PlayHistoryEntry {
  export type PropertyKeys = 'ownerHandle' | 'playedAt' | 'playedMs' | 'playId' | 'sessionId' | 'trackId';

  export interface Links {
    readonly session: $SingleLinkAccessor<PlaybackSession>;
    readonly track: $SingleLinkAccessor<Track>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'OwnerHandle'
     */
    readonly ownerHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlayedAt'
     */
    readonly playedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlayedMs'
     */
    readonly playedMs: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlayId'
     */
    readonly playId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrackId'
     */
    readonly trackId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PlayHistoryEntry, PlayHistoryEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlayHistoryEntry.Props = keyof PlayHistoryEntry.Props,
  > = $Osdk.Instance<PlayHistoryEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlayHistoryEntry.Props = keyof PlayHistoryEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PlayHistoryEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PlayHistoryEntry';
  primaryKeyApiName: 'playId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PlayHistoryEntry.ObjectSet;
    props: PlayHistoryEntry.Props;
    linksType: PlayHistoryEntry.Links;
    strictProps: PlayHistoryEntry.StrictProps;
    requiredProps: 'playId';
    apiName: 'PlayHistoryEntry';
    description: 'One play of a track (listening history). Immutable; the user can remove it from history.';
    displayName: 'Play';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      session: $ObjectMetadata.Link<PlaybackSession, false>;
      track: $ObjectMetadata.Link<Track, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'playId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'OwnerHandle'
       */
      ownerHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlayedAt'
       */
      playedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlayedMs'
       */
      playedMs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlayId'
       */
      playId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrackId'
       */
      trackId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PlayHistoryEntry';
    status: 'ACTIVE';
    titleProperty: 'playId';
    type: 'object';
    visibility: undefined;
  };
}

export const PlayHistoryEntry = {
  type: 'object',
  apiName: 'PlayHistoryEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'playId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PlayHistoryEntry',
  },
} satisfies PlayHistoryEntry & { internalDoNotUseMetadata: { rid: string } } as PlayHistoryEntry;

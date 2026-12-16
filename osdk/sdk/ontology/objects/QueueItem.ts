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

export namespace QueueItem {
  export type PropertyKeys = 'addedAt' | 'position' | 'queueItemId' | 'sessionId' | 'source' | 'trackId';

  export interface Links {
    readonly session: $SingleLinkAccessor<PlaybackSession>;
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
     *   display name: 'Position'
     */
    readonly position: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QueueItemId'
     */
    readonly queueItemId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Source'
     */
    readonly source: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrackId'
     */
    readonly trackId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<QueueItem, QueueItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QueueItem.Props = keyof QueueItem.Props,
  > = $Osdk.Instance<QueueItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QueueItem.Props = keyof QueueItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QueueItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QueueItem';
  primaryKeyApiName: 'queueItemId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QueueItem.ObjectSet;
    props: QueueItem.Props;
    linksType: QueueItem.Links;
    strictProps: QueueItem.StrictProps;
    requiredProps: 'queueItemId';
    apiName: 'QueueItem';
    description: "One upcoming track in a session's play queue (Up next), in position order.";
    displayName: 'Queue Item';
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
    primaryKeyApiName: 'queueItemId';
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
       *   display name: 'Position'
       */
      position: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QueueItemId'
       */
      queueItemId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Source'
       */
      source: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrackId'
       */
      trackId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.QueueItem';
    status: 'ACTIVE';
    titleProperty: 'queueItemId';
    type: 'object';
    visibility: undefined;
  };
}

export const QueueItem = {
  type: 'object',
  apiName: 'QueueItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'queueItemId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QueueItem',
  },
} satisfies QueueItem & { internalDoNotUseMetadata: { rid: string } } as QueueItem;

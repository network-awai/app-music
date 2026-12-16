import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace Like {
  export type PropertyKeys = 'createdAt' | 'likeId' | 'ownerHandle' | 'rating' | 'trackId' | 'updatedAt';

  export interface Links {
    readonly track: $SingleLinkAccessor<Track>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LikeId'
     */
    readonly likeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OwnerHandle'
     */
    readonly ownerHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Rating'
     */
    readonly rating: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrackId'
     */
    readonly trackId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Like, Like.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Like.Props = keyof Like.Props,
  > = $Osdk.Instance<Like, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Like.Props = keyof Like.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Like extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Like';
  primaryKeyApiName: 'likeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Like.ObjectSet;
    props: Like.Props;
    linksType: Like.Links;
    strictProps: Like.StrictProps;
    requiredProps: 'likeId';
    apiName: 'Like';
    description: 'Thumbs up or down on a track by one user (one rating per user and track).';
    displayName: 'Like';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      track: $ObjectMetadata.Link<Track, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'likeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LikeId'
       */
      likeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerHandle'
       */
      ownerHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Rating'
       */
      rating: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrackId'
       */
      trackId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.Like';
    status: 'ACTIVE';
    titleProperty: 'likeId';
    type: 'object';
    visibility: undefined;
  };
}

export const Like = {
  type: 'object',
  apiName: 'Like',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'likeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Like',
  },
} satisfies Like & { internalDoNotUseMetadata: { rid: string } } as Like;

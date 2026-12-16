import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PlaylistEntry } from './PlaylistEntry.js';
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

export namespace Playlist {
  export type PropertyKeys =
    | 'actorKind'
    | 'consentExpiresAt'
    | 'consentRecordDigest'
    | 'consentScope'
    | 'createdAt'
    | 'description'
    | 'name'
    | 'ownerConfirmed'
    | 'ownerHandle'
    | 'playlistId'
    | 'updatedAt'
    | 'visibility';

  export interface Links {
    readonly entries: PlaylistEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorKind'
     */
    readonly actorKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentExpiresAt'
     */
    readonly consentExpiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentRecordDigest'
     */
    readonly consentRecordDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentScope'
     */
    readonly consentScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Description'
     */
    readonly description: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Name'
     */
    readonly name: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerConfirmed'
     */
    readonly ownerConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerHandle'
     */
    readonly ownerHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlaylistId'
     */
    readonly playlistId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Visibility'
     */
    readonly visibility: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Playlist, Playlist.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Playlist.Props = keyof Playlist.Props,
  > = $Osdk.Instance<Playlist, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Playlist.Props = keyof Playlist.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Playlist extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Playlist';
  primaryKeyApiName: 'playlistId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Playlist.ObjectSet;
    props: Playlist.Props;
    linksType: Playlist.Links;
    strictProps: Playlist.StrictProps;
    requiredProps: 'playlistId';
    apiName: 'Playlist';
    description: "A user's playlist. Making it unlisted or public is external transmission (KOTOBA-164).";
    displayName: 'Playlist';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      entries: $ObjectMetadata.Link<PlaylistEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'playlistId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorKind'
       */
      actorKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentExpiresAt'
       */
      consentExpiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentRecordDigest'
       */
      consentRecordDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentScope'
       */
      consentScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Description'
       */
      description: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Name'
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerConfirmed'
       */
      ownerConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerHandle'
       */
      ownerHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlaylistId'
       */
      playlistId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Visibility'
       */
      visibility: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Playlist';
    status: 'ACTIVE';
    titleProperty: 'name';
    type: 'object';
    visibility: undefined;
  };
}

export const Playlist = {
  type: 'object',
  apiName: 'Playlist',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'playlistId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Playlist',
  },
} satisfies Playlist & { internalDoNotUseMetadata: { rid: string } } as Playlist;

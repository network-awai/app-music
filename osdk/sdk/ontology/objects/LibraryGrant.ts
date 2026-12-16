import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace LibraryGrant {
  export type PropertyKeys =
    'actorKind' | 'capability' | 'grantedAt' | 'grantId' | 'ownerHandle' | 'revokedAt' | 'state';

  export type Links = {};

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
     *   display name: 'Capability'
     */
    readonly capability: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantedAt'
     */
    readonly grantedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantId'
     */
    readonly grantId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OwnerHandle'
     */
    readonly ownerHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevokedAt'
     */
    readonly revokedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'State'
     */
    readonly state: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LibraryGrant, LibraryGrant.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LibraryGrant.Props = keyof LibraryGrant.Props,
  > = $Osdk.Instance<LibraryGrant, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LibraryGrant.Props = keyof LibraryGrant.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LibraryGrant extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LibraryGrant';
  primaryKeyApiName: 'grantId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LibraryGrant.ObjectSet;
    props: LibraryGrant.Props;
    linksType: LibraryGrant.Links;
    strictProps: LibraryGrant.StrictProps;
    requiredProps: 'grantId';
    apiName: 'LibraryGrant';
    description: 'Grants one capability: `library-read` (list the library) or `audio-output` (play). Revoked grants stop the capability at once.';
    displayName: 'Library Grant';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {};
    pluralDisplayName: '';
    primaryKeyApiName: 'grantId';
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
       *   display name: 'Capability'
       */
      capability: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantedAt'
       */
      grantedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantId'
       */
      grantId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerHandle'
       */
      ownerHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevokedAt'
       */
      revokedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'State'
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LibraryGrant';
    status: 'ACTIVE';
    titleProperty: 'grantId';
    type: 'object';
    visibility: undefined;
  };
}

export const LibraryGrant = {
  type: 'object',
  apiName: 'LibraryGrant',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'grantId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LibraryGrant',
  },
} satisfies LibraryGrant & { internalDoNotUseMetadata: { rid: string } } as LibraryGrant;

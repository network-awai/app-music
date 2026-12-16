import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantLibraryAccess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorKind: {
      displayName: 'ActorKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capability: {
      displayName: 'Capability';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    grantId: {
      displayName: 'GrantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ownerHandle: {
      displayName: 'OwnerHandle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * ongaku.grant.create: a person grants one capability (library-read or audio-output).
   */
  export interface Params {
    readonly actorKind: ActionParam.PrimitiveType<'string'>;

    readonly capability: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly grantId: ActionParam.PrimitiveType<'string'>;

    readonly ownerHandle: ActionParam.PrimitiveType<'string'>;

    readonly state: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.grant.create: a person grants one capability (library-read or audio-output).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantLibraryAccess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantLibraryAccess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.grant.create: a person grants one capability (library-read or audio-output).
 * @param {ActionParam.PrimitiveType<"string">} actorKind
 * @param {ActionParam.PrimitiveType<"string">} capability
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"string">} grantId
 * @param {ActionParam.PrimitiveType<"string">} ownerHandle
 * @param {ActionParam.PrimitiveType<"string">} state
 */
export interface grantLibraryAccess extends ActionDefinition<grantLibraryAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantLibraryAccess';
    description: 'ongaku.grant.create: a person grants one capability (library-read or audio-output).';
    displayName: 'Allow';
    modifiedEntities: {
      LibraryGrant: {
        created: true;
        modified: false;
      };
    };
    parameters: grantLibraryAccess.ParamsDefinition;
    rid: 'ri.action.grant-library-access';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-library-access';

    signatures: grantLibraryAccess.Signatures;
  };
  apiName: 'grantLibraryAccess';
  type: 'action';
  unsanitizedApiName: 'grant-library-access';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantLibraryAccess: grantLibraryAccess = {
  apiName: 'grantLibraryAccess',
  type: 'action',
  unsanitizedApiName: 'grant-library-access',
  osdkMetadata: $osdkMetadata,
};

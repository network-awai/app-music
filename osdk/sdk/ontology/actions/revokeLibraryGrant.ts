import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { LibraryGrant } from '../objects/LibraryGrant.js';

export namespace revokeLibraryGrant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorKind: {
      displayName: 'ActorKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<LibraryGrant>;
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * ongaku.grant.revoke: revoke an active grant; the capability stops at once.
   */
  export interface Params {
    readonly actorKind: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<LibraryGrant>;

    readonly revokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly state: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.grant.revoke: revoke an active grant; the capability stops at once.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeLibraryGrant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeLibraryGrant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.grant.revoke: revoke an active grant; the capability stops at once.
 * @param {ActionParam.PrimitiveType<"string">} actorKind
 * @param {ActionParam.ObjectType<LibraryGrant>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} revokedAt
 * @param {ActionParam.PrimitiveType<"string">} state
 */
export interface revokeLibraryGrant extends ActionDefinition<revokeLibraryGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeLibraryGrant';
    description: 'ongaku.grant.revoke: revoke an active grant; the capability stops at once.';
    displayName: 'Revoke';
    modifiedEntities: {
      LibraryGrant: {
        created: false;
        modified: true;
      };
    };
    parameters: revokeLibraryGrant.ParamsDefinition;
    rid: 'ri.action.revoke-library-grant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-library-grant';

    signatures: revokeLibraryGrant.Signatures;
  };
  apiName: 'revokeLibraryGrant';
  type: 'action';
  unsanitizedApiName: 'revoke-library-grant';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeLibraryGrant: revokeLibraryGrant = {
  apiName: 'revokeLibraryGrant',
  type: 'action',
  unsanitizedApiName: 'revoke-library-grant',
  osdkMetadata: $osdkMetadata,
};

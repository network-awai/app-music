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

export namespace deleteLibraryGrant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<LibraryGrant>;
    };
  };

  /**
   * ongaku.grant.delete: delete a revoked grant record.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<LibraryGrant>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.grant.delete: delete a revoked grant record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteLibraryGrant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteLibraryGrant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.grant.delete: delete a revoked grant record.
 * @param {ActionParam.ObjectType<LibraryGrant>} objectToDeleteParameter
 */
export interface deleteLibraryGrant extends ActionDefinition<deleteLibraryGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteLibraryGrant';
    description: 'ongaku.grant.delete: delete a revoked grant record.';
    displayName: 'Forget grant';
    modifiedEntities: {};
    parameters: deleteLibraryGrant.ParamsDefinition;
    rid: 'ri.action.delete-library-grant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-library-grant';

    signatures: deleteLibraryGrant.Signatures;
  };
  apiName: 'deleteLibraryGrant';
  type: 'action';
  unsanitizedApiName: 'delete-library-grant';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteLibraryGrant: deleteLibraryGrant = {
  apiName: 'deleteLibraryGrant',
  type: 'action',
  unsanitizedApiName: 'delete-library-grant',
  osdkMetadata: $osdkMetadata,
};

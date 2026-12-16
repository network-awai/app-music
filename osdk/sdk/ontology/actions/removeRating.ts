import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Like } from '../objects/Like.js';

export namespace removeRating {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Like>;
    };
  };

  /**
   * ongaku.like.remove: clear the rating.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Like>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.like.remove: clear the rating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: removeRating.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<removeRating.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.like.remove: clear the rating.
 * @param {ActionParam.ObjectType<Like>} objectToDeleteParameter
 */
export interface removeRating extends ActionDefinition<removeRating.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'removeRating';
    description: 'ongaku.like.remove: clear the rating.';
    displayName: 'Remove rating';
    modifiedEntities: {};
    parameters: removeRating.ParamsDefinition;
    rid: 'ri.action.remove-rating';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remove-rating';

    signatures: removeRating.Signatures;
  };
  apiName: 'removeRating';
  type: 'action';
  unsanitizedApiName: 'remove-rating';
  osdkMetadata: typeof $osdkMetadata;
}

export const removeRating: removeRating = {
  apiName: 'removeRating',
  type: 'action',
  unsanitizedApiName: 'remove-rating',
  osdkMetadata: $osdkMetadata,
};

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

export namespace changeRating {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Like>;
    };
    rating: {
      displayName: 'Rating';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * ongaku.like.change: switch between like and dislike.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Like>;

    readonly rating: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.like.change: switch between like and dislike.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: changeRating.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<changeRating.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.like.change: switch between like and dislike.
 * @param {ActionParam.ObjectType<Like>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} rating
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface changeRating extends ActionDefinition<changeRating.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'changeRating';
    description: 'ongaku.like.change: switch between like and dislike.';
    displayName: 'Change rating';
    modifiedEntities: {
      Like: {
        created: false;
        modified: true;
      };
    };
    parameters: changeRating.ParamsDefinition;
    rid: 'ri.action.change-rating';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'change-rating';

    signatures: changeRating.Signatures;
  };
  apiName: 'changeRating';
  type: 'action';
  unsanitizedApiName: 'change-rating';
  osdkMetadata: typeof $osdkMetadata;
}

export const changeRating: changeRating = {
  apiName: 'changeRating',
  type: 'action',
  unsanitizedApiName: 'change-rating',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { PlayHistoryEntry } from '../objects/PlayHistoryEntry.js';

export namespace removeFromHistory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<PlayHistoryEntry>;
    };
  };

  /**
   * ongaku.history.remove: remove one play from listening history.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<PlayHistoryEntry>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.history.remove: remove one play from listening history.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: removeFromHistory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<removeFromHistory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.history.remove: remove one play from listening history.
 * @param {ActionParam.ObjectType<PlayHistoryEntry>} objectToDeleteParameter
 */
export interface removeFromHistory extends ActionDefinition<removeFromHistory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'removeFromHistory';
    description: 'ongaku.history.remove: remove one play from listening history.';
    displayName: 'Remove from history';
    modifiedEntities: {};
    parameters: removeFromHistory.ParamsDefinition;
    rid: 'ri.action.remove-from-history';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remove-from-history';

    signatures: removeFromHistory.Signatures;
  };
  apiName: 'removeFromHistory';
  type: 'action';
  unsanitizedApiName: 'remove-from-history';
  osdkMetadata: typeof $osdkMetadata;
}

export const removeFromHistory: removeFromHistory = {
  apiName: 'removeFromHistory',
  type: 'action',
  unsanitizedApiName: 'remove-from-history',
  osdkMetadata: $osdkMetadata,
};

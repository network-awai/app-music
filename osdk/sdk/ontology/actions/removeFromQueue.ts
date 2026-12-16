import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { QueueItem } from '../objects/QueueItem.js';

export namespace removeFromQueue {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<QueueItem>;
    };
  };

  /**
   * ongaku.queue.remove: remove a track from the queue.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<QueueItem>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.queue.remove: remove a track from the queue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: removeFromQueue.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<removeFromQueue.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.queue.remove: remove a track from the queue.
 * @param {ActionParam.ObjectType<QueueItem>} objectToDeleteParameter
 */
export interface removeFromQueue extends ActionDefinition<removeFromQueue.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'removeFromQueue';
    description: 'ongaku.queue.remove: remove a track from the queue.';
    displayName: 'Remove from queue';
    modifiedEntities: {};
    parameters: removeFromQueue.ParamsDefinition;
    rid: 'ri.action.remove-from-queue';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remove-from-queue';

    signatures: removeFromQueue.Signatures;
  };
  apiName: 'removeFromQueue';
  type: 'action';
  unsanitizedApiName: 'remove-from-queue';
  osdkMetadata: typeof $osdkMetadata;
}

export const removeFromQueue: removeFromQueue = {
  apiName: 'removeFromQueue',
  type: 'action',
  unsanitizedApiName: 'remove-from-queue',
  osdkMetadata: $osdkMetadata,
};

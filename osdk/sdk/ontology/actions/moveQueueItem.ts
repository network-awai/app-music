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

export namespace moveQueueItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<QueueItem>;
    };
    position: {
      displayName: 'Position';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * ongaku.queue.move: move a queued track to another position.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<QueueItem>;

    readonly position: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.queue.move: move a queued track to another position.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: moveQueueItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<moveQueueItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.queue.move: move a queued track to another position.
 * @param {ActionParam.ObjectType<QueueItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"integer">} position
 */
export interface moveQueueItem extends ActionDefinition<moveQueueItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'moveQueueItem';
    description: 'ongaku.queue.move: move a queued track to another position.';
    displayName: 'Move in queue';
    modifiedEntities: {
      QueueItem: {
        created: false;
        modified: true;
      };
    };
    parameters: moveQueueItem.ParamsDefinition;
    rid: 'ri.action.move-queue-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'move-queue-item';

    signatures: moveQueueItem.Signatures;
  };
  apiName: 'moveQueueItem';
  type: 'action';
  unsanitizedApiName: 'move-queue-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const moveQueueItem: moveQueueItem = {
  apiName: 'moveQueueItem',
  type: 'action',
  unsanitizedApiName: 'move-queue-item',
  osdkMetadata: $osdkMetadata,
};

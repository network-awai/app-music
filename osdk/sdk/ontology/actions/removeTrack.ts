import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Track } from '../objects/Track.js';

export namespace removeTrack {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Track>;
    };
  };

  /**
   * ongaku.track.remove: remove a track that is in no playlist and no queue.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Track>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.track.remove: remove a track that is in no playlist and no queue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: removeTrack.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<removeTrack.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.track.remove: remove a track that is in no playlist and no queue.
 * @param {ActionParam.ObjectType<Track>} objectToDeleteParameter
 */
export interface removeTrack extends ActionDefinition<removeTrack.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'removeTrack';
    description: 'ongaku.track.remove: remove a track that is in no playlist and no queue.';
    displayName: 'Remove track';
    modifiedEntities: {};
    parameters: removeTrack.ParamsDefinition;
    rid: 'ri.action.remove-track';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remove-track';

    signatures: removeTrack.Signatures;
  };
  apiName: 'removeTrack';
  type: 'action';
  unsanitizedApiName: 'remove-track';
  osdkMetadata: typeof $osdkMetadata;
}

export const removeTrack: removeTrack = {
  apiName: 'removeTrack',
  type: 'action',
  unsanitizedApiName: 'remove-track',
  osdkMetadata: $osdkMetadata,
};

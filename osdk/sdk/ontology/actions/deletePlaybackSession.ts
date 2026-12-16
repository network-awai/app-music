import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { PlaybackSession } from '../objects/PlaybackSession.js';

export namespace deletePlaybackSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<PlaybackSession>;
    };
  };

  /**
   * ongaku.session.delete: delete a stopped session with an empty queue.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<PlaybackSession>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.session.delete: delete a stopped session with an empty queue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deletePlaybackSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deletePlaybackSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.session.delete: delete a stopped session with an empty queue.
 * @param {ActionParam.ObjectType<PlaybackSession>} objectToDeleteParameter
 */
export interface deletePlaybackSession extends ActionDefinition<deletePlaybackSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deletePlaybackSession';
    description: 'ongaku.session.delete: delete a stopped session with an empty queue.';
    displayName: 'Forget session';
    modifiedEntities: {};
    parameters: deletePlaybackSession.ParamsDefinition;
    rid: 'ri.action.delete-playback-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-playback-session';

    signatures: deletePlaybackSession.Signatures;
  };
  apiName: 'deletePlaybackSession';
  type: 'action';
  unsanitizedApiName: 'delete-playback-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const deletePlaybackSession: deletePlaybackSession = {
  apiName: 'deletePlaybackSession',
  type: 'action',
  unsanitizedApiName: 'delete-playback-session',
  osdkMetadata: $osdkMetadata,
};

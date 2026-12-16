import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enqueueTrack {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    addedAt: {
      displayName: 'AddedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    position: {
      displayName: 'Position';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    queueItemId: {
      displayName: 'QueueItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    source: {
      displayName: 'Source';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trackId: {
      displayName: 'TrackId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * ongaku.queue.add: add a playable track to a running session's queue (Play next = position 0).
   */
  export interface Params {
    readonly addedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly position: ActionParam.PrimitiveType<'integer'>;

    readonly queueItemId: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly source: ActionParam.PrimitiveType<'string'>;

    readonly trackId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.queue.add: add a playable track to a running session's queue (Play next = position 0).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enqueueTrack.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enqueueTrack.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.queue.add: add a playable track to a running session's queue (Play next = position 0).
 * @param {ActionParam.PrimitiveType<"timestamp">} addedAt
 * @param {ActionParam.PrimitiveType<"integer">} position
 * @param {ActionParam.PrimitiveType<"string">} queueItemId
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"string">} source
 * @param {ActionParam.PrimitiveType<"string">} trackId
 */
export interface enqueueTrack extends ActionDefinition<enqueueTrack.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enqueueTrack';
    description: "ongaku.queue.add: add a playable track to a running session's queue (Play next = position 0).";
    displayName: 'Add to queue';
    modifiedEntities: {
      QueueItem: {
        created: true;
        modified: false;
      };
    };
    parameters: enqueueTrack.ParamsDefinition;
    rid: 'ri.action.enqueue-track';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enqueue-track';

    signatures: enqueueTrack.Signatures;
  };
  apiName: 'enqueueTrack';
  type: 'action';
  unsanitizedApiName: 'enqueue-track';
  osdkMetadata: typeof $osdkMetadata;
}

export const enqueueTrack: enqueueTrack = {
  apiName: 'enqueueTrack',
  type: 'action',
  unsanitizedApiName: 'enqueue-track',
  osdkMetadata: $osdkMetadata,
};

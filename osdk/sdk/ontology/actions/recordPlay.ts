import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPlay {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ownerHandle: {
      displayName: 'OwnerHandle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    playedAt: {
      displayName: 'PlayedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    playedMs: {
      displayName: 'PlayedMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    playId: {
      displayName: 'PlayId';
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
    trackId: {
      displayName: 'TrackId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * ongaku.history.record: record that a track played (counted after 30 s or the whole track).
   */
  export interface Params {
    readonly ownerHandle: ActionParam.PrimitiveType<'string'>;

    readonly playedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly playedMs: ActionParam.PrimitiveType<'integer'>;

    readonly playId: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly trackId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.history.record: record that a track played (counted after 30 s or the whole track).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPlay.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPlay.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.history.record: record that a track played (counted after 30 s or the whole track).
 * @param {ActionParam.PrimitiveType<"string">} ownerHandle
 * @param {ActionParam.PrimitiveType<"timestamp">} playedAt
 * @param {ActionParam.PrimitiveType<"integer">} playedMs
 * @param {ActionParam.PrimitiveType<"string">} playId
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"string">} trackId
 */
export interface recordPlay extends ActionDefinition<recordPlay.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPlay';
    description: 'ongaku.history.record: record that a track played (counted after 30 s or the whole track).';
    displayName: 'Record play';
    modifiedEntities: {
      PlayHistoryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPlay.ParamsDefinition;
    rid: 'ri.action.record-play';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-play';

    signatures: recordPlay.Signatures;
  };
  apiName: 'recordPlay';
  type: 'action';
  unsanitizedApiName: 'record-play';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPlay: recordPlay = {
  apiName: 'recordPlay',
  type: 'action',
  unsanitizedApiName: 'record-play',
  osdkMetadata: $osdkMetadata,
};

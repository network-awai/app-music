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

export namespace restorePlayback {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Track>;
    };
    playbackState: {
      displayName: 'PlaybackState';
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
   * ongaku.track.allow: make a playback-denied track playable again.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Track>;

    readonly playbackState: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.track.allow: make a playback-denied track playable again.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restorePlayback.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restorePlayback.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.track.allow: make a playback-denied track playable again.
 * @param {ActionParam.ObjectType<Track>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} playbackState
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface restorePlayback extends ActionDefinition<restorePlayback.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restorePlayback';
    description: 'ongaku.track.allow: make a playback-denied track playable again.';
    displayName: 'Mark playable';
    modifiedEntities: {
      Track: {
        created: false;
        modified: true;
      };
    };
    parameters: restorePlayback.ParamsDefinition;
    rid: 'ri.action.restore-playback';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restore-playback';

    signatures: restorePlayback.Signatures;
  };
  apiName: 'restorePlayback';
  type: 'action';
  unsanitizedApiName: 'restore-playback';
  osdkMetadata: typeof $osdkMetadata;
}

export const restorePlayback: restorePlayback = {
  apiName: 'restorePlayback',
  type: 'action',
  unsanitizedApiName: 'restore-playback',
  osdkMetadata: $osdkMetadata,
};

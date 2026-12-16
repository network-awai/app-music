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

export namespace markPlaybackDenied {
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
   * ongaku.track.deny: keep a track visible but not playable.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Track>;

    readonly playbackState: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.track.deny: keep a track visible but not playable.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: markPlaybackDenied.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<markPlaybackDenied.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.track.deny: keep a track visible but not playable.
 * @param {ActionParam.ObjectType<Track>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} playbackState
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface markPlaybackDenied extends ActionDefinition<markPlaybackDenied.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'markPlaybackDenied';
    description: 'ongaku.track.deny: keep a track visible but not playable.';
    displayName: 'Mark not playable';
    modifiedEntities: {
      Track: {
        created: false;
        modified: true;
      };
    };
    parameters: markPlaybackDenied.ParamsDefinition;
    rid: 'ri.action.mark-playback-denied';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mark-playback-denied';

    signatures: markPlaybackDenied.Signatures;
  };
  apiName: 'markPlaybackDenied';
  type: 'action';
  unsanitizedApiName: 'mark-playback-denied';
  osdkMetadata: typeof $osdkMetadata;
}

export const markPlaybackDenied: markPlaybackDenied = {
  apiName: 'markPlaybackDenied',
  type: 'action',
  unsanitizedApiName: 'mark-playback-denied',
  osdkMetadata: $osdkMetadata,
};

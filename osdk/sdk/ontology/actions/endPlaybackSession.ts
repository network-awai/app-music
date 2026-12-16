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

export namespace endPlaybackSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    endedAt: {
      displayName: 'EndedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<PlaybackSession>;
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * ongaku.session.end: stop audio output.
   */
  export interface Params {
    readonly endedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<PlaybackSession>;

    readonly state: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.session.end: stop audio output.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: endPlaybackSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<endPlaybackSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.session.end: stop audio output.
 * @param {ActionParam.PrimitiveType<"timestamp">} endedAt
 * @param {ActionParam.ObjectType<PlaybackSession>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} state
 */
export interface endPlaybackSession extends ActionDefinition<endPlaybackSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'endPlaybackSession';
    description: 'ongaku.session.end: stop audio output.';
    displayName: 'Stop';
    modifiedEntities: {
      PlaybackSession: {
        created: false;
        modified: true;
      };
    };
    parameters: endPlaybackSession.ParamsDefinition;
    rid: 'ri.action.end-playback-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'end-playback-session';

    signatures: endPlaybackSession.Signatures;
  };
  apiName: 'endPlaybackSession';
  type: 'action';
  unsanitizedApiName: 'end-playback-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const endPlaybackSession: endPlaybackSession = {
  apiName: 'endPlaybackSession',
  type: 'action',
  unsanitizedApiName: 'end-playback-session',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startPlaybackSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    currentTrackId: {
      displayName: 'CurrentTrackId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deviceHandle: {
      displayName: 'DeviceHandle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ownerHandle: {
      displayName: 'OwnerHandle';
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
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * ongaku.session.start: start audio output on a device (needs an active audio-output grant and a playable track).
   */
  export interface Params {
    readonly currentTrackId: ActionParam.PrimitiveType<'string'>;

    readonly deviceHandle: ActionParam.PrimitiveType<'string'>;

    readonly ownerHandle: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly state: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.session.start: start audio output on a device (needs an active audio-output grant and a playable track).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startPlaybackSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startPlaybackSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.session.start: start audio output on a device (needs an active audio-output grant and a playable track).
 * @param {ActionParam.PrimitiveType<"string">} currentTrackId
 * @param {ActionParam.PrimitiveType<"string">} deviceHandle
 * @param {ActionParam.PrimitiveType<"string">} ownerHandle
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"string">} state
 */
export interface startPlaybackSession extends ActionDefinition<startPlaybackSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startPlaybackSession';
    description: 'ongaku.session.start: start audio output on a device (needs an active audio-output grant and a playable track).';
    displayName: 'Play';
    modifiedEntities: {
      PlaybackSession: {
        created: true;
        modified: false;
      };
    };
    parameters: startPlaybackSession.ParamsDefinition;
    rid: 'ri.action.start-playback-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-playback-session';

    signatures: startPlaybackSession.Signatures;
  };
  apiName: 'startPlaybackSession';
  type: 'action';
  unsanitizedApiName: 'start-playback-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const startPlaybackSession: startPlaybackSession = {
  apiName: 'startPlaybackSession',
  type: 'action',
  unsanitizedApiName: 'start-playback-session',
  osdkMetadata: $osdkMetadata,
};

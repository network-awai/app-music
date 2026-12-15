import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace markPlaybackDenied {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    discNumber: {
      displayName: 'DiscNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    playbackDenied: {
      displayName: 'PlaybackDenied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sequenceKey: {
      displayName: 'SequenceKey';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trackNumber: {
      displayName: 'TrackNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Set a track to the source/playback-denied state: visible but not playable.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly discNumber: ActionParam.PrimitiveType<'integer'>;

    readonly durationSeconds?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly playbackDenied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sequenceKey?: ActionParam.PrimitiveType<'integer'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly trackNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set a track to the source/playback-denied state: visible but not playable.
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
 * Set a track to the source/playback-denied state: visible but not playable.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} discNumber
 * @param {ActionParam.PrimitiveType<"double">} [durationSeconds]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [playbackDenied]
 * @param {ActionParam.PrimitiveType<"integer">} [sequenceKey]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"integer">} trackNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface markPlaybackDenied extends ActionDefinition<markPlaybackDenied.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'markPlaybackDenied';
    description: 'Set a track to the source/playback-denied state: visible but not playable.';
    displayName: 'Mark Playback Denied';
    modifiedEntities: {
      Track: {
        created: true;
        modified: false;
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

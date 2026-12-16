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

export namespace updatePlayback {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    currentTrackId: {
      displayName: 'CurrentTrackId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<PlaybackSession>;
    };
    positionMs: {
      displayName: 'PositionMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    state: {
      displayName: 'State';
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
   * ongaku.session.update: play, pause, seek or change the current track.
   */
  export interface Params {
    readonly currentTrackId?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<PlaybackSession>;

    readonly positionMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly state: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.session.update: play, pause, seek or change the current track.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updatePlayback.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updatePlayback.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.session.update: play, pause, seek or change the current track.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [currentTrackId]
 * @param {ActionParam.ObjectType<PlaybackSession>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"integer">} [positionMs]
 * @param {ActionParam.PrimitiveType<"string">} state
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updatePlayback extends ActionDefinition<updatePlayback.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updatePlayback';
    description: 'ongaku.session.update: play, pause, seek or change the current track.';
    displayName: 'Play / pause / seek / skip';
    modifiedEntities: {
      PlaybackSession: {
        created: false;
        modified: true;
      };
    };
    parameters: updatePlayback.ParamsDefinition;
    rid: 'ri.action.update-playback';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-playback';

    signatures: updatePlayback.Signatures;
  };
  apiName: 'updatePlayback';
  type: 'action';
  unsanitizedApiName: 'update-playback';
  osdkMetadata: typeof $osdkMetadata;
}

export const updatePlayback: updatePlayback = {
  apiName: 'updatePlayback',
  type: 'action',
  unsanitizedApiName: 'update-playback',
  osdkMetadata: $osdkMetadata,
};

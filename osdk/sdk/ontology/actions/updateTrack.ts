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

export namespace updateTrack {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    discNumber: {
      displayName: 'DiscNumber';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Track>;
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trackNumber: {
      displayName: 'TrackNumber';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * ongaku.track.update: change title, disc or track number (the sequence key follows).
   */
  export interface Params {
    readonly discNumber?: ActionParam.PrimitiveType<'integer'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Track>;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly trackNumber?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.track.update: change title, disc or track number (the sequence key follows).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateTrack.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateTrack.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.track.update: change title, disc or track number (the sequence key follows).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [discNumber]
 * @param {ActionParam.ObjectType<Track>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"integer">} [trackNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updateTrack extends ActionDefinition<updateTrack.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateTrack';
    description: 'ongaku.track.update: change title, disc or track number (the sequence key follows).';
    displayName: 'Edit track';
    modifiedEntities: {
      Track: {
        created: false;
        modified: true;
      };
    };
    parameters: updateTrack.ParamsDefinition;
    rid: 'ri.action.update-track';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-track';

    signatures: updateTrack.Signatures;
  };
  apiName: 'updateTrack';
  type: 'action';
  unsanitizedApiName: 'update-track';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateTrack: updateTrack = {
  apiName: 'updateTrack',
  type: 'action',
  unsanitizedApiName: 'update-track',
  osdkMetadata: $osdkMetadata,
};

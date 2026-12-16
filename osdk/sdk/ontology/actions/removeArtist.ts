import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Artist } from '../objects/Artist.js';

export namespace removeArtist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Artist>;
    };
  };

  /**
   * ongaku.artist.remove: remove an artist with no albums or tracks left.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Artist>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.artist.remove: remove an artist with no albums or tracks left.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: removeArtist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<removeArtist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.artist.remove: remove an artist with no albums or tracks left.
 * @param {ActionParam.ObjectType<Artist>} objectToDeleteParameter
 */
export interface removeArtist extends ActionDefinition<removeArtist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'removeArtist';
    description: 'ongaku.artist.remove: remove an artist with no albums or tracks left.';
    displayName: 'Remove artist';
    modifiedEntities: {};
    parameters: removeArtist.ParamsDefinition;
    rid: 'ri.action.remove-artist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remove-artist';

    signatures: removeArtist.Signatures;
  };
  apiName: 'removeArtist';
  type: 'action';
  unsanitizedApiName: 'remove-artist';
  osdkMetadata: typeof $osdkMetadata;
}

export const removeArtist: removeArtist = {
  apiName: 'removeArtist',
  type: 'action',
  unsanitizedApiName: 'remove-artist',
  osdkMetadata: $osdkMetadata,
};

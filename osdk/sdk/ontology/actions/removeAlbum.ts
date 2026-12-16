import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Album } from '../objects/Album.js';

export namespace removeAlbum {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Album>;
    };
  };

  /**
   * ongaku.album.remove: remove an album with no tracks left.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Album>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.album.remove: remove an album with no tracks left.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: removeAlbum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<removeAlbum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.album.remove: remove an album with no tracks left.
 * @param {ActionParam.ObjectType<Album>} objectToDeleteParameter
 */
export interface removeAlbum extends ActionDefinition<removeAlbum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'removeAlbum';
    description: 'ongaku.album.remove: remove an album with no tracks left.';
    displayName: 'Remove album';
    modifiedEntities: {};
    parameters: removeAlbum.ParamsDefinition;
    rid: 'ri.action.remove-album';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remove-album';

    signatures: removeAlbum.Signatures;
  };
  apiName: 'removeAlbum';
  type: 'action';
  unsanitizedApiName: 'remove-album';
  osdkMetadata: typeof $osdkMetadata;
}

export const removeAlbum: removeAlbum = {
  apiName: 'removeAlbum',
  type: 'action',
  unsanitizedApiName: 'remove-album',
  osdkMetadata: $osdkMetadata,
};

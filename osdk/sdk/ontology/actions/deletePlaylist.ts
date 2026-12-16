import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Playlist } from '../objects/Playlist.js';

export namespace deletePlaylist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Playlist>;
    };
  };

  /**
   * ongaku.playlist.delete: delete an empty playlist.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Playlist>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.playlist.delete: delete an empty playlist.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deletePlaylist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deletePlaylist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.playlist.delete: delete an empty playlist.
 * @param {ActionParam.ObjectType<Playlist>} objectToDeleteParameter
 */
export interface deletePlaylist extends ActionDefinition<deletePlaylist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deletePlaylist';
    description: 'ongaku.playlist.delete: delete an empty playlist.';
    displayName: 'Delete playlist';
    modifiedEntities: {};
    parameters: deletePlaylist.ParamsDefinition;
    rid: 'ri.action.delete-playlist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-playlist';

    signatures: deletePlaylist.Signatures;
  };
  apiName: 'deletePlaylist';
  type: 'action';
  unsanitizedApiName: 'delete-playlist';
  osdkMetadata: typeof $osdkMetadata;
}

export const deletePlaylist: deletePlaylist = {
  apiName: 'deletePlaylist',
  type: 'action',
  unsanitizedApiName: 'delete-playlist',
  osdkMetadata: $osdkMetadata,
};

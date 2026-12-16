import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { PlaylistEntry } from '../objects/PlaylistEntry.js';

export namespace removeFromPlaylist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<PlaylistEntry>;
    };
  };

  /**
   * ongaku.playlist-entry.remove: remove one entry from a playlist.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<PlaylistEntry>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.playlist-entry.remove: remove one entry from a playlist.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: removeFromPlaylist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<removeFromPlaylist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.playlist-entry.remove: remove one entry from a playlist.
 * @param {ActionParam.ObjectType<PlaylistEntry>} objectToDeleteParameter
 */
export interface removeFromPlaylist extends ActionDefinition<removeFromPlaylist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'removeFromPlaylist';
    description: 'ongaku.playlist-entry.remove: remove one entry from a playlist.';
    displayName: 'Remove from playlist';
    modifiedEntities: {};
    parameters: removeFromPlaylist.ParamsDefinition;
    rid: 'ri.action.remove-from-playlist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remove-from-playlist';

    signatures: removeFromPlaylist.Signatures;
  };
  apiName: 'removeFromPlaylist';
  type: 'action';
  unsanitizedApiName: 'remove-from-playlist';
  osdkMetadata: typeof $osdkMetadata;
}

export const removeFromPlaylist: removeFromPlaylist = {
  apiName: 'removeFromPlaylist',
  type: 'action',
  unsanitizedApiName: 'remove-from-playlist',
  osdkMetadata: $osdkMetadata,
};

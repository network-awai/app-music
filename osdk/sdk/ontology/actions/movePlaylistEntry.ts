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

export namespace movePlaylistEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<PlaylistEntry>;
    };
    position: {
      displayName: 'Position';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * ongaku.playlist-entry.move: move an entry to another position.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<PlaylistEntry>;

    readonly position: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.playlist-entry.move: move an entry to another position.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: movePlaylistEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<movePlaylistEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.playlist-entry.move: move an entry to another position.
 * @param {ActionParam.ObjectType<PlaylistEntry>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"integer">} position
 */
export interface movePlaylistEntry extends ActionDefinition<movePlaylistEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'movePlaylistEntry';
    description: 'ongaku.playlist-entry.move: move an entry to another position.';
    displayName: 'Move in playlist';
    modifiedEntities: {
      PlaylistEntry: {
        created: false;
        modified: true;
      };
    };
    parameters: movePlaylistEntry.ParamsDefinition;
    rid: 'ri.action.move-playlist-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'move-playlist-entry';

    signatures: movePlaylistEntry.Signatures;
  };
  apiName: 'movePlaylistEntry';
  type: 'action';
  unsanitizedApiName: 'move-playlist-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const movePlaylistEntry: movePlaylistEntry = {
  apiName: 'movePlaylistEntry',
  type: 'action',
  unsanitizedApiName: 'move-playlist-entry',
  osdkMetadata: $osdkMetadata,
};

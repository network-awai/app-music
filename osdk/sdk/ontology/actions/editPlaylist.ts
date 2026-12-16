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

export namespace editPlaylist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Playlist>;
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * ongaku.playlist.edit: rename a playlist or change its description.
   */
  export interface Params {
    readonly description?: ActionParam.PrimitiveType<'string'> | null;

    readonly name?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Playlist>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.playlist.edit: rename a playlist or change its description.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: editPlaylist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<editPlaylist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.playlist.edit: rename a playlist or change its description.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [description]
 * @param {ActionParam.PrimitiveType<"string">} [name]
 * @param {ActionParam.ObjectType<Playlist>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface editPlaylist extends ActionDefinition<editPlaylist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'editPlaylist';
    description: 'ongaku.playlist.edit: rename a playlist or change its description.';
    displayName: 'Edit playlist';
    modifiedEntities: {
      Playlist: {
        created: false;
        modified: true;
      };
    };
    parameters: editPlaylist.ParamsDefinition;
    rid: 'ri.action.edit-playlist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'edit-playlist';

    signatures: editPlaylist.Signatures;
  };
  apiName: 'editPlaylist';
  type: 'action';
  unsanitizedApiName: 'edit-playlist';
  osdkMetadata: typeof $osdkMetadata;
}

export const editPlaylist: editPlaylist = {
  apiName: 'editPlaylist',
  type: 'action',
  unsanitizedApiName: 'edit-playlist',
  osdkMetadata: $osdkMetadata,
};

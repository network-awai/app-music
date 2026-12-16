import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createPlaylist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    name: {
      displayName: 'Name';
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
    playlistId: {
      displayName: 'PlaylistId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    visibility: {
      displayName: 'Visibility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * ongaku.playlist.create: create a private playlist.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description?: ActionParam.PrimitiveType<'string'> | null;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly ownerHandle: ActionParam.PrimitiveType<'string'>;

    readonly playlistId: ActionParam.PrimitiveType<'string'>;

    readonly visibility: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.playlist.create: create a private playlist.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createPlaylist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createPlaylist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.playlist.create: create a private playlist.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [description]
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"string">} ownerHandle
 * @param {ActionParam.PrimitiveType<"string">} playlistId
 * @param {ActionParam.PrimitiveType<"string">} visibility
 */
export interface createPlaylist extends ActionDefinition<createPlaylist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createPlaylist';
    description: 'ongaku.playlist.create: create a private playlist.';
    displayName: 'New playlist';
    modifiedEntities: {
      Playlist: {
        created: true;
        modified: false;
      };
    };
    parameters: createPlaylist.ParamsDefinition;
    rid: 'ri.action.create-playlist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-playlist';

    signatures: createPlaylist.Signatures;
  };
  apiName: 'createPlaylist';
  type: 'action';
  unsanitizedApiName: 'create-playlist';
  osdkMetadata: typeof $osdkMetadata;
}

export const createPlaylist: createPlaylist = {
  apiName: 'createPlaylist',
  type: 'action',
  unsanitizedApiName: 'create-playlist',
  osdkMetadata: $osdkMetadata,
};

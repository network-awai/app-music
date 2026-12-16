import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addToPlaylist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    addedAt: {
      displayName: 'AddedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    entryId: {
      displayName: 'EntryId';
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
    position: {
      displayName: 'Position';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    trackId: {
      displayName: 'TrackId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * ongaku.playlist-entry.add: add a track at a position (appends when position equals the length).
   */
  export interface Params {
    readonly addedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly playlistId: ActionParam.PrimitiveType<'string'>;

    readonly position: ActionParam.PrimitiveType<'integer'>;

    readonly trackId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.playlist-entry.add: add a track at a position (appends when position equals the length).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addToPlaylist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addToPlaylist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.playlist-entry.add: add a track at a position (appends when position equals the length).
 * @param {ActionParam.PrimitiveType<"timestamp">} addedAt
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} playlistId
 * @param {ActionParam.PrimitiveType<"integer">} position
 * @param {ActionParam.PrimitiveType<"string">} trackId
 */
export interface addToPlaylist extends ActionDefinition<addToPlaylist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addToPlaylist';
    description: 'ongaku.playlist-entry.add: add a track at a position (appends when position equals the length).';
    displayName: 'Save to playlist';
    modifiedEntities: {
      PlaylistEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: addToPlaylist.ParamsDefinition;
    rid: 'ri.action.add-to-playlist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-to-playlist';

    signatures: addToPlaylist.Signatures;
  };
  apiName: 'addToPlaylist';
  type: 'action';
  unsanitizedApiName: 'add-to-playlist';
  osdkMetadata: typeof $osdkMetadata;
}

export const addToPlaylist: addToPlaylist = {
  apiName: 'addToPlaylist',
  type: 'action',
  unsanitizedApiName: 'add-to-playlist',
  osdkMetadata: $osdkMetadata,
};

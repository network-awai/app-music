import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addTrack {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    albumId: {
      displayName: 'AlbumId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    artistId: {
      displayName: 'ArtistId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    discNumber: {
      displayName: 'DiscNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    durationMs: {
      displayName: 'DurationMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trackId: {
      displayName: 'TrackId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trackNumber: {
      displayName: 'TrackNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * ongaku.track.add: add a track to an album; its sequence key is derived.
   */
  export interface Params {
    readonly albumId: ActionParam.PrimitiveType<'string'>;

    readonly artistId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly discNumber: ActionParam.PrimitiveType<'integer'>;

    readonly durationMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly trackId: ActionParam.PrimitiveType<'string'>;

    readonly trackNumber: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.track.add: add a track to an album; its sequence key is derived.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addTrack.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addTrack.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.track.add: add a track to an album; its sequence key is derived.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} albumId
 * @param {ActionParam.PrimitiveType<"string">} artistId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} discNumber
 * @param {ActionParam.PrimitiveType<"integer">} [durationMs]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"string">} trackId
 * @param {ActionParam.PrimitiveType<"integer">} trackNumber
 */
export interface addTrack extends ActionDefinition<addTrack.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addTrack';
    description: 'ongaku.track.add: add a track to an album; its sequence key is derived.';
    displayName: 'Add track';
    modifiedEntities: {
      Track: {
        created: true;
        modified: false;
      };
    };
    parameters: addTrack.ParamsDefinition;
    rid: 'ri.action.add-track';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-track';

    signatures: addTrack.Signatures;
  };
  apiName: 'addTrack';
  type: 'action';
  unsanitizedApiName: 'add-track';
  osdkMetadata: typeof $osdkMetadata;
}

export const addTrack: addTrack = {
  apiName: 'addTrack',
  type: 'action',
  unsanitizedApiName: 'add-track',
  osdkMetadata: $osdkMetadata,
};

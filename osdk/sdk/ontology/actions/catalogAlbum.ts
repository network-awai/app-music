import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogAlbum {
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
    kind: {
      displayName: 'Kind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseYear: {
      displayName: 'ReleaseYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalDiscs: {
      displayName: 'TotalDiscs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * ongaku.album.add: add a release by a known artist.
   */
  export interface Params {
    readonly albumId: ActionParam.PrimitiveType<'string'>;

    readonly artistId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly kind: ActionParam.PrimitiveType<'string'>;

    readonly releaseYear: ActionParam.PrimitiveType<'integer'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly totalDiscs: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.album.add: add a release by a known artist.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogAlbum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogAlbum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.album.add: add a release by a known artist.
 * @param {ActionParam.PrimitiveType<"string">} albumId
 * @param {ActionParam.PrimitiveType<"string">} artistId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} kind
 * @param {ActionParam.PrimitiveType<"integer">} releaseYear
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"integer">} totalDiscs
 */
export interface catalogAlbum extends ActionDefinition<catalogAlbum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogAlbum';
    description: 'ongaku.album.add: add a release by a known artist.';
    displayName: 'Add album';
    modifiedEntities: {
      Album: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogAlbum.ParamsDefinition;
    rid: 'ri.action.catalog-album';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-album';

    signatures: catalogAlbum.Signatures;
  };
  apiName: 'catalogAlbum';
  type: 'action';
  unsanitizedApiName: 'catalog-album';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogAlbum: catalogAlbum = {
  apiName: 'catalogAlbum',
  type: 'action',
  unsanitizedApiName: 'catalog-album',
  osdkMetadata: $osdkMetadata,
};

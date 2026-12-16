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

export namespace updateAlbum {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    kind: {
      displayName: 'Kind';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Album>;
    };
    releaseYear: {
      displayName: 'ReleaseYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalDiscs: {
      displayName: 'TotalDiscs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * ongaku.album.update: change title, kind, year or disc count.
   */
  export interface Params {
    readonly kind?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Album>;

    readonly releaseYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalDiscs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.album.update: change title, kind, year or disc count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateAlbum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateAlbum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.album.update: change title, kind, year or disc count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [kind]
 * @param {ActionParam.ObjectType<Album>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"integer">} [releaseYear]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"integer">} [totalDiscs]
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updateAlbum extends ActionDefinition<updateAlbum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateAlbum';
    description: 'ongaku.album.update: change title, kind, year or disc count.';
    displayName: 'Edit album';
    modifiedEntities: {
      Album: {
        created: false;
        modified: true;
      };
    };
    parameters: updateAlbum.ParamsDefinition;
    rid: 'ri.action.update-album';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-album';

    signatures: updateAlbum.Signatures;
  };
  apiName: 'updateAlbum';
  type: 'action';
  unsanitizedApiName: 'update-album';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateAlbum: updateAlbum = {
  apiName: 'updateAlbum',
  type: 'action',
  unsanitizedApiName: 'update-album',
  osdkMetadata: $osdkMetadata,
};

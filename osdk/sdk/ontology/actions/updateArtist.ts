import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Artist } from '../objects/Artist.js';

export namespace updateArtist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
      type: ActionMetadata.DataType.Object<Artist>;
    };
    sortName: {
      displayName: 'SortName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * ongaku.artist.update: rename an artist or change its sort name.
   */
  export interface Params {
    readonly name?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Artist>;

    readonly sortName?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.artist.update: rename an artist or change its sort name.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateArtist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateArtist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.artist.update: rename an artist or change its sort name.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [name]
 * @param {ActionParam.ObjectType<Artist>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [sortName]
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updateArtist extends ActionDefinition<updateArtist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateArtist';
    description: 'ongaku.artist.update: rename an artist or change its sort name.';
    displayName: 'Edit artist';
    modifiedEntities: {
      Artist: {
        created: false;
        modified: true;
      };
    };
    parameters: updateArtist.ParamsDefinition;
    rid: 'ri.action.update-artist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-artist';

    signatures: updateArtist.Signatures;
  };
  apiName: 'updateArtist';
  type: 'action';
  unsanitizedApiName: 'update-artist';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateArtist: updateArtist = {
  apiName: 'updateArtist',
  type: 'action',
  unsanitizedApiName: 'update-artist',
  osdkMetadata: $osdkMetadata,
};

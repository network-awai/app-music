import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerArtist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sortName: {
      displayName: 'SortName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * ongaku.artist.add: add an artist to the library (needs library-read).
   */
  export interface Params {
    readonly artistId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly sortName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.artist.add: add an artist to the library (needs library-read).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerArtist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerArtist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.artist.add: add an artist to the library (needs library-read).
 * @param {ActionParam.PrimitiveType<"string">} artistId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"string">} sortName
 */
export interface registerArtist extends ActionDefinition<registerArtist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerArtist';
    description: 'ongaku.artist.add: add an artist to the library (needs library-read).';
    displayName: 'Add artist';
    modifiedEntities: {
      Artist: {
        created: true;
        modified: false;
      };
    };
    parameters: registerArtist.ParamsDefinition;
    rid: 'ri.action.register-artist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-artist';

    signatures: registerArtist.Signatures;
  };
  apiName: 'registerArtist';
  type: 'action';
  unsanitizedApiName: 'register-artist';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerArtist: registerArtist = {
  apiName: 'registerArtist',
  type: 'action',
  unsanitizedApiName: 'register-artist',
  osdkMetadata: $osdkMetadata,
};

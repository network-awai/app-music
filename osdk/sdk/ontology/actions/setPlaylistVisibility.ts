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

export namespace setPlaylistVisibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorKind: {
      displayName: 'ActorKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentExpiresAt: {
      displayName: 'ConsentExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    consentRecordDigest: {
      displayName: 'ConsentRecordDigest';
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
    ownerConfirmed: {
      displayName: 'OwnerConfirmed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    visibility: {
      displayName: 'Visibility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * ongaku.playlist.visibility: private, unlisted (link) or public. Unlisted and public are admitted only by the KOTOBA-164 consent gate.
   */
  export interface Params {
    readonly actorKind: ActionParam.PrimitiveType<'string'>;

    readonly consentExpiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly consentRecordDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Playlist>;

    readonly ownerConfirmed: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly visibility: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.playlist.visibility: private, unlisted (link) or public. Unlisted and public are admitted only by the KOTOBA-164 consent gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: setPlaylistVisibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<setPlaylistVisibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.playlist.visibility: private, unlisted (link) or public. Unlisted and public are admitted only by the KOTOBA-164 consent gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorKind
 * @param {ActionParam.PrimitiveType<"timestamp">} [consentExpiresAt]
 * @param {ActionParam.PrimitiveType<"string">} [consentRecordDigest]
 * @param {ActionParam.ObjectType<Playlist>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"boolean">} ownerConfirmed
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 * @param {ActionParam.PrimitiveType<"string">} visibility
 */
export interface setPlaylistVisibility extends ActionDefinition<setPlaylistVisibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'setPlaylistVisibility';
    description: 'ongaku.playlist.visibility: private, unlisted (link) or public. Unlisted and public are admitted only by the KOTOBA-164 consent gate.';
    displayName: 'Change privacy';
    modifiedEntities: {
      Playlist: {
        created: false;
        modified: true;
      };
    };
    parameters: setPlaylistVisibility.ParamsDefinition;
    rid: 'ri.action.set-playlist-visibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'set-playlist-visibility';

    signatures: setPlaylistVisibility.Signatures;
  };
  apiName: 'setPlaylistVisibility';
  type: 'action';
  unsanitizedApiName: 'set-playlist-visibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const setPlaylistVisibility: setPlaylistVisibility = {
  apiName: 'setPlaylistVisibility',
  type: 'action',
  unsanitizedApiName: 'set-playlist-visibility',
  osdkMetadata: $osdkMetadata,
};

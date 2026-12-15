import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeLibraryGrant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    grantsLibraryRead: {
      displayName: 'GrantsLibraryRead';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    grantsPlayback: {
      displayName: 'GrantsPlayback';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Revoke an active grant, preventing further library reads or playback.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly grantsLibraryRead: ActionParam.PrimitiveType<'boolean'>;

    readonly grantsPlayback: ActionParam.PrimitiveType<'boolean'>;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revoke an active grant, preventing further library reads or playback.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeLibraryGrant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeLibraryGrant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revoke an active grant, preventing further library reads or playback.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"boolean">} grantsLibraryRead
 * @param {ActionParam.PrimitiveType<"boolean">} grantsPlayback
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeLibraryGrant extends ActionDefinition<revokeLibraryGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeLibraryGrant';
    description: 'Revoke an active grant, preventing further library reads or playback.';
    displayName: 'Revoke Library Grant';
    modifiedEntities: {
      LibraryGrant: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeLibraryGrant.ParamsDefinition;
    rid: 'ri.action.revoke-library-grant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-library-grant';

    signatures: revokeLibraryGrant.Signatures;
  };
  apiName: 'revokeLibraryGrant';
  type: 'action';
  unsanitizedApiName: 'revoke-library-grant';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeLibraryGrant: revokeLibraryGrant = {
  apiName: 'revokeLibraryGrant',
  type: 'action',
  unsanitizedApiName: 'revoke-library-grant',
  osdkMetadata: $osdkMetadata,
};

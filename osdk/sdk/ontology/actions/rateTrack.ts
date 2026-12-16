import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rateTrack {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    likeId: {
      displayName: 'LikeId';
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
    rating: {
      displayName: 'Rating';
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
  };

  /**
   * ongaku.like.add: thumbs up or down on a track (one rating per user and track).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly likeId: ActionParam.PrimitiveType<'string'>;

    readonly ownerHandle: ActionParam.PrimitiveType<'string'>;

    readonly rating: ActionParam.PrimitiveType<'string'>;

    readonly trackId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ongaku.like.add: thumbs up or down on a track (one rating per user and track).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rateTrack.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rateTrack.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ongaku.like.add: thumbs up or down on a track (one rating per user and track).
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} likeId
 * @param {ActionParam.PrimitiveType<"string">} ownerHandle
 * @param {ActionParam.PrimitiveType<"string">} rating
 * @param {ActionParam.PrimitiveType<"string">} trackId
 */
export interface rateTrack extends ActionDefinition<rateTrack.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rateTrack';
    description: 'ongaku.like.add: thumbs up or down on a track (one rating per user and track).';
    displayName: 'Like / dislike';
    modifiedEntities: {
      Like: {
        created: true;
        modified: false;
      };
    };
    parameters: rateTrack.ParamsDefinition;
    rid: 'ri.action.rate-track';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rate-track';

    signatures: rateTrack.Signatures;
  };
  apiName: 'rateTrack';
  type: 'action';
  unsanitizedApiName: 'rate-track';
  osdkMetadata: typeof $osdkMetadata;
}

export const rateTrack: rateTrack = {
  apiName: 'rateTrack',
  type: 'action',
  unsanitizedApiName: 'rate-track',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagRegulatoryReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isFlagged: {
      displayName: 'IsFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    peerId: {
      displayName: 'PeerId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulationType: {
      displayName: 'RegulationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: false;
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
   * Flags a regulatory record for additional compliance review under telecom or law-enforcement protocols.
   */
  export interface Params {
    readonly complianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly peerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly regulationType: ActionParam.PrimitiveType<'string'>;

    readonly reviewedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a regulatory record for additional compliance review under telecom or law-enforcement protocols.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagRegulatoryReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagRegulatoryReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a regulatory record for additional compliance review under telecom or law-enforcement protocols.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} complianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlagged]
 * @param {ActionParam.PrimitiveType<"string">} [peerId]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"string">} regulationType
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagRegulatoryReview extends ActionDefinition<flagRegulatoryReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagRegulatoryReview';
    description: 'Flags a regulatory record for additional compliance review under telecom or law-enforcement protocols.';
    displayName: 'Flag Regulatory Review';
    modifiedEntities: {
      RegulatoryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagRegulatoryReview.ParamsDefinition;
    rid: 'ri.action.flag-regulatory-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-regulatory-review';

    signatures: flagRegulatoryReview.Signatures;
  };
  apiName: 'flagRegulatoryReview';
  type: 'action';
  unsanitizedApiName: 'flag-regulatory-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagRegulatoryReview: flagRegulatoryReview = {
  apiName: 'flagRegulatoryReview',
  type: 'action',
  unsanitizedApiName: 'flag-regulatory-review',
  osdkMetadata: $osdkMetadata,
};

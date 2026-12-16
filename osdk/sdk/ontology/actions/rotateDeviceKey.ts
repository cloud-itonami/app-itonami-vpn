import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rotateDeviceKey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deviceId: {
      displayName: 'DeviceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    initiatedBy: {
      displayName: 'InitiatedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    newPublicKey: {
      displayName: 'NewPublicKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    peerId: {
      displayName: 'PeerId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    previousPublicKey: {
      displayName: 'PreviousPublicKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rotatedAt: {
      displayName: 'RotatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rotationEventId: {
      displayName: 'RotationEventId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Initiates a cryptographic key rotation for a device, generating a new keypair and recording the rotation event.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiatedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly newPublicKey: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly peerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly previousPublicKey: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rotatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly rotationEventId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a cryptographic key rotation for a device, generating a new keypair and recording the rotation event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rotateDeviceKey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rotateDeviceKey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a cryptographic key rotation for a device, generating a new keypair and recording the rotation event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deviceId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [initiatedBy]
 * @param {ActionParam.PrimitiveType<"string">} newPublicKey
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [peerId]
 * @param {ActionParam.PrimitiveType<"string">} previousPublicKey
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} rotatedAt
 * @param {ActionParam.PrimitiveType<"string">} rotationEventId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rotateDeviceKey extends ActionDefinition<rotateDeviceKey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rotateDeviceKey';
    description: 'Initiates a cryptographic key rotation for a device, generating a new keypair and recording the rotation event.';
    displayName: 'Rotate Device Key';
    modifiedEntities: {
      KeyRotationEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: rotateDeviceKey.ParamsDefinition;
    rid: 'ri.action.rotate-device-key';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rotate-device-key';

    signatures: rotateDeviceKey.Signatures;
  };
  apiName: 'rotateDeviceKey';
  type: 'action';
  unsanitizedApiName: 'rotate-device-key';
  osdkMetadata: typeof $osdkMetadata;
}

export const rotateDeviceKey: rotateDeviceKey = {
  apiName: 'rotateDeviceKey',
  type: 'action',
  unsanitizedApiName: 'rotate-device-key',
  osdkMetadata: $osdkMetadata,
};

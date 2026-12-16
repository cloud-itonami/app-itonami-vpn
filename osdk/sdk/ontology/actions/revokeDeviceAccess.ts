import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeDeviceAccess {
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
    deploymentId: {
      displayName: 'DeploymentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    deviceHostname: {
      displayName: 'DeviceHostname';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deviceId: {
      displayName: 'DeviceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deviceType: {
      displayName: 'DeviceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enrollmentTimestamp: {
      displayName: 'EnrollmentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    keyRotationCount: {
      displayName: 'KeyRotationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    lastKeyRotation: {
      displayName: 'LastKeyRotation';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Revokes all active VPN peer associations for a device and marks it as revoked, preventing further tunnel establishment.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly deviceHostname: ActionParam.PrimitiveType<'string'>;

    readonly deviceId: ActionParam.PrimitiveType<'string'>;

    readonly deviceType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly keyRotationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly lastKeyRotation?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes all active VPN peer associations for a device and marks it as revoked, preventing further tunnel establishment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeDeviceAccess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeDeviceAccess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes all active VPN peer associations for a device and marks it as revoked, preventing further tunnel establishment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deploymentId]
 * @param {ActionParam.PrimitiveType<"string">} deviceHostname
 * @param {ActionParam.PrimitiveType<"string">} deviceId
 * @param {ActionParam.PrimitiveType<"string">} deviceType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrollmentTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"integer">} [keyRotationCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastKeyRotation]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeDeviceAccess extends ActionDefinition<revokeDeviceAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeDeviceAccess';
    description: 'Revokes all active VPN peer associations for a device and marks it as revoked, preventing further tunnel establishment.';
    displayName: 'Revoke Device Access';
    modifiedEntities: {
      ProvisionedDevice: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeDeviceAccess.ParamsDefinition;
    rid: 'ri.action.revoke-device-access';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-device-access';

    signatures: revokeDeviceAccess.Signatures;
  };
  apiName: 'revokeDeviceAccess';
  type: 'action';
  unsanitizedApiName: 'revoke-device-access';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeDeviceAccess: revokeDeviceAccess = {
  apiName: 'revokeDeviceAccess',
  type: 'action',
  unsanitizedApiName: 'revoke-device-access',
  osdkMetadata: $osdkMetadata,
};

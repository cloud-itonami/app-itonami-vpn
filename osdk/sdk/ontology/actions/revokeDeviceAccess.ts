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
    deviceId: {
      displayName: 'DeviceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deviceName: {
      displayName: 'DeviceName';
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
    keyRotationCount: {
      displayName: 'KeyRotationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    provisionedAt: {
      displayName: 'ProvisionedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Marks a provisioned device as revoked and deactivates all associated VPN peers.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly deviceId: ActionParam.PrimitiveType<'string'>;

    readonly deviceName: ActionParam.PrimitiveType<'string'>;

    readonly deviceType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly keyRotationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly provisionedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a provisioned device as revoked and deactivates all associated VPN peers.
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
 * Marks a provisioned device as revoked and deactivates all associated VPN peers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deploymentId]
 * @param {ActionParam.PrimitiveType<"string">} deviceId
 * @param {ActionParam.PrimitiveType<"string">} deviceName
 * @param {ActionParam.PrimitiveType<"string">} deviceType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [keyRotationCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} provisionedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeDeviceAccess extends ActionDefinition<revokeDeviceAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeDeviceAccess';
    description: 'Marks a provisioned device as revoked and deactivates all associated VPN peers.';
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

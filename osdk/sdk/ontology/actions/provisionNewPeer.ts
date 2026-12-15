import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace provisionNewPeer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allowedIpRange: {
      displayName: 'AllowedIpRange';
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
    endpointAddress: {
      displayName: 'EndpointAddress';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHandshake: {
      displayName: 'LastHandshake';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    peerId: {
      displayName: 'PeerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicKey: {
      displayName: 'PublicKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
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
   * Creates a new WireGuard peer entry and associates it with a provisioned device.
   */
  export interface Params {
    readonly allowedIpRange: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointAddress: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHandshake?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly peerId: ActionParam.PrimitiveType<'string'>;

    readonly publicKey: ActionParam.PrimitiveType<'string'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new WireGuard peer entry and associates it with a provisioned device.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: provisionNewPeer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<provisionNewPeer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new WireGuard peer entry and associates it with a provisioned device.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowedIpRange
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deviceId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointAddress
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHandshake]
 * @param {ActionParam.PrimitiveType<"string">} peerId
 * @param {ActionParam.PrimitiveType<"string">} publicKey
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface provisionNewPeer extends ActionDefinition<provisionNewPeer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionNewPeer';
    description: 'Creates a new WireGuard peer entry and associates it with a provisioned device.';
    displayName: 'Provision New Peer';
    modifiedEntities: {
      VpnPeer: {
        created: true;
        modified: false;
      };
    };
    parameters: provisionNewPeer.ParamsDefinition;
    rid: 'ri.action.provision-new-peer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'provision-new-peer';

    signatures: provisionNewPeer.Signatures;
  };
  apiName: 'provisionNewPeer';
  type: 'action';
  unsanitizedApiName: 'provision-new-peer';
  osdkMetadata: typeof $osdkMetadata;
}

export const provisionNewPeer: provisionNewPeer = {
  apiName: 'provisionNewPeer',
  type: 'action',
  unsanitizedApiName: 'provision-new-peer',
  osdkMetadata: $osdkMetadata,
};

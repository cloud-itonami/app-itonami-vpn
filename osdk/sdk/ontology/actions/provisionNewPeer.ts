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
    endpointAddress: {
      displayName: 'EndpointAddress';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    endpointPort: {
      displayName: 'EndpointPort';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    lastHandshake: {
      displayName: 'LastHandshake';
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
    peerId: {
      displayName: 'PeerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    peerPrivateKeyHash: {
      displayName: 'PeerPrivateKeyHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    peerPublicKey: {
      displayName: 'PeerPublicKey';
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
   * Initiates a new VPN peer provisioning run, generating WireGuard keypairs and registering the peer in the mesh.
   */
  export interface Params {
    readonly allowedIpRange: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointAddress?: ActionParam.PrimitiveType<'string'> | null;

    readonly endpointPort?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastHandshake?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly peerId: ActionParam.PrimitiveType<'string'>;

    readonly peerPrivateKeyHash: ActionParam.PrimitiveType<'string'>;

    readonly peerPublicKey: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new VPN peer provisioning run, generating WireGuard keypairs and registering the peer in the mesh.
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
 * Initiates a new VPN peer provisioning run, generating WireGuard keypairs and registering the peer in the mesh.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowedIpRange
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deviceId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [endpointAddress]
 * @param {ActionParam.PrimitiveType<"integer">} [endpointPort]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHandshake]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} peerId
 * @param {ActionParam.PrimitiveType<"string">} peerPrivateKeyHash
 * @param {ActionParam.PrimitiveType<"string">} peerPublicKey
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface provisionNewPeer extends ActionDefinition<provisionNewPeer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionNewPeer';
    description: 'Initiates a new VPN peer provisioning run, generating WireGuard keypairs and registering the peer in the mesh.';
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

import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProvisionedDevice } from './ProvisionedDevice.js';
import type { ProvisioningRun } from './ProvisioningRun.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace VpnPeer {
  export type PropertyKeys =
    | 'allowedIpRange'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'deviceId'
    | 'egressPermitted'
    | 'endpointAddress'
    | 'endpointPort'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastHandshake'
    | 'ontologyVerificationState'
    | 'peerId'
    | 'peerPrivateKeyHash'
    | 'peerPublicKey'
    | 'repositoryAnchorId'
    | 'runId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly device: $SingleLinkAccessor<ProvisionedDevice>;
    readonly provisioningRun: $SingleLinkAccessor<ProvisioningRun>;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllowedIpRange'
     */
    readonly allowedIpRange: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceId'
     */
    readonly deviceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndpointAddress'
     */
    readonly endpointAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndpointPort'
     */
    readonly endpointPort: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHandshake'
     */
    readonly lastHandshake: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PeerId'
     */
    readonly peerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PeerPrivateKeyHash'
     */
    readonly peerPrivateKeyHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PeerPublicKey'
     */
    readonly peerPublicKey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VpnPeer, VpnPeer.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VpnPeer.Props = keyof VpnPeer.Props,
  > = $Osdk.Instance<VpnPeer, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VpnPeer.Props = keyof VpnPeer.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VpnPeer extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VpnPeer';
  primaryKeyApiName: 'peerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VpnPeer.ObjectSet;
    props: VpnPeer.Props;
    linksType: VpnPeer.Links;
    strictProps: VpnPeer.StrictProps;
    requiredProps: 'peerId';
    apiName: 'VpnPeer';
    description: 'A provisioned WireGuard peer endpoint representing a device or agent connected to the Itonami VPN mesh.';
    displayName: 'VPN Peer';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      device: $ObjectMetadata.Link<ProvisionedDevice, false>;
      provisioningRun: $ObjectMetadata.Link<ProvisioningRun, false>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'peerId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllowedIpRange'
       */
      allowedIpRange: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceId'
       */
      deviceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndpointAddress'
       */
      endpointAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndpointPort'
       */
      endpointPort: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHandshake'
       */
      lastHandshake: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeerId'
       */
      peerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeerPrivateKeyHash'
       */
      peerPrivateKeyHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeerPublicKey'
       */
      peerPublicKey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VpnPeer';
    status: 'ACTIVE';
    titleProperty: 'peerId';
    type: 'object';
    visibility: undefined;
  };
}

export const VpnPeer = {
  type: 'object',
  apiName: 'VpnPeer',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'peerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VpnPeer',
  },
} satisfies VpnPeer & { internalDoNotUseMetadata: { rid: string } } as VpnPeer;

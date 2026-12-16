import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VpnPeer } from './VpnPeer.js';
import type { KeyRotationEvent } from './KeyRotationEvent.js';
import type { RegulatoryRecord } from './RegulatoryRecord.js';
import type { AgentDeployment } from './AgentDeployment.js';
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

export namespace ProvisionedDevice {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'deploymentId'
    | 'deviceHostname'
    | 'deviceId'
    | 'deviceType'
    | 'egressPermitted'
    | 'enrollmentTimestamp'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRevoked'
    | 'keyRotationCount'
    | 'lastKeyRotation'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly device: $SingleLinkAccessor<AgentDeployment>;
    readonly peers: VpnPeer.ObjectSet;
    readonly regulatoryRecords: RegulatoryRecord.ObjectSet;
    readonly rotationEvents: KeyRotationEvent.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'DeploymentId'
     */
    readonly deploymentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceHostname'
     */
    readonly deviceHostname: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceId'
     */
    readonly deviceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DeviceType'
     */
    readonly deviceType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnrollmentTimestamp'
     */
    readonly enrollmentTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsRevoked'
     */
    readonly isRevoked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KeyRotationCount'
     */
    readonly keyRotationCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastKeyRotation'
     */
    readonly lastKeyRotation: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProvisionedDevice, ProvisionedDevice.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProvisionedDevice.Props = keyof ProvisionedDevice.Props,
  > = $Osdk.Instance<ProvisionedDevice, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProvisionedDevice.Props = keyof ProvisionedDevice.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProvisionedDevice extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProvisionedDevice';
  primaryKeyApiName: 'deviceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProvisionedDevice.ObjectSet;
    props: ProvisionedDevice.Props;
    linksType: ProvisionedDevice.Links;
    strictProps: ProvisionedDevice.StrictProps;
    requiredProps: 'deviceId';
    apiName: 'ProvisionedDevice';
    description: 'A physical or virtual device enrolled in the Itonami VPN platform with managed cryptographic identity.';
    displayName: 'Provisioned Device';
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
      device: $ObjectMetadata.Link<AgentDeployment, false>;
      peers: $ObjectMetadata.Link<VpnPeer, true>;
      regulatoryRecords: $ObjectMetadata.Link<RegulatoryRecord, true>;
      rotationEvents: $ObjectMetadata.Link<KeyRotationEvent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'deviceId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'DeploymentId'
       */
      deploymentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceHostname'
       */
      deviceHostname: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceId'
       */
      deviceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceType'
       */
      deviceType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnrollmentTimestamp'
       */
      enrollmentTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsRevoked'
       */
      isRevoked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KeyRotationCount'
       */
      keyRotationCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastKeyRotation'
       */
      lastKeyRotation: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProvisionedDevice';
    status: 'ACTIVE';
    titleProperty: 'deviceId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProvisionedDevice = {
  type: 'object',
  apiName: 'ProvisionedDevice',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'deviceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProvisionedDevice',
  },
} satisfies ProvisionedDevice & { internalDoNotUseMetadata: { rid: string } } as ProvisionedDevice;

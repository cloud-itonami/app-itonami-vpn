import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-vpn under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVpnPeer = defineObject({
  apiName: "VpnPeer",
  displayName: "VPN Peer",
  pluralDisplayName: "VPN Peers",
  description: "A WireGuard peer entry representing a provisioned VPN connection endpoint.",
  primaryKeyPropertyApiName: "peerId",
  titlePropertyApiName: "peerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    peerId: str(),
    publicKey: str(),
    allowedIpRange: str(),
    endpointAddress: str(),
    lastHandshake: ts(),
    isActive: bool(),
    deviceId: str(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvisionedDevice = defineObject({
  apiName: "ProvisionedDevice",
  displayName: "Provisioned Device",
  pluralDisplayName: "Provisioned Devices",
  description: "A physical or virtual device that has been onboarded onto the Itonami VPN network.",
  primaryKeyPropertyApiName: "deviceId",
  titlePropertyApiName: "deviceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deviceId: str(),
    deviceName: str(),
    deviceType: str(),
    provisionedAt: ts(),
    revokedAt: ts(),
    keyRotationCount: int(),
    deploymentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryRecord = defineObject({
  apiName: "RegulatoryRecord",
  displayName: "Regulatory Record",
  pluralDisplayName: "Regulatory Records",
  description: "A compliance record tracking telecom regulatory obligations such as law-enforcement interception and telecom business reporting.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    regulationType: str(),
    complianceStatus: str(),
    reviewedAt: ts(),
    isFlagged: bool(),
    peerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvisioningRun = defineObject({
  apiName: "ProvisioningRun",
  displayName: "Provisioning Run",
  pluralDisplayName: "Provisioning Runs",
  description: "A single execution of the provisioning pipeline that creates or updates VPN peer configurations.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    status: str(),
    peersProcessed: int(),
    errorCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKeyRotationEvent = defineObject({
  apiName: "KeyRotationEvent",
  displayName: "Key Rotation Event",
  pluralDisplayName: "Key Rotation Events",
  description: "An event recording a cryptographic key rotation for a device or peer.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    oldPublicKey: str(),
    newPublicKey: str(),
    rotatedAt: ts(),
    initiatedBy: str(),
    deviceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentDeployment = defineObject({
  apiName: "AgentDeployment",
  displayName: "Agent Deployment",
  pluralDisplayName: "Agent Deployments",
  description: "A deployment record for the wg-agent component on a target host.",
  primaryKeyPropertyApiName: "deploymentId",
  titlePropertyApiName: "deploymentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deploymentId: str(),
    targetHost: str(),
    deployedAt: ts(),
    agentVersion: str(),
    isHealthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeviceHasPeer = defineLink({
  apiName: "deviceHasPeer",
  one: {
    object: objProvisionedDevice,
    metadata: {
      apiName: "peers",
      displayName: "peers",
      pluralDisplayName: "peers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVpnPeer,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deviceId",
});

export const linkPeerCoveredByRegulation = defineLink({
  apiName: "peerCoveredByRegulation",
  one: {
    object: objVpnPeer,
    metadata: {
      apiName: "regulatoryRecords",
      displayName: "regulatoryRecords",
      pluralDisplayName: "regulatoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRecord,
    metadata: {
      apiName: "peer",
      displayName: "peer",
      pluralDisplayName: "peer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "peerId",
});

export const linkRunProcessedPeer = defineLink({
  apiName: "runProcessedPeer",
  one: {
    object: objProvisioningRun,
    metadata: {
      apiName: "processedPeers",
      displayName: "processedPeers",
      pluralDisplayName: "processedPeers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVpnPeer,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkDeviceHasRotationEvent = defineLink({
  apiName: "deviceHasRotationEvent",
  one: {
    object: objProvisionedDevice,
    metadata: {
      apiName: "rotationEvents",
      displayName: "rotationEvents",
      pluralDisplayName: "rotationEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeyRotationEvent,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deviceId",
});

export const linkAgentDeployedForDevice = defineLink({
  apiName: "agentDeployedForDevice",
  one: {
    object: objAgentDeployment,
    metadata: {
      apiName: "managedDevices",
      displayName: "managedDevices",
      pluralDisplayName: "managedDevices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvisionedDevice,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deploymentId",
});

export const actionProvisionNewPeer = defineCreateObjectAction({
  objectType: objVpnPeer,
  apiName: "provision-new-peer",
  displayName: "Provision New Peer",
  description: "Creates a new WireGuard peer entry and associates it with a provisioned device.",
  status: "active",
  parameterConfiguration: {
    peerId: reqStr(),
    publicKey: reqStr(),
    allowedIpRange: reqStr(),
    endpointAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeDeviceAccess = defineCreateObjectAction({
  objectType: objProvisionedDevice,
  apiName: "revoke-device-access",
  displayName: "Revoke Device Access",
  description: "Marks a provisioned device as revoked and deactivates all associated VPN peers.",
  status: "active",
  parameterConfiguration: {
    deviceId: reqStr(),
    deviceName: reqStr(),
    deviceType: reqStr(),
    provisionedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateDeviceKey = defineCreateObjectAction({
  objectType: objKeyRotationEvent,
  apiName: "rotate-device-key",
  displayName: "Rotate Device Key",
  description: "Initiates a cryptographic key rotation for a device and records the rotation event.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    oldPublicKey: reqStr(),
    newPublicKey: reqStr(),
    rotatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRegulatoryReview = defineCreateObjectAction({
  objectType: objRegulatoryRecord,
  apiName: "flag-regulatory-review",
  displayName: "Flag Regulatory Review",
  description: "Flags a regulatory record for additional compliance review under telecom or law-enforcement protocols.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    regulationType: reqStr(),
    complianceStatus: reqStr(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWgAgent = defineCreateObjectAction({
  objectType: objAgentDeployment,
  apiName: "deploy-wg-agent",
  displayName: "Deploy WG Agent",
  description: "Triggers deployment of the wg-agent to a target host and records the deployment.",
  status: "active",
  parameterConfiguration: {
    deploymentId: reqStr(),
    targetHost: reqStr(),
    deployedAt: reqTs(),
    agentVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

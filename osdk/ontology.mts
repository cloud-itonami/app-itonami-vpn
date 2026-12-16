import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVpnPeer = defineObject({
  apiName: "VpnPeer",
  displayName: "VPN Peer",
  pluralDisplayName: "VPN Peers",
  description: "A provisioned WireGuard peer endpoint representing a device or agent connected to the Itonami VPN mesh.",
  primaryKeyPropertyApiName: "peerId",
  titlePropertyApiName: "peerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    peerId: str(),
    peerPublicKey: str(),
    peerPrivateKeyHash: str(),
    allowedIpRange: str(),
    endpointAddress: str(),
    endpointPort: int(),
    lastHandshake: ts(),
    deviceId: str(),
    runId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvisionedDevice = defineObject({
  apiName: "ProvisionedDevice",
  displayName: "Provisioned Device",
  pluralDisplayName: "Provisioned Devices",
  description: "A physical or virtual device enrolled in the Itonami VPN platform with managed cryptographic identity.",
  primaryKeyPropertyApiName: "deviceId",
  titlePropertyApiName: "deviceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deviceId: str(),
    deviceHostname: str(),
    deviceType: str(),
    enrollmentTimestamp: ts(),
    keyRotationCount: int(),
    lastKeyRotation: ts(),
    isRevoked: bool(),
    deploymentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvisioningRun = defineObject({
  apiName: "ProvisioningRun",
  displayName: "Provisioning Run",
  pluralDisplayName: "Provisioning Runs",
  description: "An orchestrated execution of the VPN peer provisioning pipeline, tracking lifecycle from initiation to completion.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    status: str(),
    targetDeviceId: str(),
    operatorId: str(),
    errorLog: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKeyRotationEvent = defineObject({
  apiName: "KeyRotationEvent",
  displayName: "Key Rotation Event",
  pluralDisplayName: "Key Rotation Events",
  description: "A record of a cryptographic key rotation event for a device or peer, ensuring forward secrecy.",
  primaryKeyPropertyApiName: "rotationEventId",
  titlePropertyApiName: "rotationEventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    rotationEventId: str(),
    previousPublicKey: str(),
    newPublicKey: str(),
    rotatedAt: ts(),
    initiatedBy: str(),
    deviceId: str(),
    peerId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryRecord = defineObject({
  apiName: "RegulatoryRecord",
  displayName: "Regulatory Record",
  pluralDisplayName: "Regulatory Records",
  description: "A compliance record tracking regulatory review, telecom reporting obligations, and law enforcement protocol adherence.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    reviewType: str(),
    submittedAt: ts(),
    reviewStatus: str(),
    reviewerId: str(),
    relatedDeviceId: str(),
    relatedPeerId: str(),
    deviceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentDeployment = defineObject({
  apiName: "AgentDeployment",
  displayName: "Agent Deployment",
  pluralDisplayName: "Agent Deployments",
  description: "A record of a wg-agent deployment to a target host, tracking installation, configuration, and operational status.",
  primaryKeyPropertyApiName: "deploymentId",
  titlePropertyApiName: "deploymentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deploymentId: str(),
    targetHost: str(),
    deployedAt: ts(),
    agentVersion: str(),
    installScriptHash: str(),
    isOperational: bool(),
    lastHeartbeat: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkProvisioningRunCreatedPeer = defineLink({
  apiName: "provisioningRunCreatedPeer",
  one: {
    object: objProvisioningRun,
    metadata: {
      apiName: "createdPeers",
      displayName: "createdPeers",
      pluralDisplayName: "createdPeers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVpnPeer,
    metadata: {
      apiName: "provisioningRun",
      displayName: "provisioningRun",
      pluralDisplayName: "provisioningRun",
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

export const linkDeviceUnderRegulatoryReview = defineLink({
  apiName: "deviceUnderRegulatoryReview",
  one: {
    object: objProvisionedDevice,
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
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deviceId",
});

export const linkAgentDeployedOnDevice = defineLink({
  apiName: "agentDeployedOnDevice",
  one: {
    object: objAgentDeployment,
    metadata: {
      apiName: "deployments",
      displayName: "deployments",
      pluralDisplayName: "deployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvisionedDevice,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deploymentId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiVpnProvisioningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiVpnProvisioningGovernedRecords",
      displayName: "itonamiVpnProvisioningGovernedRecords",
      pluralDisplayName: "itonamiVpnProvisioningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVpnPeer,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiVpnProvisioningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiVpnProvisioningDomainItems",
      displayName: "itonamiVpnProvisioningDomainItems",
      pluralDisplayName: "itonamiVpnProvisioningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVpnPeer,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProvisionNewPeer = defineCreateObjectAction({
  objectType: objVpnPeer,
  apiName: "provision-new-peer",
  displayName: "Provision New Peer",
  description: "Initiates a new VPN peer provisioning run, generating WireGuard keypairs and registering the peer in the mesh.",
  status: "active",
  parameterConfiguration: {
    peerId: reqStr(),
    peerPublicKey: reqStr(),
    peerPrivateKeyHash: reqStr(),
    allowedIpRange: reqStr(),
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
  description: "Revokes all active VPN peer associations for a device and marks it as revoked, preventing further tunnel establishment.",
  status: "active",
  parameterConfiguration: {
    deviceId: reqStr(),
    deviceHostname: reqStr(),
    deviceType: reqStr(),
    enrollmentTimestamp: reqTs(),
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
  description: "Initiates a cryptographic key rotation for a device, generating a new keypair and recording the rotation event.",
  status: "active",
  parameterConfiguration: {
    rotationEventId: reqStr(),
    previousPublicKey: reqStr(),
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
  description: "Flags a regulatory record for escalation and initiates formal review under telecom or law enforcement protocols.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    reviewType: reqStr(),
    submittedAt: reqTs(),
    reviewStatus: reqStr(),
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
  description: "Deploys the wg-agent to a target host, configuring it to manage VPN peer connectivity for the associated device.",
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

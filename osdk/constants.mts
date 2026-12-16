export const REPO_FULL_NAME = "cloud-itonami/app-itonami-vpn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-vpn-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamivpnprovisioning" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVpn" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami VPN Provisioning Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for WireGuard VPN peer provisioning, device lifecycle management, regulatory compliance, and key rotation across the Itonami VPN platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiVpnProvisioningToRepositoryAnchor",
    "fromObject": "VpnPeer",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiVpnProvisioningToCanonicalParent",
    "fromObject": "VpnPeer",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-vpn-provisioning-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VpnPeer": "peerId",
  "ProvisionedDevice": "deviceId",
  "ProvisioningRun": "runId",
  "KeyRotationEvent": "rotationEventId",
  "RegulatoryRecord": "recordId",
  "AgentDeployment": "deploymentId"
} as const;
export const ACTION_BINDINGS = {
  "provision-new-peer": {
    "objectType": "VpnPeer",
    "primaryKey": "peerId"
  },
  "revoke-device-access": {
    "objectType": "ProvisionedDevice",
    "primaryKey": "deviceId"
  },
  "rotate-device-key": {
    "objectType": "KeyRotationEvent",
    "primaryKey": "rotationEventId"
  },
  "flag-regulatory-review": {
    "objectType": "RegulatoryRecord",
    "primaryKey": "recordId"
  },
  "deploy-wg-agent": {
    "objectType": "AgentDeployment",
    "primaryKey": "deploymentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

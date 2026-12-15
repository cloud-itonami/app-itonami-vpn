export const REPO_FULL_NAME = "cloud-itonami/app-itonami-vpn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-vpn-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamivpnprovisioning" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVpn" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami VPN Provisioning Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing WireGuard VPN peer provisioning, device lifecycle, and regulatory compliance across the Itonami VPN platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "RegulatoryRecord": "recordId",
  "ProvisioningRun": "runId",
  "KeyRotationEvent": "eventId",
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
    "primaryKey": "eventId"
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

<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-vpn — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-vpn-v1`
- **Display Name**: Itonami VPN Provisioning Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiVpnProvisioningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiVpnProvisioningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VpnPeer` (PK: `peerId`) — A provisioned WireGuard peer endpoint representing a device or agent connected to the Itonami VPN mesh.
- `ProvisionedDevice` (PK: `deviceId`) — A physical or virtual device enrolled in the Itonami VPN platform with managed cryptographic identity.
- `ProvisioningRun` (PK: `runId`) — An orchestrated execution of the VPN peer provisioning pipeline, tracking lifecycle from initiation to completion.
- `KeyRotationEvent` (PK: `rotationEventId`) — A record of a cryptographic key rotation event for a device or peer, ensuring forward secrecy.
- `RegulatoryRecord` (PK: `recordId`) — A compliance record tracking regulatory review, telecom reporting obligations, and law enforcement protocol adherence.
- `AgentDeployment` (PK: `deploymentId`) — A record of a wg-agent deployment to a target host, tracking installation, configuration, and operational status.

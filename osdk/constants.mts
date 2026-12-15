export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1820" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-182-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mediareproductionplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1820" as const;
export const ONTOLOGY_DISPLAY_NAME = "Media Reproduction Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 1820 media-reproduction-plant operations: production-batch logging, duplication-line maintenance, safety-concern flagging, and outbound reproduced-media shipment coordination governe" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/media-reproduction-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "entityId",
  "DuplicationLineEquipment": "entityId",
  "SafetyConcernFlag": "entityId",
  "ReproducedMediaShipment": "entityId",
  "AuditLedgerEntry": "entityId",
  "MaintenanceSchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "coordinate-outbound-shipment": {
    "objectType": "ReproducedMediaShipment",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

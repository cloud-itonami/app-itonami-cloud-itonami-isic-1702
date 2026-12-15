export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1702" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-170-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.corrugatedpackagingplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1702" as const;
export const ONTOLOGY_DISPLAY_NAME = "Corrugated Packaging Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 1702 corrugated-board/box plant operations coordination covering production batches, quality testing, maintenance scheduling, safety concerns, and outbound shipments." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/corrugated-packaging-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "MaintenanceSchedule": "scheduleId",
  "SafetyConcern": "concernId",
  "OutboundShipment": "shipmentId",
  "CorrugatorLine": "lineId",
  "QualityTestRecord": "testRecordId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "dispatch-outbound-shipment": {
    "objectType": "OutboundShipment",
    "primaryKey": "shipmentId"
  },
  "record-quality-test": {
    "objectType": "QualityTestRecord",
    "primaryKey": "testRecordId"
  },
  "update-line-status": {
    "objectType": "CorrugatorLine",
    "primaryKey": "lineId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

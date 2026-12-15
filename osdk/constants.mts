export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7232" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-723-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aerocoordisco7232" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7232" as const;
export const ONTOLOGY_DISPLAY_NAME = "Aircraft Engine Maintenance-Bay Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a governor-gated actor that coordinates maintenance-bay scheduling, work-record logging, safety-concern flagging, and parts/consumables order coordination for aircraft engine mechanics an" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aero-coord-isco-7232-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MaintenanceBay": "bayId",
  "WorkRecord": "recordId",
  "CrewAssignment": "assignmentId",
  "SafetyConcern": "concernId",
  "PartsOrder": "orderId",
  "GovernorLog": "logEntryId"
} as const;
export const ACTION_BINDINGS = {
  "log-bay-schedule": {
    "objectType": "WorkRecord",
    "primaryKey": "recordId"
  },
  "assign-crew-to-bay": {
    "objectType": "CrewAssignment",
    "primaryKey": "assignmentId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "coordinate-parts-order": {
    "objectType": "PartsOrder",
    "primaryKey": "orderId"
  },
  "record-governor-decision": {
    "objectType": "GovernorLog",
    "primaryKey": "logEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

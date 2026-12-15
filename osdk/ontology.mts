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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7232 under ADR-2608130100 and ADR-0093.",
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

export const objMaintenanceBay = defineObject({
  apiName: "MaintenanceBay",
  displayName: "Maintenance Bay",
  pluralDisplayName: "Maintenance Bays",
  description: "A physical maintenance bay within an aircraft-engine maintenance facility, tracked for scheduling and occupancy.",
  primaryKeyPropertyApiName: "bayId",
  titlePropertyApiName: "bayId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bayId: str(),
    bayCode: str(),
    facilityName: str(),
    capacity: int(),
    isOperational: bool(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkRecord = defineObject({
  apiName: "WorkRecord",
  displayName: "Work Record",
  pluralDisplayName: "Work Records",
  description: "A logged record of maintenance-bay scheduling activity, work assignment, or coordination event — not an airworthiness clearance.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    recordType: str(),
    summary: str(),
    loggedAt: ts(),
    isVerified: bool(),
    priorityLevel: int(),
    bayId: str(),
    logEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewAssignment = defineObject({
  apiName: "CrewAssignment",
  displayName: "Crew Assignment",
  pluralDisplayName: "Crew Assignments",
  description: "An assignment linking a maintenance crew member to a scheduled bay and time window.",
  primaryKeyPropertyApiName: "assignmentId",
  titlePropertyApiName: "assignmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assignmentId: str(),
    crewMemberId: str(),
    crewRole: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    isConfirmed: bool(),
    bayId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety concern raised during bay coordination — tracked for escalation but never resolved as an airworthiness decision.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernCategory: str(),
    severity: int(),
    raisedAt: ts(),
    isEscalated: bool(),
    description: str(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartsOrder = defineObject({
  apiName: "PartsOrder",
  displayName: "Parts Order",
  pluralDisplayName: "Parts Orders",
  description: "A parts or consumables order coordinated by the scheduling/logistics actor for bay operations.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    orderStatus: str(),
    itemDescription: str(),
    quantity: int(),
    estimatedArrival: ts(),
    totalCost: dbl(),
    bayId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorLog = defineObject({
  apiName: "GovernorLog",
  displayName: "Governor Log",
  pluralDisplayName: "Governor Logs",
  description: "An immutable audit-ledger entry produced by the aero-coord-governor actor for every gated action.",
  primaryKeyPropertyApiName: "logEntryId",
  titlePropertyApiName: "logEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logEntryId: str(),
    actionId: str(),
    governorDecision: str(),
    loggedAt: ts(),
    isImmutable: bool(),
    actorIdentity: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBayWorkRecords = defineLink({
  apiName: "bayWorkRecords",
  one: {
    object: objMaintenanceBay,
    metadata: {
      apiName: "workRecords",
      displayName: "workRecords",
      pluralDisplayName: "workRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkRecord,
    metadata: {
      apiName: "bay",
      displayName: "bay",
      pluralDisplayName: "bay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bayId",
});

export const linkBayCrewAssignments = defineLink({
  apiName: "bayCrewAssignments",
  one: {
    object: objMaintenanceBay,
    metadata: {
      apiName: "crewAssignments",
      displayName: "crewAssignments",
      pluralDisplayName: "crewAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewAssignment,
    metadata: {
      apiName: "bay",
      displayName: "bay",
      pluralDisplayName: "bay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bayId",
});

export const linkWorkRecordSafetyConcerns = defineLink({
  apiName: "workRecordSafetyConcerns",
  one: {
    object: objWorkRecord,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "workRecord",
      displayName: "workRecord",
      pluralDisplayName: "workRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const linkBayPartsOrders = defineLink({
  apiName: "bayPartsOrders",
  one: {
    object: objMaintenanceBay,
    metadata: {
      apiName: "partsOrders",
      displayName: "partsOrders",
      pluralDisplayName: "partsOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsOrder,
    metadata: {
      apiName: "bay",
      displayName: "bay",
      pluralDisplayName: "bay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bayId",
});

export const linkGovernorLogEntries = defineLink({
  apiName: "governorLogEntries",
  one: {
    object: objGovernorLog,
    metadata: {
      apiName: "loggedWorkRecords",
      displayName: "loggedWorkRecords",
      pluralDisplayName: "loggedWorkRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkRecord,
    metadata: {
      apiName: "governorLog",
      displayName: "governorLog",
      pluralDisplayName: "governorLog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "logEntryId",
});

export const actionLogBaySchedule = defineCreateObjectAction({
  objectType: objWorkRecord,
  apiName: "log-bay-schedule",
  displayName: "Log Bay Schedule",
  description: "Creates a new work record documenting a maintenance-bay scheduling event, gated by the governor actor.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    recordType: reqStr(),
    summary: reqStr(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToBay = defineCreateObjectAction({
  objectType: objCrewAssignment,
  apiName: "assign-crew-to-bay",
  displayName: "Assign Crew to Bay",
  description: "Creates a crew assignment linking a crew member to a specific maintenance bay and time window.",
  status: "active",
  parameterConfiguration: {
    assignmentId: reqStr(),
    crewMemberId: reqStr(),
    crewRole: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raises a new safety concern against a work record, triggering governor escalation review.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernCategory: reqStr(),
    severity: reqInt(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinatePartsOrder = defineCreateObjectAction({
  objectType: objPartsOrder,
  apiName: "coordinate-parts-order",
  displayName: "Coordinate Parts Order",
  description: "Initiates or updates a parts/consumables order for a maintenance bay, coordinated by the logistics actor.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderStatus: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorLog,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Appends an immutable audit-ledger entry recording the governor's decision on a gated action.",
  status: "active",
  parameterConfiguration: {
    logEntryId: reqStr(),
    actionId: reqStr(),
    governorDecision: reqStr(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

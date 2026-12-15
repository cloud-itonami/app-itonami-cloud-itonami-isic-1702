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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1702 under ADR-2608130100 and ADR-0093.",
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

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A corrugating or converting batch record tracking board/container grade, quantity, and output quality metrics.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    boardGrade: str(),
    containerType: str(),
    quantityProduced: int(),
    burstStrengthKpa: dbl(),
    edgeCrushTestN: dbl(),
    batchTimestamp: ts(),
    lineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "Scheduled maintenance event for corrugator, printer-slotter, flexo-folder-gluer, or die-cutter equipment.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    equipmentId: str(),
    maintenanceType: str(),
    scheduledDate: ts(),
    estimatedDurationHours: dbl(),
    completed: bool(),
    technicianId: str(),
    lineId: str(),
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
  description: "A flagged safety concern related to plant operations, equipment, or worker conditions.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    severity: str(),
    description: str(),
    reportedBy: str(),
    reportedAt: ts(),
    resolved: bool(),
    relatedEquipmentId: str(),
    lineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutboundShipment = defineObject({
  apiName: "OutboundShipment",
  displayName: "Outbound Shipment",
  pluralDisplayName: "Outbound Shipments",
  description: "A shipment record for corrugated-board sheets or boxes dispatched from the plant.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destinationAddress: str(),
    totalQuantity: int(),
    shippingDate: ts(),
    carrierName: str(),
    trackingNumber: str(),
    delivered: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorrugatorLine = defineObject({
  apiName: "CorrugatorLine",
  displayName: "Corrugator Line",
  pluralDisplayName: "Corrugator Lines",
  description: "A corrugating or converting line (corrugator, printer-slotter, flexo-folder-gluer, die-cutter) within the plant.",
  primaryKeyPropertyApiName: "lineId",
  titlePropertyApiName: "lineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineId: str(),
    lineName: str(),
    lineType: str(),
    operationalStatus: str(),
    lastMaintenanceDate: ts(),
    maxSpeedMpm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityTestRecord = defineObject({
  apiName: "QualityTestRecord",
  displayName: "Quality Test Record",
  pluralDisplayName: "Quality Test Records",
  description: "An individual quality test measurement (burst strength, edge crush test, etc.) associated with a production batch.",
  primaryKeyPropertyApiName: "testRecordId",
  titlePropertyApiName: "testRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    testRecordId: str(),
    testType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    testedAt: ts(),
    passed: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchQualityTests = defineLink({
  apiName: "batchQualityTests",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "qualityTestRecords",
      displayName: "qualityTestRecords",
      pluralDisplayName: "qualityTestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityTestRecord,
    metadata: {
      apiName: "productionBatch",
      displayName: "productionBatch",
      pluralDisplayName: "productionBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkLineMaintenanceSchedules = defineLink({
  apiName: "lineMaintenanceSchedules",
  one: {
    object: objCorrugatorLine,
    metadata: {
      apiName: "maintenanceSchedules",
      displayName: "maintenanceSchedules",
      pluralDisplayName: "maintenanceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "corrugatorLine",
      displayName: "corrugatorLine",
      pluralDisplayName: "corrugatorLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lineId",
});

export const linkLineProductionBatches = defineLink({
  apiName: "lineProductionBatches",
  one: {
    object: objCorrugatorLine,
    metadata: {
      apiName: "productionBatches",
      displayName: "productionBatches",
      pluralDisplayName: "productionBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "corrugatorLine",
      displayName: "corrugatorLine",
      pluralDisplayName: "corrugatorLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lineId",
});

export const linkBatchOutboundShipments = defineLink({
  apiName: "batchOutboundShipments",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "outboundShipments",
      displayName: "outboundShipments",
      pluralDisplayName: "outboundShipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutboundShipment,
    metadata: {
      apiName: "productionBatch",
      displayName: "productionBatch",
      pluralDisplayName: "productionBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkLineSafetyConcerns = defineLink({
  apiName: "lineSafetyConcerns",
  one: {
    object: objCorrugatorLine,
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
      apiName: "corrugatorLine",
      displayName: "corrugatorLine",
      pluralDisplayName: "corrugatorLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lineId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create a new production batch record with board/container grade, quantity, and quality data.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    boardGrade: reqStr(),
    containerType: reqStr(),
    quantityProduced: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-maintenance",
  displayName: "Schedule Maintenance",
  description: "Create or update a maintenance schedule entry for a corrugator or converting line.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    equipmentId: reqStr(),
    maintenanceType: reqStr(),
    scheduledDate: reqTs(),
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
  description: "Raise a new safety concern with severity classification and description.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchOutboundShipment = defineCreateObjectAction({
  objectType: objOutboundShipment,
  apiName: "dispatch-outbound-shipment",
  displayName: "Dispatch Outbound Shipment",
  description: "Create a new outbound shipment record linking production batches to a destination.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destinationAddress: reqStr(),
    totalQuantity: reqInt(),
    shippingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityTest = defineCreateObjectAction({
  objectType: objQualityTestRecord,
  apiName: "record-quality-test",
  displayName: "Record Quality Test",
  description: "Log an individual quality test measurement against a production batch.",
  status: "active",
  parameterConfiguration: {
    testRecordId: reqStr(),
    testType: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateLineStatus = defineCreateObjectAction({
  objectType: objCorrugatorLine,
  apiName: "update-line-status",
  displayName: "Update Line Status",
  description: "Update the operational status of a corrugator or converting line.",
  status: "active",
  parameterConfiguration: {
    lineId: reqStr(),
    lineName: reqStr(),
    lineType: reqStr(),
    operationalStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

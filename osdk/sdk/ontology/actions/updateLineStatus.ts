import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateLineStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastMaintenanceDate: {
      displayName: 'LastMaintenanceDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lineId: {
      displayName: 'LineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lineName: {
      displayName: 'LineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lineType: {
      displayName: 'LineType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxSpeedMpm: {
      displayName: 'MaxSpeedMpm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Update the operational status of a corrugator or converting line.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastMaintenanceDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lineId: ActionParam.PrimitiveType<'string'>;

    readonly lineName: ActionParam.PrimitiveType<'string'>;

    readonly lineType: ActionParam.PrimitiveType<'string'>;

    readonly maxSpeedMpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly operationalStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the operational status of a corrugator or converting line.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateLineStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateLineStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the operational status of a corrugator or converting line.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenanceDate]
 * @param {ActionParam.PrimitiveType<"string">} lineId
 * @param {ActionParam.PrimitiveType<"string">} lineName
 * @param {ActionParam.PrimitiveType<"string">} lineType
 * @param {ActionParam.PrimitiveType<"double">} [maxSpeedMpm]
 * @param {ActionParam.PrimitiveType<"string">} operationalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateLineStatus extends ActionDefinition<updateLineStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateLineStatus';
    description: 'Update the operational status of a corrugator or converting line.';
    displayName: 'Update Line Status';
    modifiedEntities: {
      CorrugatorLine: {
        created: true;
        modified: false;
      };
    };
    parameters: updateLineStatus.ParamsDefinition;
    rid: 'ri.action.update-line-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-line-status';

    signatures: updateLineStatus.Signatures;
  };
  apiName: 'updateLineStatus';
  type: 'action';
  unsanitizedApiName: 'update-line-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateLineStatus: updateLineStatus = {
  apiName: 'updateLineStatus',
  type: 'action',
  unsanitizedApiName: 'update-line-status',
  osdkMetadata: $osdkMetadata,
};

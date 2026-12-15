import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logProductionBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchTimestamp: {
      displayName: 'BatchTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    boardGrade: {
      displayName: 'BoardGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    burstStrengthKpa: {
      displayName: 'BurstStrengthKpa';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    containerType: {
      displayName: 'ContainerType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeCrushTestN: {
      displayName: 'EdgeCrushTestN';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    lineId: {
      displayName: 'LineId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantityProduced: {
      displayName: 'QuantityProduced';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Create a new production batch record with board/container grade, quantity, and quality data.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly batchTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly boardGrade: ActionParam.PrimitiveType<'string'>;

    readonly burstStrengthKpa?: ActionParam.PrimitiveType<'double'> | null;

    readonly containerType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeCrushTestN?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityProduced: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new production batch record with board/container grade, quantity, and quality data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logProductionBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logProductionBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new production batch record with board/container grade, quantity, and quality data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [batchTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} boardGrade
 * @param {ActionParam.PrimitiveType<"double">} [burstStrengthKpa]
 * @param {ActionParam.PrimitiveType<"string">} containerType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [edgeCrushTestN]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [lineId]
 * @param {ActionParam.PrimitiveType<"integer">} quantityProduced
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logProductionBatch extends ActionDefinition<logProductionBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logProductionBatch';
    description: 'Create a new production batch record with board/container grade, quantity, and quality data.';
    displayName: 'Log Production Batch';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: logProductionBatch.ParamsDefinition;
    rid: 'ri.action.log-production-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-production-batch';

    signatures: logProductionBatch.Signatures;
  };
  apiName: 'logProductionBatch';
  type: 'action';
  unsanitizedApiName: 'log-production-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const logProductionBatch: logProductionBatch = {
  apiName: 'logProductionBatch',
  type: 'action',
  unsanitizedApiName: 'log-production-batch',
  osdkMetadata: $osdkMetadata,
};

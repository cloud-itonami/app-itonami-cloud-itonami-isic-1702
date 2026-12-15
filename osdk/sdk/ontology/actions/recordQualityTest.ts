import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordQualityTest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    testedAt: {
      displayName: 'TestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    testRecordId: {
      displayName: 'TestRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testType: {
      displayName: 'TestType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
   * Log an individual quality test measurement against a production batch.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly passed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly testedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly testRecordId: ActionParam.PrimitiveType<'string'>;

    readonly testType: ActionParam.PrimitiveType<'string'>;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log an individual quality test measurement against a production batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordQualityTest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordQualityTest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log an individual quality test measurement against a production batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"boolean">} [passed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [testedAt]
 * @param {ActionParam.PrimitiveType<"string">} testRecordId
 * @param {ActionParam.PrimitiveType<"string">} testType
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordQualityTest extends ActionDefinition<recordQualityTest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordQualityTest';
    description: 'Log an individual quality test measurement against a production batch.';
    displayName: 'Record Quality Test';
    modifiedEntities: {
      QualityTestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordQualityTest.ParamsDefinition;
    rid: 'ri.action.record-quality-test';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-quality-test';

    signatures: recordQualityTest.Signatures;
  };
  apiName: 'recordQualityTest';
  type: 'action';
  unsanitizedApiName: 'record-quality-test';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordQualityTest: recordQualityTest = {
  apiName: 'recordQualityTest',
  type: 'action',
  unsanitizedApiName: 'record-quality-test',
  osdkMetadata: $osdkMetadata,
};

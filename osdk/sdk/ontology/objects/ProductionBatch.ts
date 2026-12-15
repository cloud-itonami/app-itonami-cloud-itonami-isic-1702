import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { QualityTestRecord } from './QualityTestRecord.js';
import type { CorrugatorLine } from './CorrugatorLine.js';
import type { OutboundShipment } from './OutboundShipment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProductionBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'batchTimestamp'
    | 'boardGrade'
    | 'burstStrengthKpa'
    | 'containerType'
    | 'createdAt'
    | 'edgeCrushTestN'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lineId'
    | 'quantityProduced'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly corrugatorLine: $SingleLinkAccessor<CorrugatorLine>;
    readonly outboundShipments: OutboundShipment.ObjectSet;
    readonly qualityTestRecords: QualityTestRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BatchTimestamp'
     */
    readonly batchTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BoardGrade'
     */
    readonly boardGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BurstStrengthKpa'
     */
    readonly burstStrengthKpa: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContainerType'
     */
    readonly containerType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EdgeCrushTestN'
     */
    readonly edgeCrushTestN: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LineId'
     */
    readonly lineId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityProduced'
     */
    readonly quantityProduced: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProductionBatch, ProductionBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionBatch.Props = keyof ProductionBatch.Props,
  > = $Osdk.Instance<ProductionBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionBatch.Props = keyof ProductionBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductionBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductionBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductionBatch.ObjectSet;
    props: ProductionBatch.Props;
    linksType: ProductionBatch.Links;
    strictProps: ProductionBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'ProductionBatch';
    description: 'A corrugating or converting batch record tracking board/container grade, quantity, and output quality metrics.';
    displayName: 'Production Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      corrugatorLine: $ObjectMetadata.Link<CorrugatorLine, false>;
      outboundShipments: $ObjectMetadata.Link<OutboundShipment, true>;
      qualityTestRecords: $ObjectMetadata.Link<QualityTestRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchTimestamp'
       */
      batchTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoardGrade'
       */
      boardGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BurstStrengthKpa'
       */
      burstStrengthKpa: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContainerType'
       */
      containerType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EdgeCrushTestN'
       */
      edgeCrushTestN: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LineId'
       */
      lineId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityProduced'
       */
      quantityProduced: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProductionBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductionBatch = {
  type: 'object',
  apiName: 'ProductionBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductionBatch',
  },
} satisfies ProductionBatch & { internalDoNotUseMetadata: { rid: string } } as ProductionBatch;

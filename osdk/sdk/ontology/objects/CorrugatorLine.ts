import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaintenanceSchedule } from './MaintenanceSchedule.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type { SafetyConcern } from './SafetyConcern.js';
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

export namespace CorrugatorLine {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastMaintenanceDate'
    | 'lineId'
    | 'lineName'
    | 'lineType'
    | 'maxSpeedMpm'
    | 'operationalStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly maintenanceSchedules: MaintenanceSchedule.ObjectSet;
    readonly productionBatches: ProductionBatch.ObjectSet;
    readonly safetyConcerns: SafetyConcern.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'LastMaintenanceDate'
     */
    readonly lastMaintenanceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LineId'
     */
    readonly lineId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LineName'
     */
    readonly lineName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LineType'
     */
    readonly lineType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxSpeedMpm'
     */
    readonly maxSpeedMpm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalStatus'
     */
    readonly operationalStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CorrugatorLine, CorrugatorLine.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CorrugatorLine.Props = keyof CorrugatorLine.Props,
  > = $Osdk.Instance<CorrugatorLine, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CorrugatorLine.Props = keyof CorrugatorLine.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CorrugatorLine extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CorrugatorLine';
  primaryKeyApiName: 'lineId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CorrugatorLine.ObjectSet;
    props: CorrugatorLine.Props;
    linksType: CorrugatorLine.Links;
    strictProps: CorrugatorLine.StrictProps;
    requiredProps: 'lineId';
    apiName: 'CorrugatorLine';
    description: 'A corrugating or converting line (corrugator, printer-slotter, flexo-folder-gluer, die-cutter) within the plant.';
    displayName: 'Corrugator Line';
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
      maintenanceSchedules: $ObjectMetadata.Link<MaintenanceSchedule, true>;
      productionBatches: $ObjectMetadata.Link<ProductionBatch, true>;
      safetyConcerns: $ObjectMetadata.Link<SafetyConcern, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lineId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'LastMaintenanceDate'
       */
      lastMaintenanceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LineId'
       */
      lineId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LineName'
       */
      lineName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LineType'
       */
      lineType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxSpeedMpm'
       */
      maxSpeedMpm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalStatus'
       */
      operationalStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CorrugatorLine';
    status: 'ACTIVE';
    titleProperty: 'lineId';
    type: 'object';
    visibility: undefined;
  };
}

export const CorrugatorLine = {
  type: 'object',
  apiName: 'CorrugatorLine',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lineId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CorrugatorLine',
  },
} satisfies CorrugatorLine & { internalDoNotUseMetadata: { rid: string } } as CorrugatorLine;

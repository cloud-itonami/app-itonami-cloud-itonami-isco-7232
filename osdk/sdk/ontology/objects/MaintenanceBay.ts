import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkRecord } from './WorkRecord.js';
import type { CrewAssignment } from './CrewAssignment.js';
import type { PartsOrder } from './PartsOrder.js';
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

export namespace MaintenanceBay {
  export type PropertyKeys =
    | 'bayCode'
    | 'bayId'
    | 'capacity'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityName'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastInspection'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly crewAssignments: CrewAssignment.ObjectSet;
    readonly partsOrders: PartsOrder.ObjectSet;
    readonly workRecords: WorkRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BayCode'
     */
    readonly bayCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BayId'
     */
    readonly bayId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Capacity'
     */
    readonly capacity: $PropType['integer'] | undefined;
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
     *   display name: 'FacilityName'
     */
    readonly facilityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspection'
     */
    readonly lastInspection: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MaintenanceBay, MaintenanceBay.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaintenanceBay.Props = keyof MaintenanceBay.Props,
  > = $Osdk.Instance<MaintenanceBay, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaintenanceBay.Props = keyof MaintenanceBay.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaintenanceBay extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaintenanceBay';
  primaryKeyApiName: 'bayId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaintenanceBay.ObjectSet;
    props: MaintenanceBay.Props;
    linksType: MaintenanceBay.Links;
    strictProps: MaintenanceBay.StrictProps;
    requiredProps: 'bayId';
    apiName: 'MaintenanceBay';
    description: 'A physical maintenance bay within an aircraft-engine maintenance facility, tracked for scheduling and occupancy.';
    displayName: 'Maintenance Bay';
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
      crewAssignments: $ObjectMetadata.Link<CrewAssignment, true>;
      partsOrders: $ObjectMetadata.Link<PartsOrder, true>;
      workRecords: $ObjectMetadata.Link<WorkRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bayId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BayCode'
       */
      bayCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BayId'
       */
      bayId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Capacity'
       */
      capacity: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'FacilityName'
       */
      facilityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspection'
       */
      lastInspection: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.MaintenanceBay';
    status: 'ACTIVE';
    titleProperty: 'bayId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaintenanceBay = {
  type: 'object',
  apiName: 'MaintenanceBay',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bayId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaintenanceBay',
  },
} satisfies MaintenanceBay & { internalDoNotUseMetadata: { rid: string } } as MaintenanceBay;

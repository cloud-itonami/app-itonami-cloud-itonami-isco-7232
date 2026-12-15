import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToBay {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignmentId: {
      displayName: 'AssignmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bayId: {
      displayName: 'BayId';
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
    crewMemberId: {
      displayName: 'CrewMemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    crewRole: {
      displayName: 'CrewRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates a crew assignment linking a crew member to a specific maintenance bay and time window.
   */
  export interface Params {
    readonly assignmentId: ActionParam.PrimitiveType<'string'>;

    readonly bayId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewMemberId: ActionParam.PrimitiveType<'string'>;

    readonly crewRole: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a crew assignment linking a crew member to a specific maintenance bay and time window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToBay.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToBay.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a crew assignment linking a crew member to a specific maintenance bay and time window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignmentId
 * @param {ActionParam.PrimitiveType<"string">} [bayId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewMemberId
 * @param {ActionParam.PrimitiveType<"string">} crewRole
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToBay extends ActionDefinition<assignCrewToBay.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToBay';
    description: 'Creates a crew assignment linking a crew member to a specific maintenance bay and time window.';
    displayName: 'Assign Crew to Bay';
    modifiedEntities: {
      CrewAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToBay.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-bay';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-bay';

    signatures: assignCrewToBay.Signatures;
  };
  apiName: 'assignCrewToBay';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-bay';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToBay: assignCrewToBay = {
  apiName: 'assignCrewToBay',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-bay',
  osdkMetadata: $osdkMetadata,
};

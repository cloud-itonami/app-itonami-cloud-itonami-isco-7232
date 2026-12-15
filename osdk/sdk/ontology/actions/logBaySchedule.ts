import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logBaySchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logEntryId: {
      displayName: 'LogEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordType: {
      displayName: 'RecordType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    summary: {
      displayName: 'Summary';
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
   * Creates a new work record documenting a maintenance-bay scheduling event, gated by the governor actor.
   */
  export interface Params {
    readonly bayId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly loggedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly priorityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly recordType: ActionParam.PrimitiveType<'string'>;

    readonly summary: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new work record documenting a maintenance-bay scheduling event, gated by the governor actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logBaySchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logBaySchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new work record documenting a maintenance-bay scheduling event, gated by the governor actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bayId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [logEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} loggedAt
 * @param {ActionParam.PrimitiveType<"integer">} [priorityLevel]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"string">} recordType
 * @param {ActionParam.PrimitiveType<"string">} summary
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logBaySchedule extends ActionDefinition<logBaySchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logBaySchedule';
    description: 'Creates a new work record documenting a maintenance-bay scheduling event, gated by the governor actor.';
    displayName: 'Log Bay Schedule';
    modifiedEntities: {
      WorkRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logBaySchedule.ParamsDefinition;
    rid: 'ri.action.log-bay-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-bay-schedule';

    signatures: logBaySchedule.Signatures;
  };
  apiName: 'logBaySchedule';
  type: 'action';
  unsanitizedApiName: 'log-bay-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const logBaySchedule: logBaySchedule = {
  apiName: 'logBaySchedule',
  type: 'action',
  unsanitizedApiName: 'log-bay-schedule',
  osdkMetadata: $osdkMetadata,
};

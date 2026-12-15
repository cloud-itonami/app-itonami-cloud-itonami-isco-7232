import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionId: {
      displayName: 'ActionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorIdentity: {
      displayName: 'ActorIdentity';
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logEntryId: {
      displayName: 'LogEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loggedAt: {
      displayName: 'LoggedAt';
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
   * Appends an immutable audit-ledger entry recording the governor's decision on a gated action.
   */
  export interface Params {
    readonly actionId: ActionParam.PrimitiveType<'string'>;

    readonly actorIdentity?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logEntryId: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable audit-ledger entry recording the governor's decision on a gated action.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable audit-ledger entry recording the governor's decision on a gated action.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionId
 * @param {ActionParam.PrimitiveType<"string">} [actorIdentity]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorDecision
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"string">} logEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} loggedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGovernorDecision extends ActionDefinition<recordGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernorDecision';
    description: "Appends an immutable audit-ledger entry recording the governor's decision on a gated action.";
    displayName: 'Record Governor Decision';
    modifiedEntities: {
      GovernorLog: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernorDecision.ParamsDefinition;
    rid: 'ri.action.record-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governor-decision';

    signatures: recordGovernorDecision.Signatures;
  };
  apiName: 'recordGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'record-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernorDecision: recordGovernorDecision = {
  apiName: 'recordGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'record-governor-decision',
  osdkMetadata: $osdkMetadata,
};

import type {WorkflowDetail} from "@kit-iai-proof/proof-config-manager-client";
import {WorkflowDetailWorkflowKindEnum} from "@kit-iai-proof/proof-config-manager-client";
import {v4 as uuidv4} from "uuid";

export interface ExecutionWorkflowOverrides {
    startPoint?: number;
    endPoint?: number;
    duration?: number;
    workerTimeout?: number;
    inputTimeout?: number;
}

export interface ExecutionWorkflowSnapshot {
    workflow: WorkflowDetail;
    inputIds: Map<string, string>;
}

interface EntityWithId {
    id?: string;
}

const createIdMap: (entities: EntityWithId[]) => Map<string, string> = (entities: EntityWithId[]): Map<string, string> => {
    return entities.reduce((ids: Map<string, string>, entity: EntityWithId): Map<string, string> => {
        if (entity.id) ids.set(entity.id, uuidv4());
        return ids;
    }, new Map<string, string>());
};

export const createExecutionWorkflowSnapshotWithInputIds: (workflow: WorkflowDetail, overrides?: ExecutionWorkflowOverrides) => ExecutionWorkflowSnapshot = (workflow: WorkflowDetail, overrides: ExecutionWorkflowOverrides = {}): ExecutionWorkflowSnapshot => {
    const blocks: NonNullable<WorkflowDetail["blocks"]> = workflow.blocks ?? [];
    const connections: NonNullable<WorkflowDetail["connections"]> = workflow.connections ?? [];
    const blockIds: Map<string, string> = createIdMap(blocks);
    const inputIds: Map<string, string> = createIdMap(blocks.flatMap((block) => block.inputs ?? []));
    const outputIds: Map<string, string> = createIdMap(blocks.flatMap((block) => block.outputs ?? []));
    const pointIds: Map<string, string> = createIdMap(connections.flatMap((connection) => connection.points ?? []));
    const snapshot: WorkflowDetail = {
        ...workflow,
        id: uuidv4(),
        workflowKind: WorkflowDetailWorkflowKindEnum.ExecutionSnapshot,
        stepBasedConfig: workflow.stepBasedConfig ? {
            ...workflow.stepBasedConfig,
            id: uuidv4(),
            startPoint: overrides.startPoint !== undefined ? overrides.startPoint : workflow.stepBasedConfig.startPoint,
            endPoint: overrides.endPoint !== undefined ? overrides.endPoint : workflow.stepBasedConfig.endPoint,
            duration: overrides.duration !== undefined ? overrides.duration : workflow.stepBasedConfig.duration,
            workerTimeout: overrides.workerTimeout !== undefined ? overrides.workerTimeout : workflow.stepBasedConfig.workerTimeout,
            inputTimeout: overrides.inputTimeout !== undefined ? overrides.inputTimeout : workflow.stepBasedConfig.inputTimeout,
            stepSizeDefinitions: workflow.stepBasedConfig.stepSizeDefinitions ? Object.fromEntries(Object.entries(workflow.stepBasedConfig.stepSizeDefinitions).map(([key, definition]) => [key, {
                ...definition,
                id: uuidv4(),
                stepSizes: definition.stepSizes ? {...definition.stepSizes} : undefined
            }])) : undefined
        } : undefined,
        blocks: workflow.blocks?.map((block) => ({
            ...block,
            id: block.id ? blockIds?.get(block.id) ?? uuidv4() : uuidv4(),
            position: block.position ? {...block.position} : undefined,
            program: block.program ? {
                ...block.program,
                id: uuidv4(),
                attachments: block.program.attachments?.map((attachment) => ({...attachment}))
            } : undefined,
            inputs: block.inputs?.map((input) => ({
                ...input,
                id: input.id ? inputIds?.get(input.id) ?? uuidv4() : uuidv4()
            })),
            outputs: block.outputs?.map((output) => ({
                ...output,
                id: output.id ? outputIds?.get(output.id) ?? uuidv4() : uuidv4()
            }))
        })),
        connections: workflow.connections?.map((connection) => ({
            ...connection,
            id: uuidv4(),
            source: connection.source ? blockIds.get(connection.source) ?? connection.source : connection.source,
            output: connection.output ? outputIds.get(connection.output) ?? connection.output : connection.output,
            target: connection.target ? blockIds.get(connection.target) ?? connection.target : connection.target,
            input: connection.input ? inputIds.get(connection.input) ?? connection.input : connection.input,
            points: connection.points?.map((point) => ({
                ...point,
                id: point.id ? pointIds?.get(point.id) ?? uuidv4() : uuidv4(),
                prev: point.prev ? pointIds.get(point.prev) ?? point.prev : point.prev
            }))
        }))
    };
    return {workflow: snapshot, inputIds};
};

export const remapInputValues: (values: { [key: string]: string }, inputIds?: Map<string, string>) => { [key: string]: string } = (values: { [key: string]: string }, inputIds?: Map<string, string>): {
    [key: string]: string
} => {
    return Object.fromEntries(Object.entries(values).map(([id, value]: [string, string]): [string, string] => [inputIds?.get(id) ?? id, value]));
};
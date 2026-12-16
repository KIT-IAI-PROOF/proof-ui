import {InputDetailTypeEnum} from "@kit-iai-proof/proof-config-manager-client";

const parseJsonArray: (value: string) => unknown[] | undefined = (value: string): unknown[] | undefined => {
    try {
        const parsed: unknown = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : undefined;
    } catch {
        return undefined;
    }
};

const isJsonObject: (value: string) => boolean = (value: string): boolean => {
    try {
        const parsed: unknown = JSON.parse(value);
        return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed);
    } catch {
        return false;
    }
};

const isInteger: (value: string) => boolean = (value: string): boolean => /^[+-]?\d+$/.test(value.trim());

const isFloat: (value: string) => boolean = (value: string): boolean => value.trim() !== "" && Number.isFinite(Number(value));

const inputValidators: Record<InputDetailTypeEnum, (value: string) => boolean> = {
    [InputDetailTypeEnum.String]: (): boolean => true,
    [InputDetailTypeEnum.FileName]: (value: string): boolean => value.trim() !== "",
    [InputDetailTypeEnum.Integer]: isInteger,
    [InputDetailTypeEnum.Float]: isFloat,
    [InputDetailTypeEnum.Object]: isJsonObject,
    [InputDetailTypeEnum.StringArray]: (value: string): boolean => parseJsonArray(value)?.every((item: unknown): boolean => typeof item === "string") ?? false,
    [InputDetailTypeEnum.IntegerArray]: (value: string): boolean => parseJsonArray(value)?.every((item: unknown): boolean => typeof item === "number" && Number.isInteger(item)) ?? false,
    [InputDetailTypeEnum.FloatArray]: (value: string): boolean => parseJsonArray(value)?.every((item: unknown): boolean => typeof item === "number" && Number.isFinite(item)) ?? false,
    [InputDetailTypeEnum.ObjectArray]: (value: string): boolean => parseJsonArray(value)?.every((item: unknown): boolean => typeof item === "object" && item !== null && !Array.isArray(item)) ?? false,
};

export const isValidInputValue: (type: InputDetailTypeEnum | undefined, value: string | undefined) => boolean = (type: InputDetailTypeEnum | undefined, value: string | undefined): boolean => {
    if (value === undefined || value === null) return false;
    if (type === undefined) return value.trim() !== "";
    return inputValidators[type](value);
};

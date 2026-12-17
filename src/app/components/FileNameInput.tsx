import React, {ReactNode, SyntheticEvent, useEffect, useRef} from "react";
import {Autocomplete, AutocompleteRenderInputParams, Stack, TextField, Theme, Typography, useTheme} from "@mui/material";
import {useQuery} from "@tanstack/react-query";
import {fileService} from "../../services/instances.ts";

interface IProps {
    /**
     * Unique identifier used to generate the hidden file input "htmlFor"/"id" so that
     * multiple FILE_NAME inputs rendered on the same page (e.g. one per handle) do not collide.
     */
    idKey: string;
    /** Current value of the field. */
    value: string;
    onChange: (value: string | null) => void;
    label?: string;
    disabled?: boolean;
    required?: boolean;
    error?: boolean;
    helperText?: string;
    onFileUploaded?: () => void;
}

/**
 * Reusable FILE_NAME input: 
 * - textfield with dropdown selection over existing files
 * - button with file upload option
 */
const FileNameInput = ({idKey, value, onChange, label, disabled = false, required = false, error = false, helperText, onFileUploaded}: IProps): ReactNode => {

    const theme: Theme = useTheme();
    const pendingText = useRef<string>(value);

    useEffect(() => {
        pendingText.current = value;
    }, [value]);

    const {data: files} = useQuery({
        queryKey: ['files'],
        queryFn: async ({signal}) => {
            return await fileService.listFiles("userdata", signal);
        }
    });

    return (
        <Stack direction={"row"} spacing={1} flex={1} alignItems={"center"}>
            <Autocomplete
                size={"small"}
                fullWidth={true}
                freeSolo={true}
                multiple={false}
                disabled={disabled}
                value={value}
                options={files ?? []}
                onChange={(_event: SyntheticEvent<Element, Event>, newValue: string | null): void => {
                    onChange(newValue);
                }}
                onInputChange={(_event: SyntheticEvent<Element, Event>, newInputValue: string): void => {
                    pendingText.current = newInputValue;
                }}
                renderInput={(params: AutocompleteRenderInputParams) =>
                    <TextField
                        label={label}
                        {...params}
                        onBlur={(): void => {
                            if (pendingText.current !== value) onChange(pendingText.current);
                        }}
                        disabled={disabled}
                        required={required}
                        error={error}
                        helperText={helperText}
                    />
                }
            />
            <Stack direction={"row"} alignItems={"center"}>
                <input
                    id={`file-${idKey}`}
                    type={"file"}
                    onChange={async (event: any): Promise<void> => {
                        const file: File = event.target.files[0];
                        const result: string = await fileService.uploadFile(file, "userdata", undefined);
                        if (result && result !== "") {
                            onChange(result);
                            if (onFileUploaded) onFileUploaded();
                        }
                    }}
                    multiple={false}
                    disabled={disabled}
                    style={{display: "none"}}
                />
                <label
                    htmlFor={`file-${idKey}`}
                    style={{
                        cursor: disabled ? "not-allowed" : "pointer",
                        color: theme.palette.primary.main,
                        border: "1px solid " + theme.palette.primary.main,
                        padding: "5px 20px",
                        borderRadius: "4px",
                        alignItems: "center",
                        justifyContent: "center",
                        whiteSpace: "nowrap",
                    }}
                >
                    <Stack direction={"row"} spacing={1}>
                        <Typography variant={"body1"}>
                            Browse...
                        </Typography>
                    </Stack>
                </label>
            </Stack>
        </Stack>
    )
}

export default FileNameInput;

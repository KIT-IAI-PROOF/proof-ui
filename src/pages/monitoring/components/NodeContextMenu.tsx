import {Menu, MenuItem, PopoverPosition} from "@mui/material";
import {useTranslation} from "react-i18next";
import {Dispatch, Fragment, ReactNode, SetStateAction, useContext} from "react";
import {NavigateFunction, useNavigate} from "react-router-dom";
import {IWindowContext} from "../../../provider/WindowProvider.tsx";
import {WindowContext} from "../../../provider/WindowContext.tsx";

export interface NodeMenuObject {
    id?: string;
    executionId?: string;
    anchorPosition?: PopoverPosition | undefined;
}

export interface INodeMenuProps {
    nodeMenuObject: NodeMenuObject | undefined;
    setNodeMenuObject: Dispatch<SetStateAction<NodeMenuObject | undefined>>;
    isExecutionSettingsDisabled: boolean;
}

const NodeContextMenu = ({nodeMenuObject, setNodeMenuObject, isExecutionSettingsDisabled}: INodeMenuProps): ReactNode => {

    const {t} = useTranslation();
    const navigate: NavigateFunction = useNavigate();
    const {handleOpenWindow} = useContext<IWindowContext>(WindowContext);
    const open: boolean = Boolean(nodeMenuObject?.anchorPosition);

    return (
        <Fragment>
            <Menu
                id={nodeMenuObject?.id}
                open={open}
                onClose={() => {
                    setNodeMenuObject(undefined)
                }}
                anchorReference="anchorPosition"
                anchorPosition={nodeMenuObject?.anchorPosition ?? {top: 0, left: 0}}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left'
                }}
            >
                <MenuItem
                    disabled={isExecutionSettingsDisabled}
                    onClick={(e): void => {
                        e.stopPropagation();
                        if (!isExecutionSettingsDisabled && nodeMenuObject?.id && nodeMenuObject?.executionId) {
                            navigate(`/configs/blocks/${nodeMenuObject?.id}?executionId=${nodeMenuObject?.executionId}`);
                            setNodeMenuObject(undefined);
                        }
                    }}
                >
                    {t("action.settings")}
                </MenuItem>
                <MenuItem
                    onClick={(e): void => {
                        e.stopPropagation();
                        if (nodeMenuObject?.id && nodeMenuObject?.executionId) {
                            handleOpenWindow(nodeMenuObject?.id, `block.${nodeMenuObject?.id}.execution.${nodeMenuObject?.executionId}`, "log");
                            setNodeMenuObject(undefined);
                        }
                    }}
                >
                    {t("action.logs")}
                </MenuItem>
            </Menu>
        </Fragment>
    );
};

export default NodeContextMenu;
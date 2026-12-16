import {Menu, MenuItem, PopoverPosition} from "@mui/material";
import {useTranslation} from "react-i18next";
import {Dispatch, Fragment, ReactNode, SetStateAction} from "react";
import {NavigateFunction, useNavigate} from "react-router-dom";

export interface NodeMenuObject {
    id?: string;
    executionId?: string;
    anchorPosition?: PopoverPosition | undefined;
}

export interface INodeMenuProps {
    nodeMenuObject: NodeMenuObject | undefined;
    setNodeMenuObject: Dispatch<SetStateAction<NodeMenuObject | undefined>>;
}

const NodeContextMenu = ({nodeMenuObject, setNodeMenuObject}: INodeMenuProps): ReactNode => {

    const {t} = useTranslation();
    const navigate: NavigateFunction = useNavigate();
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
                    onClick={(e): void => {
                        e.stopPropagation();
                        navigate(`/configs/blocks/${nodeMenuObject?.id}?executionId=${nodeMenuObject?.executionId}`);
                    }}
                >
                    {t("action.settings")}
                </MenuItem>
            </Menu>
        </Fragment>
    );
};

export default NodeContextMenu;
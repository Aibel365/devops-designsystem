import preview from "#.storybook/preview";
import { Tooltip } from "./Tooltip";
import { Button } from "../button/Button";

const meta = preview.meta({
    title: "Designsystemet/Tooltip",
    component: Tooltip,
    args: {
        content: "This is the tooltip",
        children: <Button>Hover or focus on me</Button>
    },
    argTypes: {
        placement: {
            control: "radio",
            options: ["top", "right", "bottom", "left"]
        }
    }
});
export const Default = meta.story();

export const PlacementRight = meta.story({
    args: {
        placement: "right",
        content: "Tooltip on the right!"
    }
});

export const PlacementBottom = meta.story({
    args: {
        placement: "bottom",
        content: "Tooltip on the bottom!"
    }
});

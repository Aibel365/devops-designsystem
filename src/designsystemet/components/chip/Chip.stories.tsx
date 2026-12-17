import preview from "#.storybook/preview";

import { Chip } from "./Chip";

const meta = preview.meta({
    title: "Designsystemet/Chip",
    component: Chip.Radio,
    args: {
        children: "Chip text"
    },
    argTypes: {
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        "data-color": { control: { type: "radio" }, options: ["aibel-blue", "aibel-bright-blue", "aibel-green", "aibel-neutral"] }
    }
});

export const ChipRadio = meta.story({
    args: {
        "data-size": "md",
        "data-color": "aibel-blue"
    }
});

export const ChipCheckbox = meta.story({
    render: () => <Chip.Checkbox>Chip text</Chip.Checkbox>
});

export const ChipRemovable = meta.story({
    render: () => <Chip.Removable>Chip text</Chip.Removable>
});

export const ChipButton = meta.story({
    render: () => <Chip.Button>Chip text</Chip.Button>
});

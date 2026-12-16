import preview from "#.storybook/preview";

import { Checkbox } from "./Checkbox";

Checkbox.displayName = "Checkbox";

const meta = preview.meta({
    title: "Designsystemet/Checkbox",
    component: Checkbox,
    args: {
        "aria-label": "Checkbox",
        disabled: false,
        readOnly: false,
        "data-indeterminate": false,
        required: false,
        error: "",
        variant: undefined,
        position: "start",
        "data-size": "md",
        description: ""
    },
    argTypes: {
        readOnly: { control: { type: "boolean" }, options: [true, false] },
        disabled: { control: { type: "boolean" }, options: [true, false] },
        required: { control: { type: "boolean" }, options: [true, false] },
        checked: { control: { type: "boolean" }, options: [true, false] },
        "data-indeterminate": { control: { type: "boolean" }, options: [true, false] },
        error: { control: { type: "text" } },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        variant: {
            control: { type: "select" },
            options: ["outline"]
        },
        position: {
            control: { type: "select" },
            options: ["start", "end"]
        }
    }
});

export const Default = meta.story();

export const ReadOnly = meta.story({ args: { readOnly: true, checked: true, description: "Description" } });

export const Disabled = meta.story({ args: { disabled: true, description: "Description" } });

export const Error = meta.story({ args: { error: "This field is required", description: "Description" } });

export const Indeterminate = meta.story({ args: { checked: true, "data-indeterminate": true, description: "Description" } });

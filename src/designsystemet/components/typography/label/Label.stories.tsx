import preview from "#.storybook/preview";

import { Label } from "./Label";

const meta = preview.meta({
    title: "Designsystemet/Typography/Label",
    component: Label,
    args: {
        children: "This is a label",
        weight: "regular",
        asChild: false,
        "data-size": "md"
    },
    argTypes: {
        weight: { control: { type: "select" }, options: ["regular", "medium", "semibold"] },
        asChild: { control: { type: "boolean" }, options: [true, false] },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] }
    }
});

export const Default = meta.story();

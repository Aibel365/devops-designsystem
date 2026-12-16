import preview from "#.storybook/preview";

import { Textarea } from "./Textarea";

Textarea.displayName = "Textarea";

const meta = preview.meta({
    title: "Designsystemet/Textarea",
    component: Textarea,
    args: {
        disabled: false,
        readOnly: false,
        cols: 20,
        "data-size": "md"
    },
    argTypes: {
        disabled: { control: { type: "radio" }, options: [true, false] },
        readOnly: { control: { type: "radio" }, options: [true, false] },
        cols: { control: { type: "number" } },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        className: { control: false, table: { disable: true } }
    }
});

export const Default = meta.story({
    args: {
        className: "ads:w-full"
    }
});

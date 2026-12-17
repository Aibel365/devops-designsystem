import preview from "#.storybook/preview";
import type { ComponentType } from "react";

import { Textfield, type TextfieldProps } from "./Textfield";

Textfield.displayName = "Textfield";

const meta = preview.meta({
    title: "Designsystemet/Textfield",
    // Narrowed to the input variant: arg inference collapses the input/textarea union, making input-only props like `size` undefined
    component: Textfield as ComponentType<Extract<TextfieldProps, { multiline?: false }>>,
    args: {
        label: "Label",
        disabled: false,
        readOnly: false,
        multiple: false,
        required: false,
        counter: 0,
        type: "text",
        size: 18,
        "data-size": "md"
    },
    argTypes: {
        label: { control: { type: "text" } },
        disabled: { control: { type: "radio" }, options: [true, false] },
        readOnly: { control: { type: "radio" }, options: [true, false] },
        multiple: { control: { type: "radio" }, options: [true, false] },
        required: { control: { type: "radio" }, options: [true, false] },
        description: { control: { type: "text" } },
        error: { control: { type: "text" } },
        counter: { control: { type: "number" }, description: "Uses Field.Counter to display a character counter Pass a number to set a limit, or an object to configure the counter." },
        className: { control: { type: "text" } },
        prefix: { control: { type: "text" } },
        suffix: { control: { type: "text" } },
        type: { control: { type: "select" }, options: ["number", "hidden", "color", "date", "datetime-local", "email", "file", "month", "password", "search", "tel", "text", "time", "url", "week"] },
        size: { control: { type: "number" } },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        "data-indeterminate": { control: { type: "boolean" } }
    }
});

export const Default = meta.story();
export const Affix = meta.story({
    args: {
        prefix: "prefix",
        suffix: "suffix"
    }
});
export const Counter = meta.story({
    args: {
        counter: 2,
        value: "Helloo"
    }
});
export const Required = meta.story({
    args: {
        required: true
    }
});
export const Error = meta.story({
    args: {
        error: "Cannot be empty!"
    }
});

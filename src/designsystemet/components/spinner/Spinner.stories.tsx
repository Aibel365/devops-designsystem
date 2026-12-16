import preview from "#.storybook/preview";

import { Spinner } from "./Spinner";

Spinner.displayName = "Spinner";

const meta = preview.meta({
    title: "Designsystemet/Spinner",
    component: Spinner,
    args: {
        "aria-label": "Loading",
        "data-size": "md"
    },
    argTypes: {
        "data-size": { control: { type: "radio" }, options: ["2xs", "xs", "sm", "md", "lg", "xl"] }
    }
});

export const Default = meta.story();

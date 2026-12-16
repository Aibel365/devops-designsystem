import preview from "#.storybook/preview";

import { AddIcon } from "../../../icons";
import { Button } from "./Button";

Button.displayName = "Button";

const meta = preview.meta({
    title: "Designsystemet/Button",
    component: Button,
    args: {
        children: "Button text"
    },
    argTypes: {
        "data-color": { control: { type: "radio" }, options: ["aibel-blue", "aibel-bright-blue", "aibel-green", "aibel-neutral"] },
        variant: { control: { type: "radio" }, options: ["primary", "secondary", "tertiary"] },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        icon: { control: { type: "boolean" }, options: [true, false] },
        loading: { control: { type: "boolean" }, options: [true, false] }
    }
});

export const Default = meta.story({
    args: {
        variant: "primary",
        "data-color": "aibel-blue",
        icon: false,
        loading: false,
        "data-size": "md"
    }
});

export const WithIcon = meta.story({
    args: {
        children: (
            <>
                <AddIcon /> Button text
            </>
        ),
        variant: "primary"
    }
});

export const OnlyIcon = meta.story({
    args: {
        children: <AddIcon />,
        variant: "secondary",
        icon: true
    }
});

export const Loading = meta.story({
    args: {
        children: "Button text",
        loading: true
    }
});

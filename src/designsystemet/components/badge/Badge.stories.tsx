import preview from "#.storybook/preview";

import { Badge } from "./Badge";

Badge.displayName = "Badge";

const meta = preview.meta({
    title: "Designsystemet/Badge",
    component: Badge,
    args: {
        "data-color": "aibel-blue",
        "data-size": "md",
        variant: "base"
    },
    argTypes: {
        count: { control: "number" },
        maxCount: { control: "number" },
        "data-color": { control: { type: "radio" }, options: ["aibel-blue", "aibel-bright-blue", "aibel-green", "aibel-neutral"] },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        variant: { control: { type: "radio" }, options: ["base", "tinted"] }
    }
});

export const Default = meta.story({
    args: {
        count: 15,
        maxCount: 9
    }
});

export const VariantTinted = meta.story({
    args: {
        count: 15,
        maxCount: 9,
        variant: "tinted"
    }
});

export const SizeLarge = meta.story({
    args: {
        count: 15,
        maxCount: 9,
        "data-size": "lg"
    }
});

export const Color = meta.story({
    args: {
        count: 9,
        maxCount: 15,
        "data-color": "aibel-neutral"
    }
});

export const Dot = meta.story({
    args: {}
});

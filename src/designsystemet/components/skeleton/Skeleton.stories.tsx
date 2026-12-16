import preview from "#.storybook/preview";

import { Skeleton } from "./Skeleton";

Skeleton.displayName = "Skeleton";

const meta = preview.meta({
    title: "Designsystemet/Skeleton",
    component: Skeleton,
    args: {
        variant: "rectangle"
    },
    argTypes: {
        width: { control: { type: "number" } },
        height: { control: { type: "number" } },
        variant: { control: { type: "radio" }, options: ["circle", "rectangle", "text"] }
    }
});

export const Default = meta.story();

export const CircleVariant = meta.story({
    args: { width: 200, height: 100, variant: "circle" }
});
export const TextVariant = meta.story({
    args: { width: 50, height: 100, variant: "text" }
});

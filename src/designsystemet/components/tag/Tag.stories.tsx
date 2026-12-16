import preview from "#.storybook/preview";
import { Tag } from "./Tag";

Tag.displayName = "Tag";

const meta = preview.meta({
    title: "Designsystemet/Tag",
    component: Tag,
    args: {
        variant: "default",
        "data-size": "md",
        "data-color": "aibel-blue",
        children: "Tag Text"
    },
    argTypes: {
        variant: { control: { type: "radio" }, options: ["default", "outline"] },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        "data-color": { control: { type: "radio" }, options: ["aibel-blue", "aibel-bright-blue", "aibel-green", "aibel-neutral"] },
        children: { control: { type: "text" } }
    }
});

export const Default = meta.story();

export const Outline = meta.story({
    args: {
        variant: "outline"
    }
});

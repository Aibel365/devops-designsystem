import preview from "#.storybook/preview";

import { ToggleGroup } from "./ToggleGroup";

ToggleGroup.displayName = "ToggleGroup";

const meta = preview.meta({
    title: "Designsystemet/ToggleGroup",
    component: ToggleGroup,
    args: {
        variant: "primary",
        defaultValue: "inbox",
        "data-size": "md",
        "data-color": "aibel-blue",
        children: (
            <>
                <ToggleGroup.Item value="inbox">Inbox</ToggleGroup.Item>
                <ToggleGroup.Item value="drafts">Drafts</ToggleGroup.Item>
                <ToggleGroup.Item value="archive">Archive</ToggleGroup.Item>
                <ToggleGroup.Item value="sent">Sent</ToggleGroup.Item>
            </>
        )
    },
    argTypes: {
        variant: { control: { type: "radio" }, options: ["primary", "secondary"] },
        defaultValue: { control: { type: "text" } },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        "data-color": { control: { type: "radio" }, options: ["aibel-blue", "aibel-bright-blue", "aibel-green", "aibel-neutral"] },
        children: { control: false, table: { disable: true } },
        value: { control: { type: "text" } },
        onChange: { control: { type: "text" } }
    }
});

export const Default = meta.story();

export const Variant = meta.story({
    args: {
        variant: "secondary"
    }
});

export const Controlled = meta.story({
    args: {
        value: "inbox"
    }
});

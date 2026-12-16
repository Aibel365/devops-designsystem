import preview from "#.storybook/preview";

import { Tabs } from "./Tabs";

Tabs.displayName = "Tabs";

const meta = preview.meta({
    title: "Designsystemet/Tabs",
    component: Tabs,
    args: {
        defaultValue: "value1",
        "data-size": "md",
        "data-color": "aibel-blue",
        children: (
            <>
                <Tabs.List>
                    <Tabs.Tab value="value1">Tab 1</Tabs.Tab>
                    <Tabs.Tab value="value2">Tab 2</Tabs.Tab>
                    <Tabs.Tab value="value3">Tab 3</Tabs.Tab>
                </Tabs.List>
                <Tabs.Panel value="value1">content 1</Tabs.Panel>
                <Tabs.Panel value="value2">content 2</Tabs.Panel>
                <Tabs.Panel value="value3">content 3</Tabs.Panel>
            </>
        )
    },
    argTypes: {
        defaultValue: { control: { type: "text" } },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        "data-color": { control: { type: "radio" }, options: ["aibel-blue", "aibel-bright-blue", "aibel-green", "aibel-neutral"] },
        children: { control: false, table: { disable: true } },
        value: { control: false },
        onChange: { control: false }
    }
});

export const Default = meta.story();

export const Controlled = meta.story({
    args: {
        value: "value1"
    }
});

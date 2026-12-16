import preview from "#.storybook/preview";

import { Search } from "./Search";
import { Field } from "../field/Field";
import { Label } from "../typography/label/Label";

Search.displayName = "Search";
Field.displayName = "Field";
Label.displayName = "Label";

const meta = preview.meta({
    title: "Designsystemet/Search",
    component: Search,
    args: {
        "data-color": "aibel-blue",
        "data-size": "md",
        children: (
            <>
                <Search.Input aria-label="Search" />
                <Search.Clear />
                <Search.Button>Search</Search.Button>
            </>
        )
    },
    argTypes: {
        "data-color": { control: { type: "radio" }, options: ["aibel-blue", "aibel-bright-blue", "aibel-green", "aibel-neutral"] },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        children: { control: false, table: { disable: true } }
    }
});

export const Default = meta.story();

export const WithIcon = meta.story({
    args: {
        children: (
            <>
                <Search.Input aria-label="Search" />
                <Search.Clear />
            </>
        )
    }
});

export const WithLabel = meta.story({
    args: {
        children: (
            <Field>
                <Label>Search for documents</Label>
                <Search>
                    <Search.Input name="doc-search" />
                    <Search.Clear />
                    <Search.Button>Search</Search.Button>
                </Search>
            </Field>
        )
    }
});

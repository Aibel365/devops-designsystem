import preview from "#.storybook/preview";

import { List, ListItem } from "./List";

const meta = preview.meta({
    title: "Designsystemet/List",
    component: ListItem
});

export const Default = meta.story({
    render: () => (
        <List.Unordered>
            <List.Item>First item</List.Item>
            <List.Item>Second item</List.Item>
            <List.Item>Third item</List.Item>
        </List.Unordered>
    )
});

export const Unordered = meta.story({
    render: () => (
        <List.Unordered>
            <List.Item>First item</List.Item>
            <List.Item>Second item</List.Item>
            <List.Item>Third item</List.Item>
        </List.Unordered>
    )
});

export const Ordered = meta.story({
    render: () => (
        <List.Ordered>
            <List.Item>First item</List.Item>
            <List.Item>Second item</List.Item>
            <List.Item>Third item</List.Item>
        </List.Ordered>
    )
});

export const Nested = meta.story({
    render: () => (
        <List.Ordered>
            <List.Item>First item</List.Item>
            <List.Unordered>
                <List.Item>Second item</List.Item>
                <List.Item>Third item</List.Item>
            </List.Unordered>
        </List.Ordered>
    )
});

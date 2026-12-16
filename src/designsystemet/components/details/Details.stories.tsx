import preview from "#.storybook/preview";
import { Card } from "../card/Card";
import { Details } from "./Details";

Details.displayName = "Details";

const meta = preview.meta({
    title: "Designsystemet/Details",
    component: Details,
    args: {
        children: (
            <>
                <Details.Summary>Details heading text</Details.Summary>
                <Details.Content>Details content</Details.Content>
            </>
        ),
        variant: "default",
        "data-size": "md",
        "data-color": "aibel-blue"
    },
    argTypes: {
        "data-color": { control: { type: "radio" }, options: ["aibel-blue", "aibel-bright-blue", "aibel-green", "aibel-neutral"] },
        variant: { control: { type: "radio" }, options: ["default", "tinted"] },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        open: { control: { type: "boolean" }, options: [true, false] },
        defaultOpen: { control: { type: "boolean" }, options: [true, false] },
        children: {
            control: false,
            table: { disable: true }
        }
    }
});

export const Default = meta.story({});

export const TintedAndInCard = meta.story({
    render: () => (
        <Card>
            <Details variant="tinted">
                <Details.Summary>Details heading text</Details.Summary>
                <Details.Content>Details content</Details.Content>
            </Details>
        </Card>
    )
});

export const DefaultOpen = meta.story({
    args: {
        children: (
            <>
                <Details.Summary>Details heading text</Details.Summary>
                <Details.Content>Details content</Details.Content>
            </>
        ),
        defaultOpen: true
    }
});

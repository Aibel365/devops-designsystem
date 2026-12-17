import preview from "#.storybook/preview";
import { Divider } from "./Divider";
import { Paragraph } from "../typography/paragraph/Paragraph";

const meta = preview.meta({
    title: "Designsystemet/Divider",
    component: Divider
});

export const Default = meta.story({
    render: () => (
        <>
            <Paragraph>Above the Divider</Paragraph>
            <Divider />
            <Paragraph>Below the Divider</Paragraph>
        </>
    )
});

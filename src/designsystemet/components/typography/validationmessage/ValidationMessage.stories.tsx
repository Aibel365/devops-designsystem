import preview from "#.storybook/preview";

import { ValidationMessage } from "./ValidationMessage";

const meta = preview.meta({
    title: "Designsystemet/Typography/ValidationMessage",
    component: ValidationMessage,
    args: {
        children: "This is a message",
        "data-color": "danger",
        "data-size": "md"
    },
    argTypes: {
        "data-color": { control: { type: "radio" }, options: ["info", "success", "warning", "danger"] },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] }
    }
});

export const Default = meta.story();

export const AllTypes = meta.story({
    render: () => (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <ValidationMessage data-color="info">This is an informational message.</ValidationMessage>
            <ValidationMessage data-color="success">This is a success message.</ValidationMessage>
            <ValidationMessage data-color="warning">This is a warning message.</ValidationMessage>
            <ValidationMessage data-color="danger">This is an error message.</ValidationMessage>
        </div>
    )
});

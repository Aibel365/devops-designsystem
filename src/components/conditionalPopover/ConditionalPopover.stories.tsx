import preview from "#.storybook/preview";
import { Button } from "../../designsystemet/components/button/Button";
import { ConditionalPopover } from "./ConditionalPopover";

const meta = preview.meta({
    title: "Components/ConditionalPopover",
    component: ConditionalPopover,
    args: {
        condition: true,
        popoverContent: (
            <div style={{ padding: "1rem", maxWidth: "200px" }}>
                <p>Popover content shown when condition=true.</p>
            </div>
        ),
        children: <Button>Trigger Button</Button>
    },
    argTypes: {
        children: {
            control: false,
            table: { disable: true }
        },
        popoverContent: {
            control: false,
            table: { disable: true }
        }
    }
});
export const WithPopover = meta.story();

export const WithoutPopover = meta.story({
    args: {
        condition: false
    }
});

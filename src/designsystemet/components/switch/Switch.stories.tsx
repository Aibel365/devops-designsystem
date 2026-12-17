import preview from "#.storybook/preview";
import { Switch } from "./Switch";

Switch.displayName = "Switch";

const meta = preview.meta({
    title: "Designsystemet/Switch",
    component: Switch,
    args: {
        label: "Switch Label",
        disabled: false,
        readOnly: false,
        position: "start",
        "data-size": "md",
        "data-color": "aibel-blue"
    },
    argTypes: {
        label: { control: { type: "text" } },
        description: { control: { type: "text" } },
        disabled: { control: { type: "radio" }, options: [true, false] },
        readOnly: { control: { type: "radio" }, options: [true, false] },
        checked: { control: { type: "radio" }, options: [true, false] },
        position: { control: { type: "radio" }, options: ["start", "end"] },
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        "data-color": { control: { type: "radio" }, options: ["aibel-blue", "aibel-bright-blue", "aibel-green", "aibel-neutral"] },
        variant: { control: { type: "select" }, options: ["outline"] }
    }
});

export const Default = meta.story();

export const Disabled = meta.story({
    args: {
        disabled: true
    }
});

export const WithDescription = meta.story({
    args: {
        description: "Switch Description"
    }
});

export const Checked = meta.story({
    args: {
        checked: true
    }
});

export const AlignedToTheEnd = meta.story({
    args: {
        position: "end"
    }
});

export const Grouped = meta.story({
    render: (args) => {
        const { children } = args;
        return (
            <div className="ads:flex ads:flex-col ads:gap-1">
                <Switch
                    checked={true}
                    label="Switch 1"
                >
                    {children}
                </Switch>
                <Switch label="Switch 2">{children}</Switch>
                <Switch
                    readOnly={true}
                    checked={true}
                    label="Switch 3"
                >
                    {children}
                </Switch>
            </div>
        );
    }
});

export const Outline = meta.story({
    args: {
        variant: "outline"
    }
});

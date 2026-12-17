import preview from "#.storybook/preview";

import { Breadcrumbs } from "./Breadcrumbs";

Breadcrumbs.displayName = "Breadcrumbs";

const meta = preview.meta({
    title: "Designsystemet/Breadcrumbs",
    component: Breadcrumbs,
    args: { "data-size": "md", "data-color": "aibel-blue" },
    argTypes: {
        "data-size": { control: { type: "radio" }, options: ["sm", "md", "lg"] },
        "data-color": { control: { type: "radio" }, options: ["aibel-blue", "aibel-bright-blue", "aibel-green", "aibel-neutral"] },
        children: {
            control: false,
            table: { disable: true }
        }
    }
});

export const Default = meta.story({
    args: {
        children: (
            <>
                <Breadcrumbs.Link
                    href="#"
                    aria-label="Back to Level 3"
                >
                    Level 3
                </Breadcrumbs.Link>
                <Breadcrumbs.List>
                    <Breadcrumbs.Item>
                        <Breadcrumbs.Link href="#">Level 1</Breadcrumbs.Link>
                    </Breadcrumbs.Item>
                    <Breadcrumbs.Item>
                        <Breadcrumbs.Link href="#">Level 2</Breadcrumbs.Link>
                    </Breadcrumbs.Item>
                    <Breadcrumbs.Item>
                        <Breadcrumbs.Link href="#">Level 3</Breadcrumbs.Link>
                    </Breadcrumbs.Item>
                    <Breadcrumbs.Item>
                        <Breadcrumbs.Link href="#">Level 4</Breadcrumbs.Link>
                    </Breadcrumbs.Item>
                </Breadcrumbs.List>
            </>
        )
    }
});

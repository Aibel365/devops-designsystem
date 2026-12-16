import preview from "#.storybook/preview";
import type { CSSProperties } from "react";
import { Avatar } from "../avatar/Avatar";
import { AvatarStack } from "./AvatarStack";

const avatars = (
    <>
        <li>
            <Avatar aria-label="Person 1"></Avatar>
        </li>
        <li>
            <Avatar aria-label="Person 2"></Avatar>
        </li>
        <li>
            <Avatar aria-label="Person 3"></Avatar>
        </li>
    </>
);
const meta = preview.meta({
    title: "Designsystemet/AvatarStack",
    component: AvatarStack,
    args: { children: avatars, expandable: undefined },
    argTypes: {
        children: { control: false, table: { disable: true } },
        expandable: { control: { type: "radio" }, options: [undefined, "fixed", false, true] }
    }
});

export const Default = meta.story();

export const SmallSize = meta.story({
    args: { style: { "--dsc-avatar-stack-size": "2rem" } as CSSProperties }
});

export const WithGap = meta.story({
    args: { style: { "--dsc-avatar-stack-gap": "0.5rem" } as CSSProperties }
});

export const HighOverlap = meta.story({
    args: { style: { "--dsc-avatar-stack-overlap": "32px" } as CSSProperties }
});

export const Expandable = meta.story({
    args: { expandable: true }
});

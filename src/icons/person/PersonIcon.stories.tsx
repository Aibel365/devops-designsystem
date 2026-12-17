import preview from "#.storybook/preview";
import { PersonIcon } from "./PersonIcon";

const meta = preview.meta({
    title: "Icons/PersonIcon",
    component: PersonIcon
});

export const Default = meta.story();

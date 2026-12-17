import preview from "#.storybook/preview";
import { AibelLogo } from "./AibelLogo";

const meta = preview.meta({
    title: "Components/Logo",
    component: AibelLogo
});

export const Default = meta.story();

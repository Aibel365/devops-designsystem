import preview from "#.storybook/preview";
import { FooterBar } from "./FooterBar";

const handleBackClick = () => {
    alert("Back navigation triggered");
};

const meta = preview.meta({
    title: "Components/FooterBar",
    component: FooterBar
});

export const Default = meta.story({
    args: {
        onBackClick: handleBackClick
    }
});

export const WithCenteredContent = meta.story({
    args: {
        ...Default.input.args,
        centeredContent: "Custom content"
    }
});

export const WithRightContent = meta.story({
    args: {
        ...Default.input.args,
        rightContent: <p>Custom content</p>
    }
});

export const WithCenteredAndRightContent = meta.story({
    args: {
        ...Default.input.args,
        centeredContent: <p>Centered content</p>,
        rightContent: <p>Right content</p>
    }
});

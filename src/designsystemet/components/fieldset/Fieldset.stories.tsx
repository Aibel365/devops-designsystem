import preview from "#.storybook/preview";

import { Fieldset } from "./Fieldset";
import { Radio } from "../radio/Radio";

Fieldset.displayName = "Fieldset";
Radio.displayName = "Radio";

const meta = preview.meta({
    title: "Designsystemet/Fieldset",
    component: Fieldset,
    argTypes: {
        children: {
            control: false,
            table: { disable: true }
        }
    }
});

export const Default = meta.story({
    args: {
        children: (
            <Fieldset>
                <Fieldset.Legend>Which fjord arm do you live by?</Fieldset.Legend>
                <Fieldset.Description>The choice will help us improve the content we show you.</Fieldset.Description>
                <Radio
                    label="Barsnesfjorden"
                    name="radio"
                    value="barsnesfjorden"
                />
                <Radio
                    label="Eidsfjorden"
                    name="radio"
                    value="eidsfjorden"
                />
                <Radio
                    label="None of these"
                    name="radio"
                    value="none-of-these"
                />
            </Fieldset>
        )
    }
});

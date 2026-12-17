/// <reference types="vite-plugin-svgr/client" />
import type { SVGProps } from "react";
import PinFilled from "./pin-filled.jsx.svg?react";

export const PinFilledIcon = (props: SVGProps<SVGSVGElement>) => {
    return (
        <PinFilled
            {...props}
            className={`ads:leading-0 ads:inline-block ${props.className ?? ""}`}
        />
    );
};

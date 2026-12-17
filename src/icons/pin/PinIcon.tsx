/// <reference types="vite-plugin-svgr/client" />
import type { SVGProps } from "react";
import Pin from "./pin.jsx.svg?react";

export const PinIcon = (props: SVGProps<SVGSVGElement>) => {
    return (
        <Pin
            {...props}
            className={`ads:leading-0 ads:inline-block ${props.className ?? ""}`}
        />
    );
};

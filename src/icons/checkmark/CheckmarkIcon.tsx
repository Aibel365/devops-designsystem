/// <reference types="vite-plugin-svgr/client" />
import type { SVGProps } from "react";
import Checkmark from "./checkmark.jsx.svg?react";

export const CheckmarkIcon = (props: SVGProps<SVGSVGElement>) => {
    return (
        <Checkmark
            {...props}
            className={`ads:leading-0 ads:inline-block ${props.className ?? ""}`}
        />
    );
};

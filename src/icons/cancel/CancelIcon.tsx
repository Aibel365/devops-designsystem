/// <reference types="vite-plugin-svgr/client" />
import type { SVGProps } from "react";
import Cancel from "./cancel.jsx.svg?react";

export const CancelIcon = (props: SVGProps<SVGSVGElement>) => {
    return (
        <Cancel
            {...props}
            className={`ads:leading-0 ads:inline-block ${props.className ?? ""}`}
        />
    );
};

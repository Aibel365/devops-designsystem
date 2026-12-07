/// <reference types="vite-plugin-svgr/client" />
import type { SVGProps } from "react";
import Print from "./print.jsx.svg?react";

export const PrintIcon = (props: SVGProps<SVGSVGElement>) => {
    return (
        <Print
            {...props}
            className={`ads:leading-0 ads:inline-block ${props.className ?? ""}`}
        />
    );
};

/// <reference types="vite-plugin-svgr/client" />
import type { SVGProps } from "react";
import Hold from "./hold.jsx.svg?react";

export const HoldIcon = (props: SVGProps<SVGSVGElement>) => {
    return (
        <Hold
            {...props}
            className={`ads:leading-0 ads:inline-block ${props.className ?? ""}`}
        />
    );
};

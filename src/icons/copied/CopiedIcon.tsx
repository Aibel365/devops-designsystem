/// <reference types="vite-plugin-svgr/client" />
import type { SVGProps } from "react";
import Copied from "./copied.jsx.svg?react";

export const CopiedIcon = (props: SVGProps<SVGSVGElement>) => {
    return (
        <Copied
            {...props}
            className={`ads:leading-0 ads:inline-block ${props.className ?? ""}`}
        />
    );
};

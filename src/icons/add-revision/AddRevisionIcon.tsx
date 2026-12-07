/// <reference types="vite-plugin-svgr/client" />
import type { SVGProps } from "react";
import AddRevision from "./addRevision.jsx.svg?react";

export const AddRevisionIcon = (props: SVGProps<SVGSVGElement>) => {
    return (
        <AddRevision
            {...props}
            className={`ads:leading-0 ads:inline-block ${props.className ?? ""}`}
        />
    );
};

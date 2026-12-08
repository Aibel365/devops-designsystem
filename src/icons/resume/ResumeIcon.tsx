/// <reference types="vite-plugin-svgr/client" />
import type { SVGProps } from "react";
import Resume from "./resume.jsx.svg?react";

export const ResumeIcon = (props: SVGProps<SVGSVGElement>) => {
    return (
        <Resume
            {...props}
            className={`ads:leading-0 ads:inline-block ${props.className ?? ""}`}
        />
    );
};

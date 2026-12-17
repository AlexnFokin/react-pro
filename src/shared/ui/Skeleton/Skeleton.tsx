import { classNames } from "shared/lib/classNames";
import type { CSSProperties } from "react";
import styles from "./Skeleton.module.scss";

export interface SkeletonProps {
    width?: CSSProperties["width"];
    height?: CSSProperties["height"];
    radius?: CSSProperties["borderRadius"];
    className?: string;
}

export const Skeleton = ({ width = "100%", height = 16, radius = 4, className }: SkeletonProps) => (
    <div
        className={classNames(styles.skeleton, {}, [className])}
        style={{ width, height, borderRadius: radius }}
        aria-hidden="true"
    />
);

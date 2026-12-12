import type { iconPaths } from "./Icon.icons";

export type IconName = keyof typeof iconPaths;

export type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
  label?: string;
};

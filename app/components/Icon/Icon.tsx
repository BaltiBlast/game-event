import { iconPaths, iconViewBox } from "./Icon.icons";
import type { IconProps } from "./Icon.types";

export default function Icon(props: IconProps) {
  const { name, size = 24, className, label } = props;
  const accessibleLabel = label?.trim() || undefined;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={iconViewBox}
      fill="currentColor"
      className={className}
      focusable="false"
      role={accessibleLabel ? "img" : undefined}
      aria-label={accessibleLabel}
      aria-hidden={accessibleLabel ? undefined : true}
    >
      {iconPaths[name].map((path) => <path key={path} d={path} />)}
    </svg>
  );
}

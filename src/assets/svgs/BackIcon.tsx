import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";
const BackIcon = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 512 512"
    {...props}
  >
    <Path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={48}
      d="M328 112L184 256l144 144"
    />
  </Svg>
);
export default BackIcon;

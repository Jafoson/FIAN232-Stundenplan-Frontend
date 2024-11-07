import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";
const NextIcon = (props: SvgProps) => (
  <Svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M8.39997 1.20001L6.71997 3.00001L15.6 12L6.71997 21L8.39997 22.8L19.2 12L8.39997 1.20001Z"
      fill={props.color}
    />
  </Svg>
);
export default NextIcon;

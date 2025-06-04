import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";
const NextIcon = (props: SvgProps) => (
  <Svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M8.625 18.75L15.375 12L8.625 5.25"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default NextIcon;

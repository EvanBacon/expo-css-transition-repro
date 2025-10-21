import { useCssElement } from "react-native-css/src/runtime";
import { StyleSheet } from "react-native";

import { SFIcon as XSFIcon } from "baconx/sf";

import { SymbolView } from "expo-symbols";

function XXSFIcon({
  name,
  size = 24,
  color,
  style,
  weight = "regular",
  animationSpec,
  ...props
}) {
  const flat = StyleSheet.flatten(style) || {};
  return (
    <SymbolView
      {...props}
      weight={weight ?? flat.fontWeight}
      tintColor={color ?? flat.color}
      resizeMode="scaleAspectFit"
      animationSpec={animationSpec}
      name={name}
      style={[
        {
          width: size ?? flat.fontSize,
          height: size ?? flat.fontSize,
        },
        flat,
      ]}
    />
  );
}

export const SFIcon = (
  props: React.ComponentProps<typeof XSFIcon> & {
    className?: string;
  }
) => {
  return useCssElement(XXSFIcon, props, {
    className: "style",
  });
};

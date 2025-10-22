import {
  useCssElement,
  useNativeVariable as useFunctionalVariable,
} from "react-native-css";

// import { useCssElement } from "react-native-css/src/runtime";
import React, { useMemo } from "react";
import {
  View as RNView,
  Text as RNText,
  Pressable as RNPressable,
  ScrollView as RNScrollView,
  ScrollViewProps,
  TouchableOpacity as RNTouchableOpacity,
  StyleSheet,
} from "react-native";
import Animated from "react-native-reanimated";

export const ScrollView = (
  props: ScrollViewProps & {
    className?: string;
    contentClassName?: string;
  }
) => {
  return useCssElement(RNScrollView, props, {
    className: "style",
    contentClassName: "contentContainerStyle",
  });
};
export const View = (
  props: React.ComponentProps<typeof RNView> & {
    className?: string;
  }
) => {
  return useCssElement(InnerAnimatedView, props, {
    className: "style",
  });
};

function InnerAnimatedView(props: React.ComponentProps<typeof Animated.View>) {
  console.log("Animated View rendered:", props.style);
  return <RNView {...props} />;
}

export const Pressable = (
  props: React.ComponentProps<typeof RNPressable> & {
    className?: string;
  }
) => {
  return useCssElement(RNPressable, props, {
    className: "style",
  });
};

export const Text = (
  props: React.ComponentProps<typeof RNText> & {
    className?: string;
  }
) => {
  return useCssElement(RNText, props, {
    className: "style",
  });
};

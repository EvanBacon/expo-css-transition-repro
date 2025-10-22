import { useCssElement } from "react-native-css";
import React from "react";
import {
  View as RNView,
  Text as RNText,
  Pressable as RNPressable,
  ScrollView as RNScrollView,
  ScrollViewProps,
} from "react-native";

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
  return useCssElement(RNView, props, {
    className: "style",
  });
};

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

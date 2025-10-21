"use client";

import React from "react";

import Animated, {
  interpolate,
  useAnimatedStyle,
  useScrollOffset,
} from "react-native-reanimated";

import { BodyScrollViewContext } from "./body-scroll-view";

const HEADER_HEIGHT = 350;

export function ParallaxImageWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = React.use(BodyScrollViewContext);
  const scrollOffset = useScrollOffset(ref);

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          scrollOffset.value,
          [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
          [-HEADER_HEIGHT / 2, 0, HEADER_HEIGHT * 0.75],
          "clamp"
        ),
      },
      {
        scale: interpolate(
          scrollOffset.value,
          [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
          [2, 1, 1]
        ),
      },
    ],
  }));

  return (
    <Animated.View
      style={[
        {
          height: HEADER_HEIGHT,
        },
        headerAnimatedStyle,
      ]}
    >
      {children}
    </Animated.View>
  );
}

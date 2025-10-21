"use client";

import React from "react";
import Animated, { AnimatedRef, useAnimatedRef } from "react-native-reanimated";

import { ScrollView } from "./rn";
import { cn } from "@/lib/utils";

export const BodyScrollViewContext =
  React.createContext<AnimatedRef<Animated.ScrollView> | null>(null);

export function BodyScrollView({
  children,
  className,
  ...props
}: React.ComponentProps<typeof ScrollView>) {
  const ref = useAnimatedRef<Animated.ScrollView>();
  return (
    <>
      <ScrollView
        ref={ref}
        className={cn("bg-sf-bg", className)}
        scrollToOverflowEnabled
        {...props}
      >
        <BodyScrollViewContext value={ref}>{children}</BodyScrollViewContext>
      </ScrollView>
    </>
  );
}

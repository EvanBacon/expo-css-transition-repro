import { useCssElement } from "node_modules/react-native-css/src/runtime";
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
import { useVideoPlayer, VideoView } from "expo-video";

import { Image as RNImage } from "expo-image";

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

export const TouchableOpacity = (
  props: React.ComponentProps<typeof RNTouchableOpacity> & {
    className?: string;
  }
) => {
  return useCssElement(RNTouchableOpacity, props, {
    className: "style",
  });
}

export const Text = (
  props: React.ComponentProps<typeof RNText> & {
    className?: string;
  }
) => {
  return useCssElement(RNText, props, {
    className: "style",
  });
};

function XXImage(props: React.ComponentProps<typeof RNImage>) {
  // Remap objectFit style to contentFit property
  const { objectFit, objectPosition, ...style } =
    StyleSheet.flatten(props.style) || {};

  return (
    <RNImage
      contentFit={objectFit}
      contentPosition={objectPosition}
      {...props}
      style={style}
    />
  );
}

export const Image = (
  props: React.ComponentProps<typeof RNImage> & {
    className?: string;
  }
) => {
  return useCssElement(XXImage, props, {
    className: "style",
  });
};

function XXVideo(props: React.ComponentProps<typeof VideoView>) {
  // Remap objectFit style to contentFit property
  const { objectFit, objectPosition, ...style } =
    StyleSheet.flatten(props.style) || {};

  return (
    <VideoView
      contentFit={objectFit}
      contentPosition={objectPosition}
      {...props}
      style={style}
    />
  );
}

export function Video({
  src,
  ...props
}: Omit<React.ComponentProps<typeof VideoView>, "player"> & {
  className?: string;
  src: string;
}) {
  const resolvedSrc = useMemo(() => {
    // NOTE: This requires server deployments.
    if (
      process.env.EXPO_OS !== "web" &&
      typeof window !== "undefined" &&
      src.match(/^\//)
    ) {
      return new URL(src, window.location.href).href;
    }
    return src;
  }, [src]);

  const player = useVideoPlayer({ uri: resolvedSrc }, (player) => {
    player.loop = true;
    player.play();
  });

  return useCssElement(
    XXVideo,
    { ...props, player },
    {
      className: "style",
    }
  );
}

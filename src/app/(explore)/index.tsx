import { Text, View, Pressable } from "@/components/rn";
import { BodyScrollView } from "@/components/body-scroll-view";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Page() {
  const [open, setOpen] = useState(false);
  return (
    <BodyScrollView
      className="pt-safe"
      contentInsetAdjustmentBehavior="automatic"
      contentClassName="p-4  gap-4 container mx-auto"
      contentContainerStyle={{ marginInline: "auto" }}
    >
      <Pressable onPress={() => setOpen((open) => !open)}>
        <View className="corner-sf rounded-2xl flex-row gap-4 bg-sf-bg p-4 hover:bg-sf-bg-3 border-[0.5px] border-sf-border">
          <View className=" pt-2">
            <Text className="text-sf-text text-lg font-semibold">
              Hello, Expo CSS!
            </Text>

            <View
              className={cn(
                "transition-colors duration-300 ease-in-out ",
                open ? "bg-amber-300" : "bg-transparent"
              )}
            >
              <Text className="text-sf-text-2 text-sm animate-pulse">
                This is a demo of CSS variables in Expo.
              </Text>
            </View>
          </View>
        </View>
      </Pressable>
    </BodyScrollView>
  );
}

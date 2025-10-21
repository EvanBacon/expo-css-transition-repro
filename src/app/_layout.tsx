import "@/global.css";

import { Icon, Label, NativeTabs } from "expo-router/build/native-tabs";
import ThemeProvider from "@/components/theme-provider";
import { useNativeVariable } from "node_modules/react-native-css/src/runtime";

export { ErrorBoundary } from "expo-router";

export default function Layout() {
  const sfText = useNativeVariable("--sf-text");
  return (
    <ThemeProvider>
      <NativeTabs tintColor={sfText}>
        <NativeTabs.Trigger name="(explore)/index">
          <Icon
            sf={{ default: "star", selected: "star.fill" }}
            drawable="ic_search"
          />
          <Label>New</Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    </ThemeProvider>
  );
}

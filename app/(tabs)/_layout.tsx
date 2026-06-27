import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { Tabs, useRouter } from "expo-router";
import { useAuth } from "@clerk/expo";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

// ─── Tab Configuration ──────────────────────────────────────────────────────

type TabItem = {
  name: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
};

const TABS: TabItem[] = [
  {
    name: "index",
    label: "Home",
    icon: "home-outline",
    activeIcon: "home",
  },
  {
    name: "learn",
    label: "Learn",
    icon: "book-outline",
    activeIcon: "book",
  },
  {
    name: "ai-teacher",
    label: "AI Teacher",
    icon: "sparkles-outline",
    activeIcon: "sparkles",
  },
  {
    name: "chat",
    label: "Chat",
    icon: "chatbubble-outline",
    activeIcon: "chatbubble",
  },
  {
    name: "profile",
    label: "Profile",
    icon: "person-outline",
    activeIcon: "person",
  },
];

// ─── Colors ──────────────────────────────────────────────────────────────────

const ACTIVE_COLOR = "#6C4EF5";
const INACTIVE_COLOR = "#9CA3AF";
const TAB_BAR_BG = "#FFFFFF";
const CIRCLE_SIZE = 48;

// ─── Custom Tab Bar ───────────────────────────────────────────────────────────

type CustomTabBarProps = {
  state: {
    index: number;
    routes: { name: string; key: string }[];
  };
  descriptors: Record<string, { options: { tabBarLabel?: string } }>;
  navigation: {
    emit: (event: {
      type: string;
      target: string;
      canPreventDefault: boolean;
    }) => { defaultPrevented: boolean };
    navigate: (name: string) => void;
  };
};

function CustomTabBar({ state, navigation }: CustomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get("window");
  const tabWidth = width / TABS.length;

  // Animated position for the sliding circle
  const circlePosition = useRef(
    new Animated.Value(state.index * tabWidth)
  ).current;

  useEffect(() => {
    Animated.spring(circlePosition, {
      toValue: state.index * tabWidth,
      useNativeDriver: true,
      tension: 68,
      friction: 11,
    }).start();
  }, [state.index, tabWidth, circlePosition]);

  return (
    <View
      style={[
        styles.tabBar,
        { paddingBottom: insets.bottom > 0 ? insets.bottom : 12 },
      ]}
    >
      {/* Animated circle background — slides between tabs */}
      <Animated.View
        style={[
          styles.circleBackground,
          {
            width: tabWidth,
            transform: [{ translateX: circlePosition }],
          },
        ]}
      >
        <View style={styles.circle} />
      </Animated.View>

      {/* Tab buttons */}
      {TABS.map((tab, index) => {
        const isActive = state.index === index;
        const route = state.routes[index];

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isActive && !event.defaultPrevented) {
            navigation.navigate(tab.name);
          }
        };

        return (
          <TouchableOpacity
            key={tab.name}
            onPress={onPress}
            activeOpacity={0.8}
            style={[styles.tabButton, { width: tabWidth }]}
          >
            {isActive ? (
              // Active: icon inside the circle (no label below)
              <View style={styles.activeIconWrapper}>
                <Ionicons name={tab.activeIcon} size={22} color="#FFFFFF" />
              </View>
            ) : (
              // Inactive: icon + label
              <View style={styles.inactiveWrapper}>
                <Ionicons name={tab.icon} size={22} color={INACTIVE_COLOR} />
                <Text style={styles.tabLabel} numberOfLines={1}>
                  {tab.label}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ─── Layout ───────────────────────────────────────────────────────────────────

export default function TabsLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  // Redirect unauthenticated users to onboarding
  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.replace("/onboarding");
    }
    // router is stable — safe to omit
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, isSignedIn]);

  if (!isLoaded) return null;
  if (!isSignedIn) return null;

  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...(props as CustomTabBarProps)} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="learn" />
      <Tabs.Screen name="ai-teacher" />
      <Tabs.Screen name="chat" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    backgroundColor: TAB_BAR_BG,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
    position: "relative",
    // Shadow
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 8,
  },
  circleBackground: {
    position: "absolute",
    top: 6,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 0,
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: ACTIVE_COLOR,
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
    minHeight: 56,
    zIndex: 1,
  },
  // Active: icon sits centered in the purple circle
  activeIconWrapper: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  // Inactive: stacked icon + label
  inactiveWrapper: {
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  tabLabel: {
    fontSize: 11,
    color: INACTIVE_COLOR,
    fontFamily: "Poppins-Medium",
    textAlign: "center",
  },
});

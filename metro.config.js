const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

module.exports = withNativewind(config, {
  // Inline variables break PlatformColor in CSS variables — keep off
  inlineVariables: false,
  // className polyfill is handled by react-native-css
  globalClassNamePolyfill: false,
});

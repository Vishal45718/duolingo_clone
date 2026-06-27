import React, { useState, useMemo } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image as RNImage,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { View, Text, ScrollView } from "@/components/tw";
import { Image } from "@/components/tw/image";
import { images } from "@/constants/images";
import { languages } from "@/data/languages";
import { useUserStore } from "@/store/useUserStore";

// ─── Popular language IDs (first 6 in the list) ────────────────────────────
const POPULAR_IDS = ["es", "fr", "ja", "hi", "de", "pt"];

export default function LanguageSelectionScreen() {
  const router = useRouter();
  const { selectedLanguageId: storeSelectedId, setSelectedLanguageId } = useUserStore();
  const [selectedId, setSelectedId] = useState<string>(storeSelectedId || "es");
  const [query, setQuery] = useState("");

  const popularLanguages = useMemo(
    () => languages.filter((l) => POPULAR_IDS.includes(l.id)),
    []
  );

  const filteredLanguages = useMemo(() => {
    if (!query.trim()) return popularLanguages;
    const q = query.toLowerCase();
    return languages.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.nativeName.toLowerCase().includes(q)
    );
  }, [query, popularLanguages]);

  const selectedLanguage = languages.find((l) => l.id === selectedId);

  const handleConfirm = () => {
    setSelectedLanguageId(selectedId);
    router.replace("/home");
  };

  const isSearching = query.trim().length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* ── Header ─────────────────────────────────────────────── */}
      <View className="flex-row items-center px-5 pt-2 pb-4">
        <TouchableOpacity
          style={styles.backBtn}
          activeOpacity={0.7}
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.replace("/");
            }
          }}
        >
          <Text className="text-[22px] text-[#0D132B]">‹</Text>
        </TouchableOpacity>
        <Text className="flex-1 text-center text-h3 font-poppins-bold text-[#0D132B]">
          Choose a language
        </Text>
        {/* Spacer to keep title centred */}
        <View style={{ width: 36 }} />
      </View>

      {/* ── Search bar ─────────────────────────────────────────── */}
      <View className="px-5 mb-5">
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search languages"
            placeholderTextColor="#9CA3AF"
            value={query}
            onChangeText={setQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-6"
        showsVerticalScrollIndicator={false}
      >
        {/* ── Section title ──────────────────────────────────────── */}
        <Text className="px-5 mb-3 font-poppins-bold text-[17px] text-[#0D132B]">
          {isSearching ? "Results" : "Popular"}
        </Text>

        {/* ── Language list ──────────────────────────────────────── */}
        {filteredLanguages.map((lang, index) => {
          const isSelected = lang.id === selectedId;
          const isLast = index === filteredLanguages.length - 1;

          return (
            <TouchableOpacity
              key={lang.id}
              activeOpacity={0.7}
              onPress={() => setSelectedId(lang.id)}
              style={[
                styles.langRow,
                isSelected && styles.langRowSelected,
                !isLast && styles.langRowBorder,
                index === 0 && styles.langRowFirst,
                isLast && styles.langRowLast,
              ]}
            >
              {/* Flag */}
              <View style={styles.flagWrapper}>
                <RNImage
                  source={{ uri: lang.flag }}
                  style={styles.flagImage}
                  resizeMode="cover"
                />
              </View>

              {/* Name + learners */}
              <View className="flex-1 ml-4">
                <Text
                  className="font-poppins-semibold text-[16px]"
                  style={{ color: "#0D132B" }}
                >
                  {lang.name}
                </Text>
                <Text
                  className="font-poppins-regular text-[13px] mt-0.5"
                  style={{ color: "#6B7280" }}
                >
                  {lang.learners ? `${lang.learners} learners` : lang.nativeName}
                </Text>
              </View>

              {/* Checkmark OR chevron */}
              {isSelected ? (
                <View style={styles.checkCircle}>
                  <Text style={styles.checkMark}>✓</Text>
                </View>
              ) : (
                <Text style={styles.chevron}>›</Text>
              )}
            </TouchableOpacity>
          );
        })}

        {filteredLanguages.length === 0 && (
          <View className="items-center py-10">
            <Text className="text-body-md text-[#9CA3AF]">
              No languages found
            </Text>
          </View>
        )}

        {/* ── Confirm button ─────────────────────────────────────── */}
        <View className="px-5 mt-6">
          <TouchableOpacity
            style={[
              styles.confirmBtn,
              !selectedLanguage && styles.confirmBtnDisabled,
            ]}
            activeOpacity={0.85}
            onPress={handleConfirm}
            disabled={!selectedLanguage}
          >
            <Text style={styles.confirmBtnText}>
              {selectedLanguage
                ? `Start learning ${selectedLanguage.name}`
                : "Select a language"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* ── Earth illustration ─────────────────────────────────── */}
        <View className="items-center mt-4 overflow-hidden">
          <Image
            source={images.earth}
            style={styles.earthImage}
            resizeMode="cover"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  // ── Back button ────────────────────────────────────────────────────────────
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F6F7FB",
  },

  // ── Search ─────────────────────────────────────────────────────────────────
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F6F7FB",
    borderRadius: 50,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Poppins-Regular",
    color: "#0D132B",
    padding: 0,
  },

  // ── Language row ───────────────────────────────────────────────────────────
  langRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    paddingVertical: 14,
    paddingHorizontal: 14,
    backgroundColor: "#FFFFFF",
  },
  langRowFirst: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
  },
  langRowLast: {
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
  },
  langRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  langRowSelected: {
    backgroundColor: "#F0EEFF",
    borderColor: "#6C4EF5",
    borderWidth: 1.5,
    borderRadius: 16,
    marginBottom: 4,
  },

  // ── Flag ───────────────────────────────────────────────────────────────────
  flagWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F6F7FB",
  },
  flagImage: {
    width: "100%",
    height: "100%",
  },

  // ── Checkmark ──────────────────────────────────────────────────────────────
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#6C4EF5",
    alignItems: "center",
    justifyContent: "center",
  },
  checkMark: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "Poppins-Bold",
  },

  // ── Chevron ────────────────────────────────────────────────────────────────
  chevron: {
    fontSize: 22,
    color: "#9CA3AF",
    lineHeight: 26,
  },

  // ── Confirm button ─────────────────────────────────────────────────────────
  confirmBtn: {
    backgroundColor: "#6C4EF5",
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#6C4EF5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  confirmBtnDisabled: {
    backgroundColor: "#C4B5FD",
    shadowOpacity: 0,
    elevation: 0,
  },
  confirmBtnText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 16,
    color: "#FFFFFF",
  },

  // ── Earth image ────────────────────────────────────────────────────────────
  earthImage: {
    width: "100%",
    height: 200,
    borderRadius: 16,
  },
});

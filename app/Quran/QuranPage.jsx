import React, { useCallback, useMemo } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import theme from "../constants/root";

const { width } = Dimensions.get("window");

const toArabicDigits = (num) =>
  num.toString().replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);

const QuranPage = React.memo(
  ({ page, versesVisible, isDark, onAyahLongPress }) => {
    const groupedAyahs = useMemo(() => {
      const groups = [];
      let currentGroup = null;

      page.ayahs.forEach((ayah) => {
        if (!currentGroup || currentGroup.surahNumber !== ayah.surahNumber) {
          currentGroup = {
            surahNumber: ayah.surahNumber,
            surahName: ayah.surahName,
            revelationType: ayah.revelationType,
            ayahs: [],
          };
          groups.push(currentGroup);
        }
        currentGroup.ayahs.push(ayah);
      });

      return groups;
    }, [page.ayahs]);

    const handleLongPress = useCallback(
      (ayah, group) => {
        onAyahLongPress?.(ayah, {
          surahNumber: group.surahNumber,
          surahName: group.surahName,
        });
      },
      [onAyahLongPress],
    );

    return (
      <View style={[styles.page, isDark && styles.darkPage]}>
        <View style={[styles.sheet, isDark && styles.darkSheet]}>
          <ScrollView
            style={styles.versesScroll}
            contentContainerStyle={styles.versesContainer}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled
          >
            {groupedAyahs.map((group, groupIndex) => (
              <View key={`group-${groupIndex}`}>
                {group.ayahs[0].numberInSurah === 1 && (
                  <View style={styles.headerImageContainer}>
                    <Image
                      source={require("../../assets/images/header.png")}
                      style={styles.headerImage}
                    />
                    <Text
                      style={[
                        styles.surahNameOverlay,
                        isDark && styles.darkSurahNameOverlay,
                      ]}
                    >
                      {group.surahName}
                    </Text>
                  </View>
                )}
                {group.ayahs[0].numberInSurah === 1 &&
                  group.surahNumber !== 1 &&
                  group.surahNumber !== 9 && (
                    <View style={styles.bismillahContainer}>
                      <Text
                        style={[
                          styles.bismillah,
                          isDark && styles.darkBismillah,
                        ]}
                      >
                        بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ
                      </Text>
                    </View>
                  )}

                <Text
                  style={[styles.verseText, isDark && styles.darkVerseText]}
                  selectable={false}
                  allowFontScaling={false}
                >
                  {group.ayahs.map((ayah) => (
                    <Text
                      key={`${group.surahNumber}-${ayah.numberInSurah}`}
                      style={versesVisible ? {} : styles.hiddenVerseText}
                      onLongPress={() => handleLongPress(ayah, group)}
                      delayLongPress={400}
                    >
                      {ayah.text}
                      <Text
                        style={[
                          styles.verseNumber,
                          isDark && styles.darkVerseNumber,
                        ]}
                      >
                        {" "}
                        ۝{toArabicDigits(ayah.numberInSurah)}{" "}
                      </Text>
                    </Text>
                  ))}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    );
  },
);

QuranPage.displayName = "QuranPage";

const styles = StyleSheet.create({
  page: {
    flex: 1,
    width: width,
    backgroundColor: "#FBF6ED",
  },
  darkPage: {
    backgroundColor: "#15130F",
  },
  sheet: {
    flex: 1,
    paddingHorizontal: theme.Spacing.sm,
    borderWidth: 1,
    borderColor: "#EAE1CC",
  },
  darkSheet: {
    backgroundColor: "#1C1A15",
    borderColor: "#2E2A21",
  },
  bismillahContainer: {
    alignItems: "center",
    marginBottom: theme.Spacing.sm,
  },
  headerImageContainer: {
    width: "100%",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.Spacing.xs,
  },
  headerImage: {
    resizeMode: "contain",
    width: "100%",
    height: 55,
    backgroundColor: "transparent",
  },
  surahNameOverlay: {
    position: "absolute",
    fontSize: 23,
    fontFamily: theme.Fonts.quranText,
    color: theme.Tcolors.primaryDark,
    textAlign: "center",
    top: "50%",
    transform: [{ translateY: -15 }],
  },
  darkSurahNameOverlay: {
    color: theme.Tcolors.primaryLight,
  },
  bismillah: {
    fontSize: 24,
    fontFamily: theme.Fonts.quranText,
    color: theme.Tcolors.primaryDark,
    textAlign: "center",
  },
  darkBismillah: {
    color: theme.Tcolors.primaryLight,
  },
  versesScroll: {
    flex: 1,
  },
  versesContainer: {
    flexGrow: 1,
  },
  verseText: {
    fontSize: 22,
    color: "#2B2620",
    letterSpacing: 0.2,
    textAlign: "justify",
    lineHeight: 40,
    direction: "rtl",
  },
  darkVerseText: {
    color: "#EDE6D6",
  },
  hiddenVerseText: {
    color: theme.Tcolors.transparent,
  },
  verseNumber: {
    color: theme.Tcolors.ACCENT,
    fontFamily: theme.Fonts.amiriBold,
    fontSize: 16,
    borderRadius: 10,
    overflow: "hidden",
  },
  darkVerseNumber: {
    color: theme.Tcolors.primaryLight,
  },
});

export default QuranPage;

import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import theme from "../constants/root";

const AyahActionsSheet = ({
  visible,
  ayah,
  surahName,
  isDark,
  onClose,
  onCopy,
  onTafsir,
}) => {
  const [modalVisible, setModalVisible] = useState(visible);

  const translateY = useRef(new Animated.Value(350)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setModalVisible(true);

      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          damping: 18,
          stiffness: 180,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 220,
          useNativeDriver: true,
        }),
      ]).start();
    } else if (modalVisible) {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 350,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start(() => setModalVisible(false));
    }
  }, [backdropOpacity, modalVisible, translateY, visible]);

  const closeSheet = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 350,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setModalVisible(false);
      onClose?.();
    });
  };

  if (!modalVisible || !ayah) return null;

  return (
    <Modal
      transparent
      visible={modalVisible}
      animationType="none"
      statusBarTranslucent
      onRequestClose={closeSheet}
    >
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.backdrop,
            {
              opacity: backdropOpacity,
            },
          ]}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={closeSheet} />
        </Animated.View>

        <Animated.View
          style={[
            styles.sheet,
            isDark && styles.sheetDark,
            {
              transform: [{ translateY }],
            },
          ]}
        >
          <View style={styles.handle} />

          <Text style={[styles.title, isDark && styles.titleDark]}>
            {surahName} • آية {ayah.numberInSurah}
          </Text>

          <Text
            style={[styles.ayahPreview, isDark && styles.ayahPreviewDark]}
            numberOfLines={2}
          >
            {ayah.text}
          </Text>

          <View style={styles.actions}>
            <ActionButton
              label="نسخ"
              onPress={() => {
                onCopy?.();
                closeSheet();
              }}
              isDark={isDark}
            />

            <ActionButton
              label="التفسير"
              onPress={() => {
                // onTafsir?.();
                // closeSheet();
              }}
              isDark={isDark}
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const ActionButton = ({ label, onPress, isDark }) => (
  <Pressable
    style={[styles.actionButton, isDark && styles.actionButtonDark]}
    android_ripple={{ color: "rgba(255,255,255,.08)" }}
    onPress={onPress}
  >
    <Text style={[styles.actionLabel, isDark && styles.actionLabelDark, label === "التفسير" && { color: "#0000004a" }]}>
      {label}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,.45)",
  },

  sheet: {
    backgroundColor: theme.Tcolors.quranbackground,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 35,
    overflow: "hidden",
  },

  sheetDark: {
    backgroundColor: "#1C1A15",
  },

  handle: {
    alignSelf: "center",
    width: 48,
    height: 5,
    borderRadius: 50,
    backgroundColor: "#CFCFCF",
    marginTop: 10,
    marginBottom: 18,
  },

  title: {
    textAlign: "center",
    fontFamily: theme.Fonts.cairoBold,
    fontSize: 17,
    color: "#2B2620",
    marginBottom: 14,
  },

  titleDark: {
    color: "#EDE6D6",
  },

  ayahPreview: {
    fontFamily: theme.Fonts.quranText,
    fontSize: 24,
    lineHeight: 40,
    color: "#2B2620",
    textAlign: "right",
    paddingHorizontal: theme.Spacing.md,
    marginBottom: 22,
  },

  ayahPreviewDark: {
    color: "#EDE6D6",
  },

  actions: {
    gap: 1,
  },

  actionButton: {
    height: 58,
    justifyContent: "center",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: theme.Tcolors.textGray,
  },

  actionButtonDark: {
    backgroundColor: "#2B2822",
  },

  actionLabel: {
    fontFamily: theme.Fonts.cairoBold,
    fontSize: 16,
    color: "#2B2620",
    textAlign: "right",
  },

  actionLabelDark: {
    color: "#EDE6D6",
  },
});

export default AyahActionsSheet;

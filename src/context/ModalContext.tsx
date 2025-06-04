import React, { createContext, useContext, useState, ReactNode } from "react";
import {
  Modal,
  View,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
} from "react-native";
import ThemeContext from "./ThemeContext";

interface ModalContextType {
  isOpen: boolean;
  content: ReactNode | null;
  openModal: (content: ReactNode) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { colors } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState<ReactNode | null>(null);
  const [slideAnim] = useState(new Animated.Value(0));

  const openModal = (modalContent: ReactNode) => {
    setContent(modalContent);
    setIsOpen(true);
    Animated.spring(slideAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const closeModal = () => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setIsOpen(false);
      setContent(null);
    });
  };

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [300, 0],
  });

  return (
    <ModalContext.Provider value={{ isOpen, content, openModal, closeModal }}>
      {children}
      <Modal
        visible={isOpen}
        transparent
        animationType="none"
        onRequestClose={closeModal}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={closeModal}
        >
          <Animated.View
            style={[
              styles.sheet,
              {
                transform: [{ translateY }],
                backgroundColor: colors.SurfaceContainerLowest,
              },
            ]}
          >
            <View
              style={{
                ...styles.handle,
                backgroundColor: colors.OnSurfaceVariant,
              }}
            />
            <View style={styles.content}>{content}</View>
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </ModalContext.Provider>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: 200,
    maxHeight: Dimensions.get("window").height * 0.9,
  },
  handle: {
    width: 50,
    height: 3,
    borderRadius: 2,
    alignSelf: "center",
    marginTop: 8,
  },
  content: {
    paddingLeft: 16,
    paddingRight: 16,
    paddingBottom: 16,
  },
});

export const useModal = () => {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};

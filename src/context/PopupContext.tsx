import React, { createContext, useContext, useState, ReactNode } from "react";
import { View, StyleSheet, Pressable } from "react-native";

interface PopupContextType {
  openPopup: (content: ReactNode) => void;
  closePopup: () => void;
}

const PopupContext = createContext<PopupContextType>({
  openPopup: () => {},
  closePopup: () => {},
});

export const usePopup = () => useContext(PopupContext);

export const PopupProvider = ({ children }: { children: ReactNode }) => {
  const [popupContent, setPopupContent] = useState<ReactNode | null>(null);
  const [visible, setVisible] = useState(false);

  const openPopup = (content: ReactNode) => {
    setPopupContent(content);
    setVisible(true);
  };

  const closePopup = () => {
    setVisible(false);
    setTimeout(() => setPopupContent(null), 200);
  };

  return (
    <PopupContext.Provider value={{ openPopup, closePopup }}>
      {children}
      {visible && (
        <Pressable style={styles.overlay} onPress={closePopup}>
          <View
            style={styles.popupContent}
            onStartShouldSetResponder={() => true}
          >
            {popupContent}
          </View>
        </Pressable>
      )}
    </PopupContext.Provider>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  popupContent: {
    maxHeight: 450,
    // Verhindert, dass Klicks im Popup das Overlay schließen
    backgroundColor: "transparent",
  },
});

import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useRef,
} from "react";
import {
  Animated,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
  PanResponder,
  Dimensions,
  Image,
  ImageSourcePropType,
} from "react-native";
import { Circle, Path, Svg, type SvgProps } from "react-native-svg";

const SCREEN_WIDTH = Dimensions.get("window").width;
const SWIPE_THRESHOLD = 120;

// Types
export type NotificationType =
  | "success"
  | "error"
  | "info"
  | "general"
  | "custom";

interface NotificationStyle {
  backgroundColor?: string;
  textColor?: string;
  icon?: React.FC<SvgProps> | string;
  iconProps?: Omit<SvgProps, "children">;
  image?: ImageSourcePropType;
}

interface Notification {
  id: string;
  message: string;
  duration: number;
  type: NotificationType;
  style?: NotificationStyle;
}

interface NotificationState {
  notifications: Notification[];
  queue: Notification[];
}

interface NotificationContextType {
  showNotification: (
    message: string,
    options?: {
      type?: NotificationType;
      duration?: number;
      style?: NotificationStyle;
    }
  ) => void;
  removeNotification: (id: string) => void;
  clearAllNotifications: () => void;
}

type NotificationAction =
  | { type: "ADD_NOTIFICATION"; payload: Notification }
  | { type: "REMOVE_NOTIFICATION"; payload: string }
  | { type: "CLEAR_ALL_NOTIFICATIONS" };

interface NotificationComponentProps {
  notification: Notification;
  onRemove: (id: string) => void;
  style?: ViewStyle;
}

// Context
const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

// Default SVG Icons
const DefaultIcons: Record<
  Exclude<NotificationType, "custom">,
  React.FC<SvgProps>
> = {
  success: (props) => (
    <Svg viewBox="0 0 24 24" width="24" height="24" {...props}>
      <Path
        fill="currentColor"
        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"
      />
    </Svg>
  ),
  error: (props) => (
    <Svg viewBox="0 0 24 24" width="24" height="24" {...props}>
      <Path
        fill="currentColor"
        d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"
      />
    </Svg>
  ),
  info: (props) => (
    <Svg viewBox="0 0 24 24" width="24" height="24" {...props}>
      <Path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
      />
    </Svg>
  ),
  general: (props) => (
    <Svg viewBox="0 0 24 24" width="24" height="24" {...props}>
      <Circle fill="currentColor" cx="12" cy="12" r="8" />
    </Svg>
  ),
};

// Default Styles
const notificationTypeStyles: Record<
  Exclude<NotificationType, "custom">,
  NotificationStyle
> = {
  success: {
    backgroundColor: "#4caf50",
    textColor: "#ffffff",
    icon: DefaultIcons.success,
    iconProps: {
      width: 24,
      height: 24,
      color: "#ffffff",
    },
  },
  error: {
    backgroundColor: "#f44336",
    textColor: "#ffffff",
    icon: DefaultIcons.error,
    iconProps: {
      width: 24,
      height: 24,
      color: "#ffffff",
    },
  },
  info: {
    backgroundColor: "#2196f3",
    textColor: "#ffffff",
    icon: DefaultIcons.info,
    iconProps: {
      width: 24,
      height: 24,
      color: "#ffffff",
    },
  },
  general: {
    backgroundColor: "#757575",
    textColor: "#ffffff",
    icon: DefaultIcons.general,
    iconProps: {
      width: 24,
      height: 24,
      color: "#ffffff",
    },
  },
};

// Reducer
const notificationReducer = (
  state: NotificationState,
  action: NotificationAction
): NotificationState => {
  switch (action.type) {
    case "ADD_NOTIFICATION":
      return {
        ...state,
        notifications: [...state.notifications, action.payload],
        queue:
          state.notifications.length >= 2
            ? [...state.queue, action.payload]
            : state.queue,
      };
    case "REMOVE_NOTIFICATION":
      const updatedNotifications = state.notifications.filter(
        (notification) => notification.id !== action.payload
      );
      let updatedQueue = [...state.queue];
      if (updatedNotifications.length < 2 && updatedQueue.length > 0) {
        const nextNotification = updatedQueue[0];
        updatedQueue = updatedQueue.slice(1);
        return {
          notifications: [...updatedNotifications, nextNotification],
          queue: updatedQueue,
        };
      }
      return {
        ...state,
        notifications: updatedNotifications,
        queue: updatedQueue,
      };
    case "CLEAR_ALL_NOTIFICATIONS":
      return {
        notifications: [],
        queue: [],
      };
    default:
      return state;
  }
};

// Components
const NotificationComponent: React.FC<NotificationComponentProps> = ({
  notification,
  onRemove,
  style,
}) => {
  const pan = useRef(new Animated.ValueXY()).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        pan.setValue({
          x: gestureState.dx,
          y: Math.min(Math.max(gestureState.dy, -100), 0),
        });
      },
      onPanResponderRelease: (_, gestureState) => {
        const xOffset = Math.abs(gestureState.dx);
        const yOffset = Math.abs(gestureState.dy);

        if (
          xOffset > SWIPE_THRESHOLD ||
          (yOffset > SWIPE_THRESHOLD && gestureState.dy < 0)
        ) {
          Animated.parallel([
            Animated.timing(pan, {
              toValue: {
                x: gestureState.dx > 0 ? SCREEN_WIDTH : -SCREEN_WIDTH,
                y: gestureState.dy < -SWIPE_THRESHOLD ? -100 : 0,
              },
              duration: 200,
              useNativeDriver: false,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 200,
              useNativeDriver: false,
            }),
          ]).start(() => onRemove(notification.id));
        } else {
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  const {
    backgroundColor = "#757575",
    textColor = "#ffffff",
    icon,
    iconProps = {},
    image,
  } = notification.style || {};

  const renderIcon = () => {
    if (image) {
      return (
        <View style={styles.iconContainer}>
          <Image source={image} style={styles.image} />
        </View>
      );
    }

    if (typeof icon === "function") {
      const IconComponent = icon;
      return (
        <View style={styles.iconContainer}>
          <IconComponent
            width={24}
            height={24}
            color={textColor}
            {...iconProps}
          />
        </View>
      );
    }

    if (typeof icon === "string") {
      return (
        <View style={styles.iconContainer}>
          <Text style={[styles.icon, { color: textColor }]}>{icon}</Text>
        </View>
      );
    }

    return null;
  };

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.notification,
        {
          backgroundColor,
          transform: [{ translateX: pan.x }, { translateY: pan.y }],
          opacity: opacity,
        },
        style,
      ]}
    >
      {renderIcon()}
      <Text style={[styles.notificationText, { color: textColor }]}>
        {notification.message}
      </Text>
      <TouchableOpacity
        onPress={() => onRemove(notification.id)}
        style={styles.closeButton}
      >
        <Text style={[styles.closeButtonText, { color: textColor }]}>×</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

// Provider Component
export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(notificationReducer, {
    notifications: [],
    queue: [],
  });

  const showNotification = useCallback(
    (
      message: string,
      options: {
        type?: NotificationType;
        duration?: number;
        style?: NotificationStyle;
      } = {}
    ) => {
      const { type = "info", duration = 10000, style: customStyle } = options;

      const id = Math.random().toString(36).substr(2, 9);

      const baseStyle = type === "custom" ? {} : notificationTypeStyles[type];
      const style = {
        ...baseStyle,
        ...customStyle,
      };

      dispatch({
        type: "ADD_NOTIFICATION",
        payload: { id, message, duration, type, style },
      });

      if (state.notifications.length < 2) {
        setTimeout(() => {
          dispatch({ type: "REMOVE_NOTIFICATION", payload: id });
        }, duration);
      }
    },
    [state.notifications.length]
  );

  const removeNotification = useCallback((id: string) => {
    dispatch({ type: "REMOVE_NOTIFICATION", payload: id });
  }, []);

  const clearAllNotifications = useCallback(() => {
    dispatch({ type: "CLEAR_ALL_NOTIFICATIONS" });
  }, []);

  const value = {
    showNotification,
    removeNotification,
    clearAllNotifications,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <View style={styles.notificationContainer}>
        {state.notifications.slice(0, 2).map((notification, index) => (
          <NotificationComponent
            key={notification.id}
            notification={notification}
            onRemove={removeNotification}
          />
        ))}
      </View>
    </NotificationContext.Provider>
  );
};

// Styles
const styles = StyleSheet.create({
  notificationContainer: {
    position: "absolute",
    alignItems: "center",
    top: 110,
    left: 0,
    right: 0,
    zIndex: 1000,
    gap: 10,
  },
  notification: {
    padding: 10,
    borderRadius: 8,
    maxWidth: 300,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  iconContainer: {
    marginRight: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: 18,
    fontWeight: "bold",
  },
  image: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  notificationText: {
    flex: 1,
    fontSize: 14,
  },
  closeButton: {
    padding: 5,
  },
  closeButtonText: {
    fontSize: 20,
  },
});

// Custom Hook
export const useNotification = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotification must be used within a NotificationProvider"
    );
  }
  return context;
};

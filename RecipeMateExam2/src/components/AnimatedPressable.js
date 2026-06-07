import React from 'react';
import { Pressable } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';

const AnimatedPressableBase = Animated.createAnimatedComponent(Pressable);

export default function AnimatedPressable({
                                              children,
                                              style,
                                              onPress,
                                              disabled = false,
                                          }) {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
        };
    });

    return (
        <AnimatedPressableBase
            disabled={disabled}
            onPress={onPress}
            onPressIn={() => {
                scale.value = withSpring(0.96);
            }}
            onPressOut={() => {
                scale.value = withSpring(1);
            }}
            style={[
                animatedStyle,
                style,
                disabled && { opacity: 0.6 },
            ]}
        >
            {children}
        </AnimatedPressableBase>
    );
}